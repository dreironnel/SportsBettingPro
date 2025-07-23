export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">MSport</h3>
            <p className="text-gray-400 text-sm">
              Licensed by Lagos State Lotteries and Gaming Authority (LSLGA) under License No. LSLGA/OP/OSB/MS181233.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Sports</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Football</a></li>
              <li><a href="#" className="hover:text-white">Basketball</a></li>
              <li><a href="#" className="hover:text-white">Tennis</a></li>
              <li><a href="#" className="hover:text-white">Live Betting</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Casino</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Slots</a></li>
              <li><a href="#" className="hover:text-white">Live Casino</a></li>
              <li><a href="#" className="hover:text-white">Poker</a></li>
              <li><a href="#" className="hover:text-white">Roulette</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Responsible Gaming</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 MSport Nigeria. All rights reserved. | 18+ | Play Responsibly</p>
        </div>
      </div>
    </footer>
  );
}
