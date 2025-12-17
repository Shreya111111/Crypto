import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Search, HelpCircle, Info, Clock, Coins, Shield, Zap, Globe, Heart } from 'lucide-react';

export default function BinanceBuySell() {
  const [activeTab, setActiveTab] = useState('buy');
  const [spendAmount, setSpendAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('0');
  const [recurringAmount, setRecurringAmount] = useState('');
  
  const cryptoPrice = 0.285;

  const hotCryptos = [
    { name: 'BNB', price: '$1,155.84', change: -1.77, positive: false },
    { name: 'BTC', price: '$112,812.34', change: 0.57, positive: true },
    { name: 'ETH', price: '$4,120.70', change: 3.05, positive: true },
    { name: 'SOL', price: '$204.98', change: 4.99, positive: true },
    { name: 'XRP', price: '$0.2098', change: 45.99, positive: true }
  ];

  const topCryptos = [
    { name: 'BTC', price: '₹ 1384063.56', roi: '176.00%' },
    { name: 'ETH', price: '₹ 42649.5', roi: '82.00%' },
    { name: 'BNB', price: '₹ 2133.46', roi: '232.00%' },
    { name: 'ADA', price: '₹ 67.00', roi: '67.00%' },
    { name: 'XRP', price: '₹ 41.99', roi: '244.00%' }
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Steady Portfolio Growth',
      description: 'Consistent investments at periodic intervals gradually grows your crypto wealth over time and reap the gains of invested projects growth.'
    },
    {
      icon: <Coins className="w-8 h-8" />,
      title: 'Disciplined Saving',
      description: 'Automate your crypto purchases and ensure you invest with discipline regardless of market conditions.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Risk Reduction',
      description: 'Manages impact from the volatile crypto market by spreading out your investments and smoothing out price fluctuations.'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Convenience & Flexibility',
      description: 'Choose between weekly, bi-weekly or even monthly purchases and opportunities you want to buy beforehand.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Easy Access to Binance Ecosystem',
      description: 'Get your daily bit of the massive Binance products such as Binance staking, spot trading, or even buy your first NFT.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Emotional Detachment',
      description: 'Remove the stress of timing the market and making impulsive decisions based on short-term conditions.'
    }
  ];

  const handleSpendChange = (e) => {
    const value = e.target.value;
    setSpendAmount(value);
    if (value && !isNaN(value)) {
      setReceiveAmount((parseFloat(value) / cryptoPrice).toFixed(6));
    } else {
      setReceiveAmount('0');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-400 rounded-sm flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-900 transform rotate-45"></div>
                </div>
                <span className="text-xl font-bold">BINANCE</span>
              </div>
            
            </div>
            <div className="flex items-center space-x-3">
              <Search className="w-5 h-5 text-gray-400" />
              <button className="px-4 py-2 text-sm bg-yellow-400 text-gray-900 font-semibold rounded hover:bg-yellow-500">
                Deposit
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:text-white">
            
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:text-white">
                
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sub Navigation */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-6 text-sm">
            
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Recurring Buy Section */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Recurring Buy BTC with INR</h1>
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 border border-gray-700">
            <span>My Plans</span>
            <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left Side - Create Recurring Plan */}
          <div>
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Create Recurring Plan</h2>
                <button className="flex items-center space-x-2 text-sm text-yellow-400">
                  <Coins className="w-4 h-4" />
                  <span>Auto-Invest with stablecoin</span>
                  <span>›</span>
                </button>
              </div>

              {/* Select Assets */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-3">Select Assets</label>
                <div className="flex items-center space-x-4">
                  <button className="flex-1 flex items-center justify-between bg-gray-900 px-4 py-4 rounded-xl border border-gray-700 hover:border-gray-600">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full"></div>
                      <span className="font-semibold">INR</span>
                    </div>
                    <span className="text-gray-400">›</span>
                  </button>
                  <span className="text-gray-500">To</span>
                  <button className="flex-1 flex items-center justify-between bg-gray-900 px-4 py-4 rounded-xl border border-gray-700 hover:border-gray-600">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                      <span className="font-semibold">BTC</span>
                    </div>
                    <span className="text-gray-400">›</span>
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-3">Amount</label>
                <div className="relative">
                  <input
                    type="text"
                    value={recurringAmount}
                    onChange={(e) => setRecurringAmount(e.target.value)}
                    placeholder="1,500 - 100,000"
                    className="w-full bg-gray-900 px-4 py-4 pr-16 rounded-xl border border-gray-700 focus:border-yellow-400 focus:outline-none text-lg"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">INR</span>
                </div>
              </div>

              {/* Repeat */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-3">Repeat</label>
                <select className="w-full bg-gray-900 px-4 py-4 rounded-xl border border-gray-700 focus:border-yellow-400 focus:outline-none text-white">
                  <option>Weekly, Thursday, 14:00 (UTC+5)</option>
                  <option>Daily</option>
                  <option>Bi-weekly</option>
                  <option>Monthly</option>
                </select>
              </div>

              {/* You receive */}
              <div className="bg-gray-900 rounded-xl p-4 mb-6 border border-gray-700">
                <p className="text-sm text-gray-400">
                  You receive <span className="text-yellow-400 font-semibold">0 BTC</span>
                </p>
              </div>

              {/* Continue Button */}
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-xl text-lg transition-colors">
                Continue
              </button>
            </div>
          </div>

          {/* Right Side - Top Cryptos */}
          <div>
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-semibold">Top Cryptos</h3>
                  <Info className="w-4 h-4 text-gray-400" />
                </div>
                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-gray-400">Selling time:</span>
                  <button className="px-2 py-1 bg-yellow-400 text-gray-900 rounded font-semibold">3Y</button>
                  <button className="px-2 py-1 text-gray-400 hover:text-white">1Y</button>
                  <button className="px-2 py-1 text-gray-400 hover:text-white">6M</button>
                  <button className="px-2 py-1 text-gray-400 hover:text-white">3M</button>
                </div>
              </div>

              <div className="space-y-3">
                {topCryptos.map((crypto, index) => (
                  <div key={index} className="flex items-center justify-between py-3 hover:bg-gray-750 rounded-lg px-2 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"></div>
                      <div>
                        <div className="font-semibold">{crypto.name}</div>
                        <div className="text-xs text-gray-500">HistoricalROI</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{crypto.price}</div>
                      <div className="text-sm text-green-500 font-medium">{crypto.roi}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* What is DCA Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">What is DCA?</h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
            DCA is an investment strategy where an investor invests fixed amounts at regular intervals to reduce the influence of volatility over their investment.
          </p>
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2">How do I calculate the DCA amount for my crypto investments?</h3>
            <p className="text-gray-400">
              DCA amount = Total cost / Total no. of shares
            </p>
          </div>
        </div>

        {/* Benefits of DCA Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Benefits of DCA via Recurring Buy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
                <div className="text-yellow-400 mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Help Button */}
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 shadow-lg">
          <HelpCircle className="w-7 h-7 text-gray-900" />
        </button>
      </div>
    </div>
  );
}