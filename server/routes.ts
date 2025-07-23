import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBetslipSelectionSchema, insertBetSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Sports routes
  app.get("/api/sports", async (req, res) => {
    try {
      const sports = await storage.getSports();
      res.json(sports);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sports" });
    }
  });

  // Matches routes
  app.get("/api/matches", async (req, res) => {
    try {
      const matches = await storage.getMatches();
      res.json(matches);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  app.get("/api/matches/live", async (req, res) => {
    try {
      const liveMatches = await storage.getLiveMatches();
      res.json(liveMatches);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch live matches" });
    }
  });

  app.get("/api/matches/upcoming", async (req, res) => {
    try {
      const upcomingMatches = await storage.getUpcomingMatches();
      res.json(upcomingMatches);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch upcoming matches" });
    }
  });

  // Odds routes
  app.get("/api/matches/:id/odds", async (req, res) => {
    try {
      const matchId = parseInt(req.params.id);
      const odds = await storage.getOddsByMatch(matchId);
      res.json(odds);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch odds" });
    }
  });

  // Betslip routes
  app.get("/api/betslip/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const selections = await storage.getBetslipSelections(userId);
      res.json(selections);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch betslip selections" });
    }
  });

  app.post("/api/betslip", async (req, res) => {
    try {
      const validatedData = insertBetslipSelectionSchema.parse(req.body);
      const selection = await storage.addToBetslip(validatedData);
      res.json(selection);
    } catch (error) {
      res.status(400).json({ message: "Invalid betslip selection data" });
    }
  });

  app.delete("/api/betslip/:userId/:selectionId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const selectionId = parseInt(req.params.selectionId);
      await storage.removeFromBetslip(userId, selectionId);
      res.json({ message: "Selection removed from betslip" });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove selection" });
    }
  });

  app.delete("/api/betslip/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      await storage.clearBetslip(userId);
      res.json({ message: "Betslip cleared" });
    } catch (error) {
      res.status(500).json({ message: "Failed to clear betslip" });
    }
  });

  // Betting routes
  app.post("/api/bets", async (req, res) => {
    try {
      const validatedData = insertBetSchema.parse(req.body);
      const bet = await storage.placeBet(validatedData);
      
      // Clear betslip after successful bet placement
      await storage.clearBetslip(validatedData.userId);
      
      res.json(bet);
    } catch (error) {
      res.status(400).json({ message: "Invalid bet data" });
    }
  });

  app.get("/api/bets/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const bets = await storage.getUserBets(userId);
      res.json(bets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user bets" });
    }
  });

  // Casino routes
  app.get("/api/casino/games", async (req, res) => {
    try {
      const games = await storage.getCasinoGames();
      res.json(games);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch casino games" });
    }
  });

  // Winners routes
  app.get("/api/winners", async (req, res) => {
    try {
      const winners = await storage.getRecentWinners();
      res.json(winners);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recent winners" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
