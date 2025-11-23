import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { insertTokenSchema, insertTransactionSchema, type PriceUpdate } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Token endpoints
  app.get("/api/tokens", async (_req, res) => {
    try {
      const tokens = await storage.getAllTokens();
      res.json(tokens);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tokens" });
    }
  });

  app.get("/api/tokens", async (_req, res) => {
    try {
      const tokens = await storage.getAllTokens();
      res.json(tokens);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tokens" });
    }
  });

  app.get("/api/tokens/trending", async (_req, res) => {
    try {
      const tokens = await storage.getAllTokens();
      const trending = tokens
        .sort((a, b) => parseFloat(b.volume24h) - parseFloat(a.volume24h))
        .slice(0, 5);
      res.json(trending);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trending tokens" });
    }
  });

  app.get("/api/tokens/:id", async (req, res) => {
    try {
      const token = await storage.getToken(req.params.id);
      if (!token) {
        return res.status(404).json({ error: "Token not found" });
      }
      res.json(token);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch token" });
    }
  });

  app.post("/api/tokens", async (req, res) => {
    try {
      const validatedData = insertTokenSchema.parse(req.body);
      const token = await storage.createToken(validatedData);
      res.status(201).json(token);
    } catch (error) {
      res.status(400).json({ error: "Invalid token data" });
    }
  });

  // Transaction endpoints
  app.get("/api/transactions/:walletAddress", async (req, res) => {
    try {
      const transactions = await storage.getTransactionsByWallet(req.params.walletAddress);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(validatedData);
      // Return both transaction and updated token price
      const updatedToken = await storage.getToken(transaction.tokenId);
      res.status(201).json({ transaction, token: updatedToken });
    } catch (error: any) {
      if (error.message === 'Insufficient token balance') {
        return res.status(400).json({ error: 'Insufficient token balance to sell' });
      }
      res.status(400).json({ error: "Invalid transaction data" });
    }
  });

  // Portfolio endpoint
  app.get("/api/portfolio/:walletAddress", async (req, res) => {
    try {
      const portfolio = await storage.getPortfolio(req.params.walletAddress);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolio" });
    }
  });

  // Bankruptcy endpoint - clear all holdings
  app.post("/api/bankruptcy", async (req, res) => {
    try {
      const { walletAddress } = req.body;
      if (!walletAddress) {
        return res.status(400).json({ error: "Wallet address required" });
      }
      await storage.clearHoldingsByWallet(walletAddress);
      res.json({ message: "Bankruptcy processed", balance: 1000 });
    } catch (error) {
      res.status(500).json({ error: "Failed to process bankruptcy" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time price updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  const connectedClients = new Set<WebSocket>();

  wss.on('connection', (ws) => {
    connectedClients.add(ws);
    console.log('WebSocket client connected. Total clients:', connectedClients.size);

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        if (data.type === 'subscribe') {
          console.log('Client subscribed to token:', data.tokenId);
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      connectedClients.delete(ws);
      console.log('WebSocket client disconnected. Total clients:', connectedClients.size);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  // Broadcast current token prices to all connected WebSocket clients every 5 seconds
  setInterval(async () => {
    const tokens = await storage.getAllTokens();
    
    for (const token of tokens) {
      const currentPrice = parseFloat(token.currentPrice);
      const change24h = parseFloat(token.priceChange24h);

      const priceUpdate: PriceUpdate = {
        tokenId: token.id,
        price: currentPrice,
        change24h: change24h,
        timestamp: Date.now(),
      };

      connectedClients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(priceUpdate));
        }
      });
    }
  }, 5000);

  return httpServer;
}
