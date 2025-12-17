import BuySell from '@/pages/BuySell';
import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Search, HelpCircle } from 'lucide-react';

export default function BinanceBuySell() {
  const [activeTab, setActiveTab] = useState('buy');
  const [spendAmount, setSpendAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('0');
  
  const cryptoPrice = 0.285;

  const hotCryptos = [
    { name: 'BNB', price: '$1,155.84', change: -1.77, positive: false },
    { name: 'BTC', price: '$112,812.34', change: 0.57, positive: true },
    { name: 'ETH', price: '$4,120.70', change: 3.05, positive: true },
    { name: 'SOL', price: '$204.98', change: 4.99, positive: true },
    { name: 'XRP', price: '$0.2098', change: 45.99, positive: true }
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
               
              </div>
             
            </div>
            <div className="flex items-center space-x-3">
              <Search className="w-5 h-5 text-gray-400" />
              <button className="px-4 py-2 text-sm bg-yellow-400 text-gray-900 font-semibold rounded hover:bg-yellow-500">
                Deposit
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side */}
          <div>
            <h1 className="text-4xl font-bold mb-8">Buy 0G with EUR</h1>
            
            {/* Hot Cryptos */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4">Hot Cryptos</h3>
              <div className="space-y-3">
                {hotCryptos.map((crypto, index) => (
                  <div key={index} className="flex items-center justify-between py-2 hover:bg-gray-750 rounded-lg px-2 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"></div>
                      <span className="font-semibold">{crypto.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{crypto.price}</div>
                    </div>
                    <div className={`text-sm font-medium ${crypto.positive ? 'text-green-500' : 'text-red-500'}`}>
                      {crypto.positive ? '+' : ''}{crypto.change}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Buy/Sell Card */}
          <div>
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              {/* Tabs */}
              <div className="flex mb-6 bg-gray-900 rounded-xl p-1">
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                    activeTab === 'buy'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                    activeTab === 'sell'
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Sell
                </button>
              </div>

              {/* Spend Section */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Spend</label>
                <div className="bg-gray-900 rounded-xl p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <input
                      type="text"
                      value={spendAmount}
                      onChange={handleSpendChange}
                      placeholder="10 - 5,000"
                      className="bg-transparent text-2xl font-semibold text-white outline-none w-full"
                    />
                    <button className="flex items-center space-x-2 bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
                      <div className="w-5 h-5 bg-blue-400 rounded-full"></div>
                      <span className="font-semibold">EUR</span>
                      <span className="text-gray-300">▼</span>
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">10 - 5,000</div>
                </div>
              </div>

              {/* Receive Section */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Receive</label>
                <div className="bg-gray-900 rounded-xl p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-2xl font-semibold text-white">
                      {receiveAmount}
                    </div>
                    <button className="flex items-center space-x-2 bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600">
                      <div className="w-5 h-5 bg-gray-500 rounded-full"></div>
                      <span className="font-semibold">0G</span>
                      <span className="text-gray-300">▼</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Verify Identity Button */}
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-xl text-lg transition-colors">
                Verify Identity
              </button>

              {/* Orders & FAQ */}
              <div className="flex items-center justify-between mt-6 text-sm">
                <button className="flex items-center space-x-2 text-gray-400 hover:text-white">
                  <span className="text-lg">📋</span>
                  <span>Orders</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-400 hover:text-white">
                
                  <span>DEPOSIT</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* How to Buy Crypto Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">How to Buy Crypto</h2>
        </div>

        {/* Help Button */}
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 shadow-lg">
          <HelpCircle className="w-7 h-7 text-gray-900" />
        </button>
      </div>
    </div>
  );
}