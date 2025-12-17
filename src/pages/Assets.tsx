

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, TrendingDown, ShoppingCart, Wallet, ExternalLink } from "lucide-react";
import { cryptoService, CryptoPrice } from "@/lib/cryptoService";
import { usePortfolio } from "@/contexts/PortfolioContext";

const Assets = () => {
  const [cryptoPrices, setCryptoPrices] = useState<CryptoPrice[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  
  const { portfolio, getPortfolioValue, getPortfolioValueInBTC } = usePortfolio();

  // Load real-time crypto data
  useEffect(() => {
    const loadCryptoPrices = async () => {
      try {
        setLoading(true);
        const data = await cryptoService.getFormattedCryptos(100); // Get more cryptos
        setCryptoPrices(data);
      } catch (error) {
        console.error("Error loading crypto data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCryptoPrices();
    
    // Update prices every 30 seconds
    const interval = setInterval(loadCryptoPrices, 30000);
    return () => clearInterval(interval);
  }, []);

  // Get current price for a crypto symbol
  const getCurrentPrice = (symbol: string): number => {
    const crypto = cryptoPrices.find(c => c.symbol === symbol);
    if (crypto) {
      return parseFloat(crypto.price.replace('$', '').replace(',', ''));
    }
    return 0;
  };

  // Get current price data for portfolio calculations
  const getCurrentPriceData = (symbol: string): CryptoPrice | null => {
    return cryptoPrices.find(c => c.symbol === symbol) || null;
  };

  // Filter portfolio assets based on search query
  const filteredPortfolio = portfolio.filter(asset => 
    asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate total portfolio value
  const totalPortfolioValue = getPortfolioValue(cryptoPrices);
  const totalPortfolioValueInBTC = getPortfolioValueInBTC(cryptoPrices);


  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto"></div>
            <p className="mt-4 text-gray-400">Loading your portfolio...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Assets</h1>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Deposit
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Withdraw
            </Button>
            <Button 
              onClick={() => window.location.href = '/markets'}
              className="bg-yellow-500 text-black hover:bg-yellow-400 font-semibold flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Buy Crypto
            </Button>
          </div>
        </div>

        <Card className="p-6 bg-gray-900 border-gray-700 shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Portfolio Value</p>
                <p className="text-3xl font-bold mt-1">{totalPortfolioValueInBTC.toFixed(8)} BTC</p>
                <p className="text-gray-400 mt-1">≈ ${totalPortfolioValue.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Assets Owned</p>
                <p className="text-2xl font-bold text-yellow-400 mt-1">{portfolio.length}</p>
                <p className="text-gray-400 mt-1">Cryptocurrencies</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gray-900 border-gray-700 shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Your Portfolio</h2>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search your assets"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-600 text-white"
                />
              </div>
            </div>

            {portfolio.length === 0 ? (
              <div className="text-center py-16">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-300 mb-2">Your portfolio is empty</h3>
                  <p className="text-gray-400 mb-6">Start building your crypto portfolio by buying cryptocurrencies</p>
                  <Button 
                    onClick={() => window.location.href = '/markets'}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Buy Crypto Now
                  </Button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Asset</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Quantity</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Current Price</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Market Value</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">24h Change</th>
                      {/* Actions column removed for customer view */}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPortfolio.map((asset) => {
                      const currentPrice = getCurrentPrice(asset.symbol);
                      const currentPriceData = getCurrentPriceData(asset.symbol);
                      const marketValue = asset.quantity * currentPrice;
                      
                      return (
                        <tr key={asset.symbol} className="border-b border-gray-700 hover:bg-gray-800/50">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                                <span className="text-xs font-bold text-black">{asset.symbol.slice(0, 1)}</span>
                              </div>
                              <div>
                                <p className="font-medium">{asset.symbol}</p>
                                <p className="text-sm text-gray-400">{asset.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="text-right py-4 px-4 font-mono font-semibold">
                            {asset.quantity.toFixed(8)}
                          </td>
                          <td className="text-right py-4 px-4 font-mono">
                            ${currentPrice.toFixed(6)}
                          </td>
                          <td className="text-right py-4 px-4 font-bold">
                            ${marketValue.toFixed(2)}
                          </td>
                          <td className="text-right py-4 px-4">
                            {currentPriceData ? (
                              <span className={currentPriceData.positive ? 'text-green-500' : 'text-red-500'}>
                                {currentPriceData.positive ? <TrendingUp className="w-4 h-4 inline mr-1" /> : <TrendingDown className="w-4 h-4 inline mr-1" />}
                                {currentPriceData.change}
                              </span>
                            ) : (
                              <span className="text-gray-500">N/A</span>
                            )}
                          </td>
                          {/* Actions column removed */}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {portfolio.length > 0 && filteredPortfolio.length === 0 && searchQuery && (
              <div className="text-center py-8 text-gray-400">
                No assets found for "{searchQuery}"
              </div>
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Assets;
