import { useState } from "react";
import {
  Apple,
  CreditCard,
  Banknote,
  DollarSign,
  TrendingUp,
  Heart,
} from "lucide-react";

export default function Deposite() {
  const [currency, setCurrency] = useState("EUR Euro");

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white font-sans p-6">
      {/* Deposit Section */}
      <div className="max-w-3xl mx-auto bg-[#1e2329] p-6 rounded-2xl shadow-lg mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          Deposit EUR
        </h2>

        {/* Currency Select */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full p-3 bg-[#2b3139] rounded-lg border border-gray-600 focus:outline-none"
          >
            <option>EUR Euro</option>
            <option>USD Dollar</option>
            <option>GBP Pound</option>
          </select>
        </div>

        {/* Recommended */}
        <div className="mb-6">
          <p className="text-gray-400 mb-2">Recommended</p>
          <div className="bg-[#2b3139] p-4 rounded-lg flex justify-between items-center border border-gray-700 hover:border-yellow-400 transition">
            <div className="flex items-center gap-3">
              <Apple size={20} />
              <span>Apple Pay</span>
            </div>
            <div className="text-sm text-gray-400">2% Fee • Instant</div>
          </div>
        </div>

        {/* Others */}
        <div className="space-y-4">
          <div className="bg-[#2b3139] p-4 rounded-lg flex justify-between items-center border border-gray-700 hover:border-yellow-400 transition">
            <div className="flex items-center gap-3">
              <CreditCard size={20} />
              <span>Card (VISA/Mastercard)</span>
            </div>
            <div className="text-sm text-gray-400">2% Fee • Instant</div>
          </div>

          <div className="bg-[#2b3139] p-4 rounded-lg flex justify-between items-center border border-gray-700 hover:border-yellow-400 transition">
            <div className="flex items-center gap-3">
              <Banknote size={20} />
              <span>Bank Transfer (SEPA Instant)</span>
            </div>
            <div className="text-sm text-gray-400">
              1 EUR Fee • 0–2 Business Days
            </div>
          </div>

          <div className="bg-[#2b3139] p-4 rounded-lg flex justify-between items-center border border-gray-700 hover:border-yellow-400 transition">
            <div className="flex items-center gap-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                alt="GPay"
                className="w-5 h-5"
              />
              <span>Google Pay</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-3 mt-6 rounded-lg">
          Verify Identity
        </button>
      </div>

      {/* DCA Section */}
      <div className="max-w-5xl mx-auto bg-[#1e2329] p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          What is DCA?
        </h2>
        <p className="text-gray-300 mb-4">
          DCA (Dollar-Cost Averaging) is an investment strategy where an
          investor invests fixed amounts at regular intervals to reduce the
          influence of volatility over their investment.
        </p>

        <h3 className="text-lg font-semibold mb-2 text-yellow-400">
          How do I calculate the DCA amount for my crypto investments?
        </h3>
        <p className="text-gray-300 mb-8">
          <strong>DCA amount = Total cost / Total no. of shares</strong>
        </p>

        {/* Example */}
        <div className="bg-[#2b3139] p-4 rounded-lg mb-8 border border-gray-700">
          <div className="text-gray-200 space-y-2">
            <p>BNB @ $200 × 10 = $2,000</p>
            <p>BNB @ $400 × 10 = $4,000</p>
            <p className="mt-3 border-t border-gray-600 pt-2">
              <strong>Total Cost:</strong> $6,000
              <br />
              <strong>Total BNB Amount:</strong> 20
              <br />
              <strong>Average Cost:</strong> $6,000 ÷ 20 = $300/token
            </p>
          </div>
        </div>

        {/* Benefits */}
        <h3 className="text-xl font-semibold mb-4 text-yellow-400">
          Benefits of DCA via Recurring Buy
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: <TrendingUp />,
              title: "Steady Portfolio Growth",
              text: "Consistent investments at periodic intervals grow your crypto wealth over time.",
            },
            {
              icon: <DollarSign />,
              title: "Disciplined Saving",
              text: "Automates your crypto purchases ensuring disciplined investing regardless of market conditions.",
            },
            {
              icon: <Banknote />,
              title: "Risk Reduction",
              text: "Spreads your investments to manage volatility and smooth out price swings.",
            },
            {
              icon: <CreditCard />,
              title: "Convenience & Flexibility",
              text: "Choose between weekly, bi-weekly, or monthly recurring purchases for your preferred crypto.",
            },
            {
              icon: <Apple />,
              title: "Easy Access to Binance Ecosystem",
              text: "Get your crypto ready to use in staking, spot trading, or even buying NFTs.",
            },
            {
              icon: <Heart />,
              title: "Emotional Detachment",
              text: "Reduces stress from timing the market and avoids impulsive decisions based on emotions.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#2b3139] p-5 rounded-xl border border-gray-700 hover:border-yellow-400 transition"
            >
              <div className="flex items-center gap-3 mb-3 text-yellow-400">
                {item.icon} <span className="font-semibold">{item.title}</span>
              </div>
              <p className="text-gray-300 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
