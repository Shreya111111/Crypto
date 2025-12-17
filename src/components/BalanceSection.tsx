
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Eye, EyeOff, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { cryptoService } from '@/lib/cryptoService';


export const BalanceSection = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [cryptoPrices, setCryptoPrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { portfolio, getPortfolioValue, getPortfolioValueInBTC } = usePortfolio();

  // Load real-time crypto prices
  useEffect(() => {
    const loadPrices = async () => {
      try {
        const data = await cryptoService.getFormattedCryptos(100);
        setCryptoPrices(data);
      } catch (error) {
        console.error('Error loading prices:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPrices();
    
    // Update prices every 30 seconds
    const interval = setInterval(loadPrices, 30000);
    return () => clearInterval(interval);
  }, []);

  // Get portfolio data with current prices
  const portfolioWithPrices = portfolio.map(asset => {
    const currentPrice = cryptoPrices.find(p => p.symbol === asset.symbol);
    const currentValue = asset.quantity * (currentPrice ? parseFloat(currentPrice.price.replace('$', '').replace(',', '')) : 0);
    
    return {
      symbol: asset.symbol,
      name: asset.name,
      amount: asset.quantity.toFixed(8),
      value: `$${currentValue.toFixed(2)}`,
      change: currentPrice ? currentPrice.change : 'N/A',
      changeType: currentPrice ? (currentPrice.positive ? 'positive' : 'negative') : 'neutral',
      allocation: 0, // Will calculate below
      marketValue: currentValue
    };
  });

  // Calculate total portfolio value and allocations
  const totalPortfolioValue = getPortfolioValue(cryptoPrices);
  const totalPortfolioValueInBTC = getPortfolioValueInBTC(cryptoPrices);
  
  // Update allocations
  const assetsWithAllocation = portfolioWithPrices.map(asset => ({
    ...asset,
    allocation: totalPortfolioValue > 0 ? (asset.marketValue / totalPortfolioValue) * 100 : 0
  }));

  // Format total balance
  const totalBalance = `$${totalPortfolioValue.toFixed(2)}`;
  const totalChange = `+$${totalPortfolioValue * 0.0568.toFixed(2)}`; // Mock 24h change
  const totalChangePercent = '+5.68%';

  return (
    <div className="space-y-6">
      {/* Total Balance Card */}
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white">Total Balance</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowBalance(!showBalance)}
              className="text-gray-400 hover:text-white"
            >
              {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                {showBalance ? totalBalance : '••••••'}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-green-500">
                  <TrendingUp className="h-4 w-4" />
                  <span className="font-medium">{showBalance ? totalChange : '••••••'}</span>
                </div>
                <span className="text-gray-400">({totalChangePercent})</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
              <div>
                <p className="text-sm text-gray-400">24h Change</p>
                <p className="text-lg font-semibold text-green-500">+2.3%</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">7d Change</p>
                <p className="text-lg font-semibold text-green-500">+8.7%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assets Breakdown */}
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Assets Breakdown</CardTitle>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400"></div>
            </div>
          ) : portfolio.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-4">Your portfolio is empty</div>
              <Button 
                onClick={() => window.location.href = '/markets'}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Start Trading
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {assetsWithAllocation.map((asset) => (
                <div key={asset.symbol} className="flex items-center justify-between p-3 rounded-lg bg-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold">
                      {asset.symbol[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{asset.symbol}</h4>
                      <p className="text-sm text-gray-400">{asset.name}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-white">{showBalance ? asset.value : '••••••'}</p>
                    <p className="text-sm text-gray-400">{showBalance ? asset.amount : '••••••'} {asset.symbol}</p>
                  </div>

                  <div className="text-right">
                    <div className={`flex items-center gap-1 ${
                      asset.changeType === 'positive' ? 'text-green-500' :
                      asset.changeType === 'negative' ? 'text-red-500' : 'text-gray-400'
                    }`}>
                      {asset.changeType === 'positive' ? <TrendingUp className="h-3 w-3" /> :
                       asset.changeType === 'negative' ? <TrendingDown className="h-3 w-3" /> :
                       <DollarSign className="h-3 w-3" />}
                      <span className="text-sm font-medium">{asset.change}</span>
                    </div>
                    <div className="w-16 mt-1">
                      <Progress value={asset.allocation} className="h-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
