import { useState } from 'react';
import { Wallet, Coins, AlertTriangle, Shield, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';


export default function CreatePositionPage() {
  // State for user inputs
  const [depositAmount, setDepositAmount] = useState<string>('1');
  const [selectedPeriod, setSelectedPeriod] = useState<number>(30);
  const [selectedProtection, setSelectedProtection] = useState<number>(-20);

  // Constants
  const ethSpotPrice = 2000; // USD
  const protectionCostPercentage = 0.03; // 3% of deposit as protection cost

  // Calculate derived values
  const depositEth = parseFloat(depositAmount) || 0;
  const depositValueUSD = depositEth * ethSpotPrice;
  const maxLossUSD = depositValueUSD * (Math.abs(selectedProtection) / 100);
  const protectionCostUSD = depositValueUSD * protectionCostPercentage;
  const protectedValueUSD = depositValueUSD - protectionCostUSD;

  // Period options
  const periodOptions = [
    { value: 7, label: '7 days' },
    { value: 14, label: '14 days' },
    { value: 30, label: '30 days' },
  ];

  // Protection level options
  const protectionOptions = [
    { value: -10, label: '-10%' },
    { value: -20, label: '-20%' },
    { value: -30, label: '-30%' },
  ];

  // Handle deposit amount change
  const handleDepositChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow decimals and empty string
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setDepositAmount(value);
    }
  };

  // Handle form submission
  const handleActivateProtection = () => {
    alert(`Protection activated!\n\nDeposit: ${depositEth} ETH\nPeriod: ${selectedPeriod} days\nProtection Level: ${selectedProtection}%\nMax Loss: $${maxLossUSD.toFixed(2)}\nProtection Cost: $${protectionCostUSD.toFixed(2)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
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

        {/* Header */}
        <header className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 flex items-center justify-center gap-2">
            <Shield className="text-blue-400" size={28} />
            Create Protection
          </h1>
          <p className="text-gray-400 text-center max-w-2xl mx-auto">
            Configure downside protection for your ETH
          </p>
          <p className="text-sm text-gray-500 text-center mt-4">
            "What's the maximum I can lose?" — we answer that.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column: Inputs */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-6">Configure Protection</h2>

            {/* Deposit Amount */}
            <div className="mb-8">
              <label className="block text-gray-300 mb-3 font-medium">
                Deposit Amount (ETH)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={depositAmount}
                  onChange={handleDepositChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-xl py-4 px-4 text-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter ETH amount"
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  ETH
                </div>
              </div>
              <p className="text-sm text-gray-400 mt-2">
                ≈ ${depositValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
              </p>
            </div>

            {/* Protection Period */}
            <div className="mb-8">
              <label className="block text-gray-300 mb-3 font-medium">
                Protection Period
              </label>
              <div className="grid grid-cols-3 gap-3">
                {periodOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedPeriod(option.value)}
                    className={`py-3 px-4 rounded-lg text-center transition-all ${
                      selectedPeriod === option.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Protection Level */}
            <div className="mb-8">
              <label className="block text-gray-300 mb-3 font-medium">
                Protection Level
              </label>
              <div className="grid grid-cols-3 gap-3">
                {protectionOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedProtection(option.value)}
                    className={`py-3 px-4 rounded-lg text-center transition-all ${
                      selectedProtection === option.value
                        ? option.value === -10
                          ? 'bg-green-700 text-white'
                          : option.value === -20
                          ? 'bg-yellow-700 text-white'
                          : 'bg-red-700 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Maximum downside protection level
              </p>
            </div>

            {/* Connect Wallet Button (UI only) */}
            <div className="mb-8">
              <button className="w-full py-3 px-4 bg-gray-700 hover:bg-gray-600 rounded-xl text-gray-300 transition-colors border border-gray-600 flex items-center justify-center gap-2">
                <Wallet size={20} />
                Connect Wallet
              </button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Wallet connection is UI only — no actual integration
              </p>
            </div>
          </div>

          {/* Right Column: Summary */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-6">Protection Summary</h2>

            {/* Summary Cards */}
            <div className="space-y-6 mb-8">
              <div className="bg-gray-900 rounded-xl p-5">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <Coins size={20} className="text-blue-400" />
                    <span className="text-gray-400">You deposit</span>
                  </div>
                  <span className="text-lg font-semibold">{depositEth} ETH</span>
                </div>
                <div className="text-sm text-gray-500">
                  ${depositValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                </div>
              </div>

              <div className="bg-gray-900 rounded-xl p-5 border border-red-500/30">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={20} className="text-red-400" />
                    <span className="text-gray-400">Max loss</span>
                  </div>
                  <span className="text-xl font-bold text-red-400">
                    -${maxLossUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  {Math.abs(selectedProtection)}% of your deposit value
                </div>
              </div>

              <div className="bg-gray-900 rounded-xl p-5 border border-blue-500/30">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <Shield size={20} className="text-blue-400" />
                    <span className="text-gray-400">Protection cost</span>
                  </div>
                  <span className="text-xl font-bold text-blue-400">
                    ${protectionCostUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  {(protectionCostPercentage * 100).toFixed(1)}% of deposit
                </div>
              </div>

              <div className="bg-gray-900 rounded-xl p-5 border border-green-500/30">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <Lock size={20} className="text-green-400" />
                    <span className="text-gray-400">Minimum Value at expiry</span>
                  </div>
                  <span className="text-xl font-bold text-green-400">
                    ${protectedValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  After protection cost deduction
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gray-900/50 rounded-xl p-4 mb-8">
              <h3 className="font-medium mb-2 text-gray-300">What happens under the hood:</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>• Your ETH is deposited into the vault</li>
                <li>• Vault buys a put option at {Math.abs(selectedProtection)}% below spot</li>
                <li>• Remaining ETH stays untouched in the vault</li>
                <li>• You're protected for {selectedPeriod} days</li>
              </ul>
            </div>

            {/* Activate Protection Button */}
            <button
              onClick={handleActivateProtection}
              disabled={!depositEth}
              className={`w-full py-4 rounded-xl text-lg font-semibold transition-all ${
                depositEth
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                  : 'bg-gray-700 cursor-not-allowed'
              }`}
            >
              {depositEth ? 'Activate Protection' : 'Enter deposit amount'}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              This is a risk management product, not speculation. No Greeks, no strikes, no jargon.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p className="mb-2">
            PROTEGO Vaults — Simple downside protection for retail ETH holders
          </p>
          <p>
            "What if it dumps while I'm asleep?" — We've got you covered.
          </p>
        </footer>
      </div>
    </div>
  );
}
