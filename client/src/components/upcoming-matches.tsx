import { useQuery } from "@tanstack/react-query";
import { useBetslip } from "@/hooks/use-betslip";
import type { Match, Team, Sport } from "@shared/schema";

interface UpcomingMatch extends Match {
  homeTeam: Team;
  awayTeam: Team;
  sport: Sport;
}

export default function UpcomingMatches() {
  const { data: upcomingMatches = [] } = useQuery<UpcomingMatch[]>({
    queryKey: ["/api/matches/upcoming"],
  });

  const { addSelection } = useBetslip();

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false
    });
  };

  const getTeamInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 3);
  };

  const handleOddsClick = (match: UpcomingMatch, selection: string, odds: number) => {
    const betslipSelection = {
      id: Date.now(),
      matchId: match.id,
      oddsId: 1,
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
      market: "1X2",
      selection,
      odds,
      league: match.league,
    };

    addSelection(betslipSelection);
  };

  // Mock odds for demonstration
  const getRandomOdds = () => ({
    home: parseFloat((Math.random() * 2 + 1.5).toFixed(2)),
    draw: parseFloat((Math.random() * 1.5 + 3).toFixed(2)),
    away: parseFloat((Math.random() * 2 + 1.5).toFixed(2)),
  });

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Today's Matches</h2>
        <div className="flex space-x-2">
          <button className="px-3 py-1 bg-msport-green text-white rounded text-sm">All</button>
          <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">Premier League</button>
          <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">Champions League</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {upcomingMatches.map((match) => {
          const odds = getRandomOdds();
          return (
            <div key={match.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-gray-500">
                  {match.league} • {formatTime(match.startTime.toString())}
                </div>
                <div className="text-xs bg-gray-100 px-2 py-1 rounded">+{match.marketCount} Markets</div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {getTeamInitials(match.homeTeam.name)}
                  </div>
                  <span className="font-medium">{match.homeTeam.name}</span>
                </div>
                <div className="text-xs text-gray-500">vs</div>
                <div className="flex items-center space-x-3">
                  <span className="font-medium">{match.awayTeam.name}</span>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {getTeamInitials(match.awayTeam.name)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleOddsClick(match, "1", odds.home)}
                  className="bg-gray-100 hover:bg-msport-green hover:text-white p-3 rounded transition-colors text-center"
                >
                  <div className="text-xs text-gray-500 mb-1">1</div>
                  <div className="font-bold">{odds.home}</div>
                </button>
                <button
                  onClick={() => handleOddsClick(match, "X", odds.draw)}
                  className="bg-gray-100 hover:bg-msport-green hover:text-white p-3 rounded transition-colors text-center"
                >
                  <div className="text-xs text-gray-500 mb-1">X</div>
                  <div className="font-bold">{odds.draw}</div>
                </button>
                <button
                  onClick={() => handleOddsClick(match, "2", odds.away)}
                  className="bg-gray-100 hover:bg-msport-green hover:text-white p-3 rounded transition-colors text-center"
                >
                  <div className="text-xs text-gray-500 mb-1">2</div>
                  <div className="font-bold">{odds.away}</div>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
