import { pgTable, text, serial, integer, boolean, timestamp, decimal, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0.00"),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sports = pgTable("sports", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
  eventCount: integer("event_count").default(0),
});

export const teams = pgTable("teams", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  abbreviation: text("abbreviation").notNull(),
  logo: text("logo"),
});

export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  homeTeamId: integer("home_team_id").references(() => teams.id),
  awayTeamId: integer("away_team_id").references(() => teams.id),
  sportId: integer("sport_id").references(() => sports.id),
  league: text("league").notNull(),
  startTime: timestamp("start_time").notNull(),
  status: text("status").notNull(), // 'upcoming', 'live', 'finished'
  homeScore: integer("home_score").default(0),
  awayScore: integer("away_score").default(0),
  minute: text("minute"),
  marketCount: integer("market_count").default(3),
});

export const odds = pgTable("odds", {
  id: serial("id").primaryKey(),
  matchId: integer("match_id").references(() => matches.id),
  market: text("market").notNull(), // '1X2', 'over_under', 'both_teams_score', etc.
  selection: text("selection").notNull(), // '1', 'X', '2', 'over', 'under', 'yes', 'no'
  odds: decimal("odds", { precision: 5, scale: 2 }).notNull(),
  isActive: boolean("is_active").default(true),
});

export const betslipSelections = pgTable("betslip_selections", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  matchId: integer("match_id").references(() => matches.id),
  oddsId: integer("odds_id").references(() => odds.id),
  selection: text("selection").notNull(),
  odds: decimal("odds", { precision: 5, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const bets = pgTable("bets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  stake: decimal("stake", { precision: 10, scale: 2 }).notNull(),
  totalOdds: decimal("total_odds", { precision: 10, scale: 2 }).notNull(),
  potentialWin: decimal("potential_win", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull(), // 'pending', 'won', 'lost', 'void'
  selections: jsonb("selections").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const casinoGames = pgTable("casino_games", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  image: text("image").notNull(),
  isLive: boolean("is_live").default(false),
});

export const winners = pgTable("winners", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  round: text("round").notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
});

export const insertOddsSchema = createInsertSchema(odds).omit({
  id: true,
});

export const insertBetslipSelectionSchema = createInsertSchema(betslipSelections).omit({
  id: true,
  createdAt: true,
});

export const insertBetSchema = createInsertSchema(bets).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Sport = typeof sports.$inferSelect;
export type Team = typeof teams.$inferSelect;
export type Match = typeof matches.$inferSelect;
export type Odds = typeof odds.$inferSelect;
export type BetslipSelection = typeof betslipSelections.$inferSelect;
export type Bet = typeof bets.$inferSelect;
export type CasinoGame = typeof casinoGames.$inferSelect;
export type Winner = typeof winners.$inferSelect;

export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type InsertOdds = z.infer<typeof insertOddsSchema>;
export type InsertBetslipSelection = z.infer<typeof insertBetslipSelectionSchema>;
export type InsertBet = z.infer<typeof insertBetSchema>;
