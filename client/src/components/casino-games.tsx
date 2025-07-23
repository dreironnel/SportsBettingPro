import { useQuery } from "@tanstack/react-query";
import type { CasinoGame } from "@shared/schema";

export default function CasinoGames() {
  const { data: games = [] } = useQuery<CasinoGame[]>({
    queryKey: ["/api/casino/games"],
  });

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Casino Games</h2>
        <button className="text-msport-green hover:text-msport-dark-green font-medium">View All</button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {games.map((game) => (
          <div
            key={game.id}
            className="relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          >
            <img
              src={game.image}
              alt={game.name}
              className="w-full h-32 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-2 left-2 text-white text-sm font-medium">
              {game.name}
            </div>
            {game.isLive && (
              <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                LIVE
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
