import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

const MarketOverview = () => {
  const markets = [
    { name: "Bitcoin", symbol: "BTC", price: "43,521.80", change: "+2.45", positive: true },
    { name: "Ethereum", symbol: "ETH", price: "2,287.65", change: "+1.89", positive: true },
    { name: "Ripple", symbol: "XRP", price: "0.5847", change: "-0.52", positive: false },
    { name: "Cardano", symbol: "ADA", price: "0.4521", change: "+3.21", positive: true },
    { name: "Solana", symbol: "SOL", price: "98.43", change: "+5.67", positive: true },
    { name: "Polkadot", symbol: "DOT", price: "6.82", change: "-1.23", positive: false },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl font-bold">Market Overview</h2>
          <p className="text-muted-foreground text-lg">
            Real-time cryptocurrency prices and 24h performance
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {markets.map((market) => (
            <Card 
              key={market.symbol} 
              className="p-6 bg-card transition-all duration-300 border-border/50"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary" />
                    <h3 className="font-bold text-lg">{market.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{market.symbol}/USDT</p>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded ${
                  market.positive ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                }`}>
                  {market.positive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span className="text-sm font-semibold">{market.change}%</span>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="text-3xl font-bold">${market.price}</div>
                <div className="text-xs text-muted-foreground">Last 24 hours</div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* Removed top action button for Markets overview per request */}
      </div>
    </section>
  );
};

export default MarketOverview;
