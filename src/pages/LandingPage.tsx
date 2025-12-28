import { Shield, TrendingDown, Lock, BarChart3, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Navigation */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center text-lg font-semibold">
              <Shield className="text-blue-400 mr-2" size={24} />
              PROTEGO
            </Link>
            <div className="flex gap-4">
              <Link to="/vaults" className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
                Vaults
              </Link>
              <Link to="/create" className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg transition-colors">
                Create
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
              <Shield size={32} />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            PROTEGO
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            One-click downside protection for ETH holders. No options jargon, just simple risk management.
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            "What if it dumps while I'm asleep?" — We've got you covered with capped downside protection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/vaults"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl text-lg font-semibold transition-all"
            >
              Explore Vaults
            </Link>
            <Link
              to="/create"
              className="px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl text-lg font-semibold transition-all"
            >
              Create Protection
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800/50 rounded-2xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/20 mb-4">
              <BarChart3 className="text-blue-400" size={24} />
            </div>
            <div className="text-3xl font-bold mb-2">$42.7M</div>
            <div className="text-gray-400">Total Value Protected</div>
          </div>
          <div className="bg-gray-800/50 rounded-2xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 mb-4">
              <Users className="text-green-400" size={24} />
            </div>
            <div className="text-3xl font-bold mb-2">1,248</div>
            <div className="text-gray-400">Active Positions</div>
          </div>
          <div className="bg-gray-800/50 rounded-2xl p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-500/20 mb-4">
              <Shield className="text-purple-400" size={24} />
            </div>
            <div className="text-3xl font-bold mb-2">99.7%</div>
            <div className="text-gray-400">Protection Success Rate</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose PROTEGO?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-800/30 rounded-2xl p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-500/20 mb-4">
              <TrendingDown className="text-red-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-3">Capped Downside</h3>
            <p className="text-gray-400">
              Know your maximum loss upfront. No surprises, just clear risk parameters.
            </p>
          </div>
          <div className="bg-gray-800/30 rounded-2xl p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/20 mb-4">
              <Lock className="text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-3">No Options Jargon</h3>
            <p className="text-gray-400">
              Simple protection levels instead of complex Greeks, strikes, and expiries.
            </p>
          </div>
          <div className="bg-gray-800/30 rounded-2xl p-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 mb-4">
              <Zap className="text-green-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-3">One-Click Protection</h3>
            <p className="text-gray-400">
              Set it and forget it. Your ETH is protected automatically for the chosen period.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-2xl font-bold mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold mb-3">Choose Protection</h3>
            <p className="text-gray-400">
              Select your protection level (-10%, -20%, -30%) and duration (7, 14, 30 days).
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-2xl font-bold mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold mb-3">Deposit ETH</h3>
            <p className="text-gray-400">
              Deposit your ETH. A portion pays for protection, the rest stays in the vault.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-2xl font-bold mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold mb-3">Get Protected</h3>
            <p className="text-gray-400">
              Your ETH is now protected. Maximum loss is capped at your chosen level.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Protect Your ETH?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of ETH holders who sleep better knowing their downside is capped.
          </p>
          <Link
            to="/vaults"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl text-lg font-semibold transition-all"
          >
            Get Started Now
            <Zap className="ml-2" size={20} />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Shield className="text-blue-400 mr-2" size={24} />
            <span className="text-xl font-semibold">PROTEGO</span>
          </div>
          <div className="text-gray-400 text-center md:text-right">
            <p className="mb-2">Risk management for retail ETH holders</p>
            <p className="text-sm">"What's the maximum I can lose?" — We answer that.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
