import { 
  users, sports, teams, matches, odds, betslipSelections, bets, casinoGames, winners,
  type User, type InsertUser, type Sport, type Team, type Match, type InsertMatch,
  type Odds, type InsertOdds, type BetslipSelection, type InsertBetslipSelection,
  type Bet, type InsertBet, type CasinoGame, type Winner
} from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Sports
  getSports(): Promise<Sport[]>;
  
  // Teams
  getTeams(): Promise<Team[]>;
  getTeam(id: number): Promise<Team | undefined>;
  
  // Matches
  getMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team; sport: Sport })[]>;
  getLiveMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team; sport: Sport })[]>;
  getUpcomingMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team; sport: Sport })[]>;
  getMatch(id: number): Promise<Match | undefined>;
  createMatch(match: InsertMatch): Promise<Match>;
  
  // Odds
  getOddsByMatch(matchId: number): Promise<Odds[]>;
  createOdds(odds: InsertOdds): Promise<Odds>;
  
  // Betslip
  getBetslipSelections(userId: number): Promise<BetslipSelection[]>;
  addToBetslip(selection: InsertBetslipSelection): Promise<BetslipSelection>;
  removeFromBetslip(userId: number, selectionId: number): Promise<void>;
  clearBetslip(userId: number): Promise<void>;
  
  // Bets
  placeBet(bet: InsertBet): Promise<Bet>;
  getUserBets(userId: number): Promise<Bet[]>;
  
  // Casino Games
  getCasinoGames(): Promise<CasinoGame[]>;
  
  // Winners
  getRecentWinners(): Promise<Winner[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private sports: Map<number, Sport> = new Map();
  private teams: Map<number, Team> = new Map();
  private matches: Map<number, Match> = new Map();
  private odds: Map<number, Odds> = new Map();
  private betslipSelections: Map<number, BetslipSelection> = new Map();
  private bets: Map<number, Bet> = new Map();
  private casinoGames: Map<number, CasinoGame> = new Map();
  private winners: Map<number, Winner> = new Map();
  
  private currentUserId = 1;
  private currentSportId = 1;
  private currentTeamId = 1;
  private currentMatchId = 1;
  private currentOddsId = 1;
  private currentBetslipSelectionId = 1;
  private currentBetId = 1;
  private currentCasinoGameId = 1;
  private currentWinnerId = 1;

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize sports
    const sportsData = [
      { name: "Football", icon: "fas fa-futbol", eventCount: 156 },
      { name: "Basketball", icon: "fas fa-basketball-ball", eventCount: 23 },
      { name: "Tennis", icon: "fas fa-tennis-ball", eventCount: 18 },
      { name: "Hockey", icon: "fas fa-hockey-puck", eventCount: 12 },
      { name: "Volleyball", icon: "fas fa-volleyball-ball", eventCount: 8 },
    ];

    sportsData.forEach(sport => {
      const id = this.currentSportId++;
      this.sports.set(id, { id, ...sport });
    });

    // Initialize teams
    const teamsData = [
      { name: "Manchester United", abbreviation: "MU", logo: "" },
      { name: "Liverpool", abbreviation: "LIV", logo: "" },
      { name: "Arsenal", abbreviation: "ARS", logo: "" },
      { name: "Barcelona", abbreviation: "BAR", logo: "" },
      { name: "Real Madrid", abbreviation: "RM", logo: "" },
      { name: "Atletico Madrid", abbreviation: "ATM", logo: "" },
      { name: "Juventus", abbreviation: "JUV", logo: "" },
      { name: "AC Milan", abbreviation: "MIL", logo: "" },
      { name: "Borussia Dortmund", abbreviation: "BVB", logo: "" },
      { name: "Bayern Munich", abbreviation: "BAY", logo: "" },
    ];

    teamsData.forEach(team => {
      const id = this.currentTeamId++;
      this.teams.set(id, { id, ...team });
    });

    // Initialize matches
    const now = new Date();
    const matchesData = [
      {
        homeTeamId: 1, awayTeamId: 2, sportId: 1, league: "Premier League",
        startTime: new Date(now.getTime() - 30 * 60000), status: "live",
        homeScore: 2, awayScore: 1, minute: "78'", marketCount: 85
      },
      {
        homeTeamId: 4, awayTeamId: 6, sportId: 1, league: "La Liga",
        startTime: new Date(now.getTime() - 15 * 60000), status: "live",
        homeScore: 0, awayScore: 0, minute: "34'", marketCount: 92
      },
      {
        homeTeamId: 1, awayTeamId: 3, sportId: 1, league: "Premier League",
        startTime: new Date(now.getTime() + 2 * 60 * 60000), status: "upcoming",
        homeScore: 0, awayScore: 0, minute: null, marketCount: 85
      },
      {
        homeTeamId: 4, awayTeamId: 6, sportId: 1, league: "La Liga",
        startTime: new Date(now.getTime() + 4 * 60 * 60000), status: "upcoming",
        homeScore: 0, awayScore: 0, minute: null, marketCount: 92
      },
      {
        homeTeamId: 7, awayTeamId: 8, sportId: 1, league: "Serie A",
        startTime: new Date(now.getTime() + 3 * 60 * 60000), status: "upcoming",
        homeScore: 0, awayScore: 0, minute: null, marketCount: 78
      },
      {
        homeTeamId: 9, awayTeamId: 10, sportId: 1, league: "Bundesliga",
        startTime: new Date(now.getTime() + 1 * 60 * 60000), status: "upcoming",
        homeScore: 0, awayScore: 0, minute: null, marketCount: 89
      },
    ];

    matchesData.forEach(match => {
      const id = this.currentMatchId++;
      this.matches.set(id, { id, ...match });
    });

    // Initialize odds for each match
    Array.from(this.matches.keys()).forEach(matchId => {
      const oddsData = [
        { matchId, market: "1X2", selection: "1", odds: Math.random() * 2 + 1.5 },
        { matchId, market: "1X2", selection: "X", odds: Math.random() * 1.5 + 3 },
        { matchId, market: "1X2", selection: "2", odds: Math.random() * 2 + 1.5 },
      ];

      oddsData.forEach(odd => {
        const id = this.currentOddsId++;
        this.odds.set(id, { 
          id, 
          ...odd, 
          odds: parseFloat(odd.odds.toFixed(2)),
          isActive: true 
        });
      });
    });

    // Initialize casino games
    const casinoGamesData = [
      { name: "Golden Slots", category: "slots", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200", isLive: false },
      { name: "Live Poker", category: "poker", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200", isLive: true },
      { name: "Roulette", category: "roulette", image: "https://pixabay.com/get/g88d4bd886abe2c1b4fed08efa23d86804af1e70af08055bdafca5afe33f5ec1c731d278842d39864ddccf9521a3adac2902797e732647f0e4d1fab27cc25296a_1280.jpg", isLive: true },
      { name: "Blackjack", category: "blackjack", image: "https://pixabay.com/get/g212a6477ff843866e8c9f014826ed0ab56f7b2219f542df90305625b1dbd861360baeb571dbce1580b2c4c8ec714c1a3d61ce07f09b6d9246a4bf620fe27bb38_1280.jpg", isLive: true },
    ];

    casinoGamesData.forEach(game => {
      const id = this.currentCasinoGameId++;
      this.casinoGames.set(id, { id, ...game });
    });

    // Initialize recent winners
    const winnersData = [
      { name: "Johnson", phone: "802****461", amount: 50000, round: "Round: 03/07 - 10/07", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" },
      { name: "Ndubuisi", phone: "705****454", amount: 75000, round: "Round: 26/06 - 03/07", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" },
      { name: "Anthony", phone: "706****216", amount: 100000, round: "Round: 19/06 - 26/06", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" },
    ];

    winnersData.forEach(winner => {
      const id = this.currentWinnerId++;
      this.winners.set(id, { id, ...winner, createdAt: new Date() });
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id, 
      balance: "1000.00",
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getSports(): Promise<Sport[]> {
    return Array.from(this.sports.values());
  }

  async getTeams(): Promise<Team[]> {
    return Array.from(this.teams.values());
  }

  async getTeam(id: number): Promise<Team | undefined> {
    return this.teams.get(id);
  }

  async getMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team; sport: Sport })[]> {
    const matches = Array.from(this.matches.values());
    return Promise.all(matches.map(async match => ({
      ...match,
      homeTeam: this.teams.get(match.homeTeamId!)!,
      awayTeam: this.teams.get(match.awayTeamId!)!,
      sport: this.sports.get(match.sportId!)!,
    })));
  }

  async getLiveMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team; sport: Sport })[]> {
    const allMatches = await this.getMatches();
    return allMatches.filter(match => match.status === "live");
  }

  async getUpcomingMatches(): Promise<(Match & { homeTeam: Team; awayTeam: Team; sport: Sport })[]> {
    const allMatches = await this.getMatches();
    return allMatches.filter(match => match.status === "upcoming");
  }

  async getMatch(id: number): Promise<Match | undefined> {
    return this.matches.get(id);
  }

  async createMatch(match: InsertMatch): Promise<Match> {
    const id = this.currentMatchId++;
    const newMatch: Match = { ...match, id };
    this.matches.set(id, newMatch);
    return newMatch;
  }

  async getOddsByMatch(matchId: number): Promise<Odds[]> {
    return Array.from(this.odds.values()).filter(odd => odd.matchId === matchId);
  }

  async createOdds(odds: InsertOdds): Promise<Odds> {
    const id = this.currentOddsId++;
    const newOdds: Odds = { ...odds, id };
    this.odds.set(id, newOdds);
    return newOdds;
  }

  async getBetslipSelections(userId: number): Promise<BetslipSelection[]> {
    return Array.from(this.betslipSelections.values()).filter(selection => selection.userId === userId);
  }

  async addToBetslip(selection: InsertBetslipSelection): Promise<BetslipSelection> {
    const id = this.currentBetslipSelectionId++;
    const newSelection: BetslipSelection = { 
      ...selection, 
      id, 
      createdAt: new Date() 
    };
    this.betslipSelections.set(id, newSelection);
    return newSelection;
  }

  async removeFromBetslip(userId: number, selectionId: number): Promise<void> {
    const selection = this.betslipSelections.get(selectionId);
    if (selection && selection.userId === userId) {
      this.betslipSelections.delete(selectionId);
    }
  }

  async clearBetslip(userId: number): Promise<void> {
    const userSelections = Array.from(this.betslipSelections.entries()).filter(
      ([_, selection]) => selection.userId === userId
    );
    userSelections.forEach(([id, _]) => this.betslipSelections.delete(id));
  }

  async placeBet(bet: InsertBet): Promise<Bet> {
    const id = this.currentBetId++;
    const newBet: Bet = { 
      ...bet, 
      id, 
      createdAt: new Date() 
    };
    this.bets.set(id, newBet);
    return newBet;
  }

  async getUserBets(userId: number): Promise<Bet[]> {
    return Array.from(this.bets.values()).filter(bet => bet.userId === userId);
  }

  async getCasinoGames(): Promise<CasinoGame[]> {
    return Array.from(this.casinoGames.values());
  }

  async getRecentWinners(): Promise<Winner[]> {
    return Array.from(this.winners.values()).slice(0, 3);
  }
}

export const storage = new MemStorage();
