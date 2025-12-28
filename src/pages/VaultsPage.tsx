// shieldvault/src/pages/VaultsPage.tsx
import { Shield, TrendingDown, Clock, DollarSign, Users, BarChart3, ArrowRight, Lock, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Vault {
  id: string;
  name: string;
  protectionLevel: number; // -10, -20, -30
  durationDays: number; // 7, 14, 30
  premiumRate: number; // percentage
  maxLoss: number; // percentage
  tvl: number; // in millions
  activePositions: number;
  historicalSuccessRate: number;
  apy: number; // annual percentage yield
  isActive: boolean;
  colorClass: string;
}

export default function VaultsPage() {
  const vaults: Vault[] = [
    {
      id: 'eth-10p-7d',
      name: 'ETH 10% Shield',
      protectionLevel: -10,
      durationDays: 7,
      premiumRate: 1.5,
      maxLoss: 10,
      tvl: 12.4,
      activePositions: 428,
      historicalSuccessRate: 99.9,
      apy: -1.5, // Negative because it's a cost
      isActive: true,
      colorClass: 'from-green-600/20 to-green-700/20 border-green-500/30',
    },
    {
      id: 'eth-20p-14d',
      name: 'ETH 20% Shield',
      protectionLevel: -20,
      durationDays: 14,
      premiumRate: 3.2,
      maxLoss: 20,
      tvl: 28.7,
      activePositions: 892,
      historicalSuccessRate: 99.7,
      apy: -3.2,
      isActive: true,
      colorClass: 'from-yellow-600/20 to-yellow-700/20 border-yellow-500/30',
    },
    {
      id: 'eth-30p-30d',
      name: 'ETH 30% Shield',
      protectionLevel: -30,
      durationDays: 30,
      premiumRate: 5.8,
      maxLoss: 30,
      tvl: 19.3,
      activePositions: 567,
      historicalSuccessRate: 99.5,
      apy: -5.8,
      isActive: true,
      colorClass: 'from-red-600/20 to-red-700/20 border-red-500/30',
    },
    {
      id: 'eth-10p-30d',
      name: 'ETH 10% Long Shield',
      protectionLevel: -10,
      durationDays: 30,
      premiumRate: 4.2,
      maxLoss: 10,
      tvl: 8.9,
      activePositions: 312,
      historicalSuccessRate: 99.8,
      apy: -4.2,
      isActive: true,
      colorClass: 'from-green-600/20 to-green-700/20 border-green-500/30',
    },
    {
      id: 'eth-20p-7d',
      name: 'ETH 20% Quick Shield',
      protectionLevel: -20,
      durationDays: 7,
      premiumRate: 1.8,
      maxLoss: 20,
      tvl: 15.6,
      activePositions: 521,
      historicalSuccessRate: 99.6,
      apy: -1.8,
      isActive: true,
      colorClass: 'from-yellow-600/20 to-yellow-700/20 border-yellow-500/30',
    },
    {
      id: 'eth-30p-14d',
      name: 'ETH 30% Mid Shield',
      protectionLevel: -30,
      durationDays: 14,
      premiumRate: 4.5,
      maxLoss: 30,
      tvl: 11.2,
      activePositions: 398,
      historicalSuccessRate: 99.4,
      apy: -4.5,
      isActive: true,
      colorClass: 'from-red-600/20 to-red-700/20 border-red-500/30',
    },
  ];

  const userPositions = [
    { vaultId: 'eth-20p-14d', amount: 2.5, expiry: '2024-04-15', protectedValue: 4800 },
    { vaultId: 'eth-10p-7d', amount: 1.2, expiry: '2024-04-08', protectedValue: 2300 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center mb-8">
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

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center">
              <Shield className="text-blue-400 mr-3" size={32} />
              Shield Vaults
            </h1>
            <p className="text-gray-400">Browse and deposit into downside protection vaults</p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              to="/create"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl font-semibold transition-all flex items-center"
            >
              Create Custom Protection
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <DollarSign className="text-green-400 mr-2" size={20} />
              <span className="text-gray-400">Total Protected Value</span>
            </div>
            <div className="text-2xl font-bold">$42.7M</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Users className="text-blue-400 mr-2" size={20} />
              <span className="text-gray-400">Active Positions</span>
            </div>
            <div className="text-2xl font-bold">1,248</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Shield className="text-purple-400 mr-2" size={20} />
              <span className="text-gray-400">Protection Success</span>
            </div>
            <div className="text-2xl font-bold">99.7%</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <BarChart3 className="text-yellow-400 mr-2" size={20} />
              <span className="text-gray-400">Average Premium</span>
            </div>
            <div className="text-2xl font-bold">3.5%</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Vaults Grid */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <TrendingDown className="mr-2" size={24} />
              Available Protection Vaults
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vaults.map((vault) => (
                <div
                  key={vault.id}
                  className={`bg-gray-800/30 rounded-2xl p-6 border ${vault.colorClass}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{vault.name}</h3>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Shield className="mr-1" size={14} />
                        <span>{Math.abs(vault.protectionLevel)}% Downside Protection</span>
                        <span className="mx-2">•</span>
                        <Clock className="mr-1" size={14} />
                        <span>{vault.durationDays} days</span>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      vault.protectionLevel === -10 ? 'bg-green-500/20 text-green-400' :
                      vault.protectionLevel === -20 ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {vault.protectionLevel}%
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-900/50 rounded-xl p-3">
                      <div className="text-gray-400 text-sm mb-1">Premium Rate</div>
                      <div className="text-lg font-semibold">{vault.premiumRate}%</div>
                      <div className="text-xs text-gray-500">of deposit</div>
                    </div>
                    <div className="bg-gray-900/50 rounded-xl p-3">
                      <div className="text-gray-400 text-sm mb-1">Max Loss</div>
                      <div className="text-lg font-semibold text-red-400">{vault.maxLoss}%</div>
                      <div className="text-xs text-gray-500">capped downside</div>
                    </div>
                    <div className="bg-gray-900/50 rounded-xl p-3">
                      <div className="text-gray-400 text-sm mb-1">TVL</div>
                      <div className="text-lg font-semibold">${vault.tvl}M</div>
                      <div className="text-xs text-gray-500">total locked</div>
                    </div>
                    <div className="bg-gray-900/50 rounded-xl p-3">
                      <div className="text-gray-400 text-sm mb-1">APY</div>
                      <div className={`text-lg font-semibold ${vault.apy < 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {vault.apy}%
                      </div>
                      <div className="text-xs text-gray-500">annual cost</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center text-sm text-gray-400">
                      <Users className="mr-1" size={14} />
                      <span>{vault.activePositions.toLocaleString()} positions</span>
                    </div>
                    <div className="text-sm text-gray-400">
                      <BarChart3 className="inline mr-1" size={14} />
                      {vault.historicalSuccessRate}% success
                    </div>
                  </div>

                  <Link
                    to={`/vault/${vault.id}`}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl font-semibold transition-all text-center block"
                  >
                    Deposit
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* User Positions & Info Sidebar */}
          <div>
            {/* User Positions */}
            <div className="bg-gray-800/30 rounded-2xl p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Lock className="mr-2" size={20} />
                Your Active Positions
              </h2>

              {userPositions.length > 0 ? (
                <div className="space-y-4">
                  {userPositions.map((position, index) => (
                    <div key={index} className="bg-gray-900/50 rounded-xl p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium">
                            {vaults.find(v => v.id === position.vaultId)?.name}
                          </div>
                          <div className="text-sm text-gray-400">{position.amount} ETH</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">${position.protectedValue.toLocaleString()}</div>
                          <div className="text-sm text-gray-400">protected</div>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-400">
                        <span>Expires: {position.expiry}</span>
                        <Link
                          to={`/position/${position.vaultId}`}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Lock className="mx-auto mb-4 text-gray-500" size={32} />
                  <p className="text-gray-400 mb-4">No active positions</p>
                  <Link
                    to="/create"
                    className="inline-block px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  >
                    Create First Position
                  </Link>
                </div>
              )}
            </div>

            {/* Risk Info */}
            <div className="bg-gray-800/30 rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <AlertTriangle className="mr-2 text-yellow-400" size={20} />
                Risk Overview
              </h2>

              <div className="space-y-4">
                <div className="bg-gray-900/50 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Market Downside Risk</span>
                    <span className="font-semibold">High</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-red-500 rounded-full h-2" style={{ width: '75%' }}></div>
                  </div>
                </div>

                <div className="bg-gray-900/50 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Protection Demand</span>
                    <span className="font-semibold">Very High</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 rounded-full h-2" style={{ width: '90%' }}></div>
                  </div>
                </div>

                <div className="bg-gray-900/50 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Premium Rates</span>
                    <span className="font-semibold">3.5% avg</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    30-day protection costs 5.8% for -30% coverage
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <h3 className="font-medium mb-3">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">7.2%</div>
                    <div className="text-sm text-gray-400">ETH 30d vol</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">24h</div>
                    <div className="text-sm text-gray-400">Avg position</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">$2,140</div>
                    <div className="text-sm text-gray-400">ETH spot</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">-15%</div>
                    <div className="text-sm text-gray-400">30d performance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
