import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [balance] = useState(1000.00);

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-msport-green">MSport</h1>
              <p className="text-xs text-gray-500">MORE THAN SPORT</p>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:ml-8 md:flex space-x-8">
              <a href="#" className="text-msport-green font-medium hover:text-msport-dark-green transition-colors">Sports</a>
              <a href="#" className="text-gray-700 hover:text-msport-green transition-colors">Live</a>
              <a href="#" className="text-gray-700 hover:text-msport-green transition-colors">Casino</a>
              <a href="#" className="text-gray-700 hover:text-msport-green transition-colors">Virtual</a>
              <a href="#" className="text-gray-700 hover:text-msport-green transition-colors">Promotions</a>
            </nav>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-lg">
              <span className="text-sm font-medium">NGN</span>
              <span className="text-lg font-bold text-msport-green">{balance.toFixed(2)}</span>
            </div>
            <Button className="bg-msport-green text-white px-4 py-2 rounded-lg hover:bg-msport-dark-green transition-colors font-medium">
              Login
            </Button>
            <Button className="bg-msport-orange text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium">
              Register
            </Button>
            
            {/* Mobile menu button */}
            <button className="md:hidden p-2">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
