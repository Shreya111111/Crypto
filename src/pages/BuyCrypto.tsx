import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search, Bell, User, Download, MessageSquare,
  Wallet, Moon, ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

// 🧩 Import your tab components
import BuySell from "@/pages/BuySell";
import LimitBuy from "@/pages/LimitBuy";
import RecurringBuy from "@/pages/RecurringBuy";
import Deposit from "@/pages/Deposit";  // notice the spelling in your tree
import Withdraw from "@/pages/Withdraw";
import KYC from "@/pages/KYC";


const BuyCrypto = () => {
  const [activeTab, setActiveTab] = useState("buy-sell");
  const location = useLocation();

  const mainTabs = [
    { label: "Buy & Sell", id: "buy-sell" },
    { label: "Limit Buy", id: "limit-buy" },
    { label: "Recurring Buy", id: "recurring-buy" },
    { label: "Deposit", id: "deposit" },
    { label: "Withdraw", id: "withdraw" },
    { label: "KYC", id: "kyc" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* ======= 🔝 Binance Header ======= */}
      <header className="bg-[#0b0e11] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo and Main Nav */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xl">B</span>
                </div>
                <span className="font-bold text-xl text-white">BINANCE</span>
              </div>

              <nav className="hidden lg:flex items-center gap-6 text-sm">
                <Link to="/buy-crypto" className="text-yellow-500 font-medium hover:text-yellow-400 transition">
                  Buy Crypto
                </Link>
                <Link to="/markets" className="text-gray-300 hover:text-yellow-500 transition">
                  Markets
                </Link>
                <button className="flex items-center gap-1 text-gray-300 hover:text-yellow-500 transition">
                  Trade <ChevronDown className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-1 text-gray-300 hover:text-yellow-500 transition">
                  Futures <ChevronDown className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-1 text-gray-300 hover:text-yellow-500 transition">
                  Earn <ChevronDown className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-1 text-gray-300 hover:text-yellow-500 transition">
                  Square <ChevronDown className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-1 text-gray-300 hover:text-yellow-500 transition">
                  More <ChevronDown className="w-4 h-4" />
                </button>
              </nav>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Search className="w-5 h-5 text-gray-300" />
              </button>
              <button className="px-4 py-2 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition text-sm">
                Deposit
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <User className="w-5 h-5 text-gray-300" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Download className="w-5 h-5 text-gray-300" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <MessageSquare className="w-5 h-5 text-gray-300" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Wallet className="w-5 h-5 text-gray-300" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Bell className="w-5 h-5 text-gray-300" />
              </button>
              <button className="p-2 hover:bg-gray-800 rounded-lg transition">
                <Moon className="w-5 h-5 text-gray-300" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ======= 🔽 Sub Tabs (Buy & Sell / Limit / Recurring / Deposit / Withdraw) ======= */}
      <div className="w-full bg-[#1e2329] border-b border-gray-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-4 overflow-x-auto gap-4">
            <div className="flex items-center gap-6 text-base">
  {mainTabs.map((tab) => (
    <button
      key={tab.id}
      onClick={() => setActiveTab(tab.id)}
      className={`
        font-semibold px-3 py-2 border-b-2
        ${
          activeTab === tab.id
            ? "border-yellow-400 text-yellow-400"
            : "border-transparent text-white hover:text-yellow-400"
        }
        transition
      `}
    >
      {tab.label}
    </button>
  ))}
</div>


            <div className="flex items-center gap-3">
              
            </div>
          </div>
        </div>
      </div>

      {/* ======= ⚡ Tab Content ======= */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "buy-sell" && <BuySell />}
        {activeTab === "limit-buy" && <LimitBuy />}
        {activeTab === "recurring-buy" && <RecurringBuy />}
        {activeTab === "deposit" && <Deposit />}
        {activeTab === "withdraw" && <Withdraw />}
        {activeTab === "kyc" && <KYC />}
      </main>

      {/* ======= 🔻 Footer ======= */}
      <Footer />

      {/* Floating Support Button */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg hover:bg-yellow-400 transition transform hover:scale-110 z-50">
        <MessageSquare className="w-6 h-6 text-black" />
      </button>
    </div>
  );
};

export default BuyCrypto;
