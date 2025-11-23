import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tokens = pgTable("tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  symbol: text("symbol").notNull(),
  description: text("description").notNull(),
  supply: numeric("supply").notNull(),
  imageUrl: text("image_url"),
  creatorAddress: text("creator_address").notNull(),
  currentPrice: numeric("current_price").notNull().default("1.0"),
  marketCap: numeric("market_cap").notNull().default("0"),
  volume24h: numeric("volume_24h").notNull().default("0"),
  priceChange24h: numeric("price_change_24h").notNull().default("0"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tokenId: varchar("token_id").notNull(),
  type: text("type").notNull(),
  amount: numeric("amount").notNull(),
  price: numeric("price").notNull(),
  total: numeric("total").notNull(),
  walletAddress: text("wallet_address").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const holdings = pgTable("holdings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  walletAddress: text("wallet_address").notNull(),
  tokenId: varchar("token_id").notNull(),
  amount: numeric("amount").notNull(),
});

export const insertTokenSchema = createInsertSchema(tokens).omit({
  id: true,
  currentPrice: true,
  marketCap: true,
  volume24h: true,
  priceChange24h: true,
  createdAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  timestamp: true,
});

export const insertHoldingSchema = createInsertSchema(holdings).omit({
  id: true,
});

export type InsertToken = z.infer<typeof insertTokenSchema>;
export type Token = typeof tokens.$inferSelect;

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

export type InsertHolding = z.infer<typeof insertHoldingSchema>;
export type Holding = typeof holdings.$inferSelect;

export interface PriceUpdate {
  tokenId: string;
  price: number;
  change24h: number;
  timestamp: number;
}

export interface PortfolioData {
  totalValue: number;
  change24h: number;
  holdings: Array<{
    token: Token;
    amount: number;
    value: number;
    change24h: number;
  }>;
}
