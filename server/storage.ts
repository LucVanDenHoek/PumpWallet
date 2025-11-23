import { type Token, type InsertToken, type Transaction, type InsertTransaction, type Holding, type InsertHolding, type PortfolioData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Token operations
  getToken(id: string): Promise<Token | undefined>;
  getAllTokens(): Promise<Token[]>;
  createToken(token: InsertToken): Promise<Token>;
  updateTokenPrice(id: string, price: string, change24h: string): Promise<void>;

  // Transaction operations
  getTransactionsByWallet(walletAddress: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;

  // Holdings operations
  getHoldingsByWallet(walletAddress: string): Promise<Holding[]>;
  updateHolding(walletAddress: string, tokenId: string, amount: string): Promise<void>;
  clearHoldingsByWallet(walletAddress: string): Promise<void>;

  // Portfolio
  getPortfolio(walletAddress: string): Promise<PortfolioData>;
}

export class MemStorage implements IStorage {
  private tokens: Map<string, Token>;
  private transactions: Map<string, Transaction>;
  private holdings: Map<string, Holding>;
  private tokenPriceHistory: Map<string, { price: number; volume: number; lastUpdate: number }>;

  constructor() {
    this.tokens = new Map();
    this.transactions = new Map();
    this.holdings = new Map();
    this.tokenPriceHistory = new Map();
    this.seedData();
  }

  private seedData() {
    const sampleTokens: InsertToken[] = [
      {
        name: "Pump Token",
        symbol: "PUMP",
        description: "The original pump token. High volatility, high rewards. Built for the community.",
        supply: "1000000",
        imageUrl: "",
        creatorAddress: "0x1234567890abcdef1234567890abcdef12345678",
      },
      {
        name: "Moon Coin",
        symbol: "MOON",
        description: "To the moon and beyond! A revolutionary token for the next generation.",
        supply: "5000000",
        imageUrl: "",
        creatorAddress: "0xabcdef1234567890abcdef1234567890abcdef12",
      },
      {
        name: "Diamond Hands",
        symbol: "DIAM",
        description: "For those with diamond hands. HODL strong and prosper.",
        supply: "2500000",
        imageUrl: "",
        creatorAddress: "0x9876543210fedcba9876543210fedcba98765432",
      },
    ];

    sampleTokens.forEach(token => {
      const id = randomUUID();
      const price = Math.random() * 10 + 0.5;
      const fullToken: Token = {
        ...token,
        id,
        currentPrice: price.toFixed(4),
        marketCap: (parseFloat(token.supply) * price).toFixed(0),
        volume24h: "0",
        priceChange24h: "0",
        createdAt: new Date(),
      };
      this.tokens.set(id, fullToken);
      this.tokenPriceHistory.set(id, { price, volume: 0, lastUpdate: Date.now() });
    });
  }

  async getToken(id: string): Promise<Token | undefined> {
    return this.tokens.get(id);
  }

  async getAllTokens(): Promise<Token[]> {
    return Array.from(this.tokens.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createToken(insertToken: InsertToken): Promise<Token> {
    const id = randomUUID();
    const supply = parseFloat(insertToken.supply);
    const initialPrice = 1.0;
    const token: Token = {
      ...insertToken,
      id,
      currentPrice: initialPrice.toFixed(4),
      marketCap: (supply * initialPrice).toFixed(0),
      volume24h: "0",
      priceChange24h: "0",
      createdAt: new Date(),
    };
    this.tokens.set(id, token);
    return token;
  }

  async updateTokenPrice(id: string, price: string, change24h: string): Promise<void> {
    const token = this.tokens.get(id);
    if (token) {
      const supply = parseFloat(token.supply);
      const priceNum = parseFloat(price);
      token.currentPrice = price;
      token.priceChange24h = change24h;
      token.marketCap = (supply * priceNum).toFixed(0);
      token.volume24h = (parseFloat(token.volume24h) + Math.random() * 1000).toFixed(0);
    }
  }

  async getTransactionsByWallet(walletAddress: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(tx => tx.walletAddress === walletAddress)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const existing = Array.from(this.holdings.values()).find(
      h => h.walletAddress === insertTransaction.walletAddress && h.tokenId === insertTransaction.tokenId
    );

    const currentAmount = existing ? parseFloat(existing.amount) : 0;
    const txAmount = parseFloat(insertTransaction.amount);

    if (insertTransaction.type === 'sell' && txAmount > currentAmount) {
      throw new Error('Insufficient token balance');
    }

    // Update price based on transaction impact
    const token = this.tokens.get(insertTransaction.tokenId);
    if (token) {
      const history = this.tokenPriceHistory.get(insertTransaction.tokenId);
      if (history) {
        const txValue = parseFloat(insertTransaction.total);
        const txVolume = parseFloat(insertTransaction.amount);
        
        // Price impact: buy increases price, sell decreases price
        // Higher impact factor makes $5 trades have meaningful price changes
        const priceImpact = insertTransaction.type === 'buy' 
          ? (txVolume / parseFloat(token.supply)) * 0.02  // 2% impact per transaction (significant)
          : -(txVolume / parseFloat(token.supply)) * 0.02;
        
        const oldPrice = history.price;
        const newPrice = oldPrice * (1 + priceImpact);
        
        // Update token price
        const priceChange = ((newPrice - oldPrice) / oldPrice * 100);
        const oldChange24h = parseFloat(token.priceChange24h);
        const new24hChange = oldChange24h + priceChange;
        
        history.price = newPrice;
        history.volume += txVolume;
        history.lastUpdate = Date.now();
        
        token.currentPrice = newPrice.toFixed(4);
        token.priceChange24h = new24hChange.toFixed(2);
        token.marketCap = (parseFloat(token.supply) * newPrice).toFixed(0);
        token.volume24h = history.volume.toFixed(0);
      }
    }

    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      timestamp: new Date(),
    };
    this.transactions.set(id, transaction);

    const newAmount = insertTransaction.type === 'buy' 
      ? currentAmount + txAmount 
      : currentAmount - txAmount;

    await this.updateHolding(insertTransaction.walletAddress, insertTransaction.tokenId, newAmount.toString());

    return transaction;
  }

  async getHoldingsByWallet(walletAddress: string): Promise<Holding[]> {
    return Array.from(this.holdings.values())
      .filter(h => h.walletAddress === walletAddress && parseFloat(h.amount) > 0);
  }

  async updateHolding(walletAddress: string, tokenId: string, amount: string): Promise<void> {
    const holdingKey = `${walletAddress}-${tokenId}`;
    const existing = Array.from(this.holdings.values()).find(
      h => h.walletAddress === walletAddress && h.tokenId === tokenId
    );

    if (existing) {
      existing.amount = amount;
    } else {
      const id = randomUUID();
      const holding: Holding = {
        id,
        walletAddress,
        tokenId,
        amount,
      };
      this.holdings.set(id, holding);
    }
  }

  async clearHoldingsByWallet(walletAddress: string): Promise<void> {
    const toDelete: string[] = [];
    this.holdings.forEach((holding, key) => {
      if (holding.walletAddress === walletAddress) {
        toDelete.push(key);
      }
    });
    toDelete.forEach(key => this.holdings.delete(key));
  }

  async getPortfolio(walletAddress: string): Promise<PortfolioData> {
    const holdings = await this.getHoldingsByWallet(walletAddress);
    
    const holdingsWithTokens = await Promise.all(
      holdings.map(async (holding) => {
        const token = await this.getToken(holding.tokenId);
        if (!token) return null;
        
        const amount = parseFloat(holding.amount);
        const price = parseFloat(token.currentPrice);
        const value = amount * price;
        const change24h = parseFloat(token.priceChange24h);

        return {
          token,
          amount,
          value,
          change24h,
        };
      })
    );

    const validHoldings = holdingsWithTokens.filter(h => h !== null) as NonNullable<typeof holdingsWithTokens[0]>[];

    const totalValue = validHoldings.reduce((sum, h) => sum + h.value, 0);
    const weightedChange = validHoldings.reduce((sum, h) => {
      const weight = h.value / totalValue;
      return sum + (h.change24h * weight);
    }, 0);

    return {
      totalValue,
      change24h: totalValue > 0 ? weightedChange : 0,
      holdings: validHoldings,
    };
  }
}

export const storage = new MemStorage();
