export interface BetslipSelection {
  id: number;
  matchId: number;
  oddsId: number;
  homeTeam: string;
  awayTeam: string;
  market: string;
  selection: string;
  odds: number;
  league: string;
}

export interface BetslipState {
  selections: BetslipSelection[];
  stake: number;
  totalOdds: number;
  potentialWin: number;
  isOpen: boolean;
}
