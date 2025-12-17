import React, { useState } from 'react';
import { TrendingDown, TrendingUp, Info, ChevronDown } from 'lucide-react';

export default function CryptoTradingPlatform() {
  const [spendAmount, setSpendAmount] = useState('1,500 - 100,000');
  const [receiveAmount, setReceiveAmount] = useState('0');
  const [selectedTimeframe, setSelectedTimeframe] = useState('1Y');

  const conversionData = {
    btcToInr: [
      { btc: '0.5 BTC', inr: '4.33M INR' },
      { btc: '1 BTC', inr: '8.78M INR' },
      { btc: '5 BTC', inr: '43.91M INR' },
      { btc: '10 BTC', inr: '87.83M INR' },
      { btc: '50 BTC', inr: '439.08M INR' }
    ],
    inrToBtc: [
      { inr: '0.5 INR', btc: '0.0000001 BTC' },
      { inr: '1 INR', btc: '0~7 BTC' },
      { inr: '5 INR', btc: '0~7 BTC' },
      { inr: '10 INR', btc: '0.000001 BTC' },
      { inr: '50 INR', btc: '0.000007 BTC' }
    ]
  };

  return (
    <div className="min-h-screen bg-[#3a4a5c] text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-end gap-4 mb-8 text-sm">
          <button className="flex items-center gap-2 hover:text-[#f7d94c] transition">
            <span>📋</span> Orders
          </button>
          <button className="flex items-center gap-2 hover:text-[#f7d94c] transition">
            <span>❓</span> FAQ
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Section - Limit Buy */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h1 className="text-5xl font-bold mb-4">Limit Buy</h1>
              <div className="flex gap-3 mb-8">
                <span className="text-sm">Supported</span>
                <div className="flex gap-2">
                  <div className="w-8 h-6 bg-[#1e90ff] rounded"></div>
                  <div className="w-8 h-6 bg-gradient-to-r from-[#f7931a] to-[#f59e0b] rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Buy the dip Card */}
            <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-2xl p-6 border border-[#5a6a7d]">
              <h3 className="text-xl font-semibold mb-2">Buy the dip</h3>
              <p className="text-slate-300 text-sm mb-6">
                Place a limit buy order to purchase crypto at your preferred target price.
              </p>
              
              <div className="bg-[#5a6a7d]/50 rounded-xl p-8 relative">
                <div className="flex items-center justify-center gap-4">
                  <div className="bg-[#6a7a8d] rounded-lg p-4 w-32 h-24 flex items-center justify-center relative">
                    <div className="absolute -top-2 -left-2 bg-[#8a9aad] rounded-full w-8 h-8 flex items-center justify-center text-2xl text-[#3a4a5c] font-bold">
                      +
                    </div>
                    <svg className="w-20 h-16" viewBox="0 0 80 60" fill="none">
                      <path d="M5 40 L20 35 L35 45 L50 30 L65 20 L75 25" stroke="#8a9aad" strokeWidth="3" fill="none"/>
                      <rect x="5" y="48" width="8" height="7" fill="#9aaabf"/>
                      <rect x="18" y="45" width="8" height="10" fill="#9aaabf"/>
                      <rect x="31" y="50" width="8" height="5" fill="#9aaabf"/>
                    </svg>
                  </div>
                  
                  <div className="flex flex-col items-center gap-2">
                    <div className="bg-[#f7d94c] rounded-full w-8 h-8 flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-[#3a4a5c]" />
                    </div>
                    <div className="w-16 h-16 bg-[#6a7a8d] rounded flex items-center justify-center">
                      <div className="w-12 h-12 bg-[#7a8a9d] rounded"></div>
                    </div>
                  </div>

                  <div className="bg-[#8a9aad] rounded-lg p-3">
                    <svg className="w-8 h-8 text-[#3a4a5c]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                      <circle cx="12" cy="12" r="3" fill="currentColor"/>
                      <line x1="12" y1="2" x2="12" y2="6" strokeWidth="2"/>
                      <line x1="12" y1="18" x2="12" y2="22" strokeWidth="2"/>
                      <line x1="2" y1="12" x2="6" y2="12" strokeWidth="2"/>
                      <line x1="18" y1="12" x2="22" y2="12" strokeWidth="2"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Buy with Target Price */}
          <div className="lg:col-span-1">
            <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-2xl p-6 border border-[#5a6a7d]">
              <h2 className="text-xl font-semibold mb-6">Buy with Target Price</h2>
              
              {/* Spend Input */}
              <div className="mb-6">
                <label className="text-sm text-slate-300 mb-2 block">Spend</label>
                <div className="bg-[#3d4d5f]/80 rounded-lg p-4 flex justify-between items-center">
                  <span className="text-lg">{spendAmount}</span>
                  <div className="flex items-center gap-2 bg-[#f7a600] rounded-lg px-3 py-1">
                    <div className="w-5 h-5 bg-[#f7a600] rounded-full border-2 border-white"></div>
                    <span className="text-slate-900 font-semibold">INR</span>
                    <ChevronDown className="w-4 h-4 text-slate-900" />
                  </div>
                </div>
              </div>

              {/* Receive Input */}
              <div className="mb-6">
                <label className="text-sm text-slate-300 mb-2 block">Receive</label>
                <div className="bg-[#3d4d5f]/80 rounded-lg p-4 flex justify-between items-center">
                  <span className="text-lg">{receiveAmount}</span>
                  <div className="flex items-center gap-2 bg-[#f7931a] rounded-lg px-3 py-1">
                    <div className="w-5 h-5 bg-[#f7931a] rounded-full border-2 border-white"></div>
                    <span className="text-white font-semibold">BTC</span>
                    <ChevronDown className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Target Price */}
              <div className="bg-[#5a6a7d]/60 rounded-lg p-4 mb-6 flex justify-between items-center">
                <div>
                  <span className="text-sm text-slate-300">Target Price: </span>
                  <span className="font-semibold">9,365,657.30 INR</span>
                </div>
                <span className="text-[#ff6b6b] text-sm">-4.2%</span>
              </div>

              {/* Verify Identity Button */}
              <button className="w-full bg-[#f7d94c] hover:bg-[#f7c600] text-slate-900 font-bold py-4 rounded-lg transition">
                Verify Identity
              </button>
            </div>
          </div>
        </div>

        {/* How to Buy Crypto */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8">How to Buy Crypto</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
              <div className="bg-[#5a6a7d] rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                  <rect x="5" y="15" width="30" height="20" rx="2" stroke="#f7d94c" strokeWidth="2"/>
                  <rect x="5" y="20" width="30" height="4" fill="#f7d94c"/>
                  <line x1="10" y1="28" x2="20" y2="28" stroke="#9aaabf" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">1. Enter Amount & Select Payment</h3>
              <p className="text-slate-300 text-sm">
                Enter the amount, select the available payment method, and choose the payment account or bind the payment card.
              </p>
            </div>

            <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
              <div className="bg-[#5a6a7d] rounded-lg w-16 h-16 flex items-center justify-center mb-4">
                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                  <rect x="6" y="8" width="28" height="24" rx="2" stroke="#f7d94c" strokeWidth="2"/>
                  <path d="M12 20 L18 26 L28 14" stroke="#f7d94c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Confirm Order</h3>
              <p className="text-slate-300 text-sm">
                Confirmation of transaction detail information, including trading pair quotes, fees, and other explanatory tips.
              </p>
            </div>

            <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
              <div className="bg-[#5a6a7d] rounded-lg w-16 h-16 flex items-center justify-center mb-4 relative">
                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="22" r="12" stroke="#f7d94c" strokeWidth="2"/>
                  <path d="M20 16 L20 22 L24 26" stroke="#f7d94c" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <div className="absolute -top-1 -right-1 bg-[#f7d94c] rounded-full w-6 h-6"></div>
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Receive Crypto</h3>
              <p className="text-slate-300 text-sm">
                After successful payment, the purchased crypto will be deposited into your Spot or Funding Wallet.
              </p>
            </div>
          </div>
        </div>

        {/* Bitcoin Markets */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-8">Bitcoin Markets</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart Section */}
            <div className="lg:col-span-2 bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex gap-1">
                        <div className="w-6 h-6 bg-[#f7931a] rounded-full"></div>
                        <div className="w-6 h-6 bg-[#f7d94c] rounded-full -ml-2"></div>
                      </div>
                      <span className="font-semibold">BTC/INR</span>
                    </div>
                    <div className="text-3xl font-bold">₹9.26M</div>
                    <div className="text-[#ff6b6b] flex items-center gap-2">
                      <TrendingDown className="w-5 h-5" />
                      <span>-5.12%</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {['1D', '7D', '1M', '3M', '1Y'].map((tf) => (
                      <button
                        key={tf}
                        onClick={() => setSelectedTimeframe(tf)}
                        className={`px-3 py-1 rounded text-sm ${
                          selectedTimeframe === tf
                            ? 'bg-[#5a6a7d] text-white'
                            : 'bg-[#5a6a7d]/30 hover:bg-[#5a6a7d]/50'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chart SVG */}
                <div className="relative h-64 bg-[#3a4a5c]/70 rounded-lg p-4">
                  <svg className="w-full h-full" viewBox="0 0 600 200">
                    {/* Grid lines */}
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <line
                        key={i}
                        x1="0"
                        y1={i * 40}
                        x2="600"
                        y2={i * 40}
                        stroke="#5a6a7d"
                        strokeWidth="1"
                      />
                    ))}
                    
                    {/* Chart line - downward trend */}
                    <polyline
                      points="0,40 50,42 100,38 150,45 200,40 250,50 300,70 350,85 400,100 450,120 500,140 550,165 600,180"
                      fill="none"
                      stroke="#f7d94c"
                      strokeWidth="3"
                    />
                    
                    {/* Chart fill */}
                    <polygon
                      points="0,40 50,42 100,38 150,45 200,40 250,50 300,70 350,85 400,100 450,120 500,140 550,165 600,180 600,200 0,200"
                      fill="url(#gradient)"
                      opacity="0.3"
                    />
                    
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f7d94c" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#f7d94c" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Tooltip */}
                  <div className="absolute top-12 left-1/3 bg-[#4a5a6d] rounded px-3 py-2 text-xs border border-[#5a6a7d]">
                    <div className="text-slate-300">2025-10-15</div>
                    <div className="font-bold">11:30:00 PM</div>
                    <div className="font-bold">₹9,882,869.1</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Info */}
            <div className="lg:col-span-1 bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
              <h3 className="text-xl font-semibold mb-4">Markets</h3>
              
              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-300 mb-1">
                  <span>Position</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="text-2xl font-bold">#1</div>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-300 mb-1">
                  <span>Market Cap</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="text-xl font-bold">₹184,508.94B</div>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-300 mb-1">
                  <span>Volume</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="text-xl font-bold">₹9,137.19B</div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-300 mb-1">
                  <span>Circulation Supply</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="text-xl font-bold">19.94M</div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Bitcoin is experiencing a decline in value this week. Currently, Bitcoin is priced at ₹9.26M per BTC, with a circulating supply of 19.94M BTC, resulting in a total market capitalization of ₹184,508.94B. Over the past 24 hours, the trading volume for Bitcoin has increased by ₹471,840,735, representing a 51.63% rise. Moreover, BTC worth ₹9,137,198 has been traded in the last day.
              </p>

              <div className="bg-[#3a4a5c]/70 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Conversion Tables</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">7 days exchange rate</span>
                    <span className="text-[#ff6b6b]">-13.45%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">24-hour exchange rate</span>
                    <span className="text-[#ff6b6b]">-5.12%</span>
                  </div>
                  <div className="flex justify-between mt-3 pt-2 border-t border-[#5a6a7d]">
                    <span className="text-slate-300">1 month exchange rate</span>
                    <span className="text-slate-300">--</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">3 month exchange rate</span>
                    <span className="text-slate-300">--</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conversion Tables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* BTC to INR */}
          <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
            <h3 className="text-2xl font-bold mb-6">BTC to INR</h3>
            <div className="space-y-3">
              {conversionData.btcToInr.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-[#5a6a7d] last:border-0">
                  <span className="text-slate-300">{item.btc}</span>
                  <span className="font-semibold">{item.inr}</span>
                </div>
              ))}
            </div>
          </div>

          {/* INR to BTC */}
          <div className="bg-[#4a5a6d]/60 backdrop-blur-sm rounded-xl p-6 border border-[#5a6a7d]">
            <h3 className="text-2xl font-bold mb-6">INR to BTC</h3>
            <div className="space-y-3">
              {conversionData.inrToBtc.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-[#5a6a7d] last:border-0">
                  <span className="text-slate-300">{item.inr}</span>
                  <span className="font-semibold">{item.btc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}