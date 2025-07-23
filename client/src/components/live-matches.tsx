import { useQuery } from "@tanstack/react-query";
import { useBetslip } from "@/hooks/use-betslip";
import type { Match, Team, Sport, Odds } from "@shared/schema";

interface LiveMatch extends Match {
  homeTeam: Team;
  awayTeam: Team;
  sport: Sport;
}

export default function LiveMatches() {
  const { data: liveMatches = [] } = useQuery<LiveMatch[]>({
    queryKey: ["/api/matches/live"],
  });

  const { addSelection } = useBetslip();

  const handleOddsClick = async (match: LiveMatch, selection: string, odds: number) => {
    // In a real app, we'd fetch the specific odds ID from the API
    const betslipSelection = {
      id: Date.now(), // Temporary ID
      matchId: match.id,
      oddsId: 1, // Would be fetched from API
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
      market: "1X2",
      selection,
      odds,
      league: match.league,
    };

    addSelection(betslipSelection);
  };

  if (liveMatches.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <span className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></span>
          Live Matches
        </h2>
        <button className="text-msport-green hover:text-msport-dark-green font-medium">View All</button>
      </div>
      
      {liveMatches.map((match) => (
        <div key={match.id} className="border rounded-lg p-4 mb-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="font-medium">{match.homeTeam.name}</div>
                <div className="text-sm text-gray-500">vs</div>
                <div className="font-medium">{match.awayTeam.name}</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-msport-green">
                  {match.homeScore} - {match.awayScore}
                </div>
                <div className="text-sm text-gray-500">{match.minute}</div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleOddsClick(match, "1", 1.85)}
                className="bg-gray-100 hover:bg-msport-green hover:text-white px-4 py-2 rounded transition-colors font-medium"
              >
                1.85
              </button>
              <button
                onClick={() => handleOddsClick(match, "X", 3.40)}
                className="bg-gray-100 hover:bg-msport-green hover:text-white px-4 py-2 rounded transition-colors font-medium"
              >
                3.40
              </button>
              <button
                onClick={() => handleOddsClick(match, "2", 2.10)}
                className="bg-gray-100 hover:bg-msport-green hover:text-white px-4 py-2 rounded transition-colors font-medium"
              >
                2.10
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
