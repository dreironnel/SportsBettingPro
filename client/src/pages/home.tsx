import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import LiveMatches from "@/components/live-matches";
import UpcomingMatches from "@/components/upcoming-matches";
import CasinoGames from "@/components/casino-games";
import WinnersShowcase from "@/components/winners-showcase";
import Footer from "@/components/footer";
import Betslip from "@/components/betslip";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Hero Promotion Banner */}
        <div className="bg-gradient-to-r from-msport-green to-emerald-400 rounded-xl p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">EVERY THURSDAY</h2>
              <p className="text-xl mb-1">500,000 NGN</p>
              <p className="text-lg font-semibold">CASH GIVEAWAY</p>
            </div>
            <div className="mt-4 md:mt-0">
              <img 
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" 
                alt="Sports betting mobile app interface" 
                className="rounded-lg shadow-lg" 
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Sidebar />
          
          {/* Main Betting Area */}
          <div className="lg:col-span-3">
            <LiveMatches />
            <UpcomingMatches />
            <CasinoGames />
            <WinnersShowcase />
          </div>
        </div>
      </main>

      <Footer />
      <Betslip />
    </div>
  );
}
