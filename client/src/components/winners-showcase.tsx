import { useQuery } from "@tanstack/react-query";
import type { Winner } from "@shared/schema";

export default function WinnersShowcase() {
  const { data: winners = [] } = useQuery<Winner[]>({
    queryKey: ["/api/winners"],
  });

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Winners</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {winners.map((winner) => (
          <div key={winner.id} className="border rounded-lg p-4 text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden">
              <img
                src={winner.image || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64"}
                alt={`Winner ${winner.name}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="font-medium text-gray-900">{winner.name}</div>
            <div className="text-sm text-gray-500">{winner.phone}</div>
            <div className="text-lg font-bold text-msport-green">
              {formatAmount(parseFloat(winner.amount.toString()))}
            </div>
            <div className="text-xs text-gray-400">{winner.round}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
