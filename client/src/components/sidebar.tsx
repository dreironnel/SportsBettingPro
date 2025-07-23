import { useQuery } from "@tanstack/react-query";
import type { Sport } from "@shared/schema";

export default function Sidebar() {
  const { data: sports = [] } = useQuery<Sport[]>({
    queryKey: ["/api/sports"],
  });

  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Sports</h3>
        <nav className="space-y-2">
          {sports.map((sport, index) => (
            <a
              key={sport.id}
              href="#"
              className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                index === 0
                  ? "bg-msport-green text-white"
                  : "hover:bg-gray-50 text-gray-700"
              }`}
            >
              <div className="flex items-center">
                <i className={`${sport.icon} mr-3`}></i>
                <span>{sport.name}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                index === 0
                  ? "bg-white text-msport-green"
                  : "bg-gray-200 text-gray-600"
              }`}>
                {sport.eventCount}
              </span>
            </a>
          ))}
        </nav>
      </div>

      {/* Quick Features */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Features</h3>
        <div className="space-y-3">
          <div className="flex items-center text-sm">
            <i className="fas fa-bolt text-msport-orange mr-3"></i>
            <span>Instant Withdrawals</span>
          </div>
          <div className="flex items-center text-sm">
            <i className="fas fa-headset text-msport-orange mr-3"></i>
            <span>24/7 Online Help</span>
          </div>
          <div className="flex items-center text-sm">
            <i className="fas fa-chart-line text-msport-orange mr-3"></i>
            <span>Best Odds</span>
          </div>
          <div className="flex items-center text-sm">
            <i className="fas fa-dice text-msport-orange mr-3"></i>
            <span>Casino Games</span>
          </div>
        </div>
      </div>
    </div>
  );
}
