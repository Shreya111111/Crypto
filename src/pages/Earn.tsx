import { useState } from "react";
import { Search, TrendingUp, Lock, Zap, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import cryptoHero from "@/assets/crypto-hero.jpg";

interface CryptoProduct {
  coin: string;
  symbol: string;
  apr: string;
  type: string;
  duration: string;
  color: string;
}

const featuredProducts: CryptoProduct[] = [
  { coin: "Bitcoin", symbol: "BTC", apr: "5.2%", type: "Flexible", duration: "Flexible", color: "from-orange-500 to-yellow-500" },
  { coin: "Ethereum", symbol: "ETH", apr: "4.8%", type: "Locked", duration: "30 Days", color: "from-purple-500 to-blue-500" },
  { coin: "Cardano", symbol: "ADA", apr: "7.5%", type: "Flexible", duration: "Flexible", color: "from-blue-500 to-cyan-500" },
  { coin: "Solana", symbol: "SOL", apr: "6.3%", type: "Locked", duration: "60 Days", color: "from-purple-600 to-pink-500" },
];

const allProducts: CryptoProduct[] = [
  { coin: "USDT", symbol: "USDT", apr: "8.5%-12.3%", type: "Flexible/Locked", duration: "Various", color: "from-green-500 to-emerald-500" },
  { coin: "USDC", symbol: "USDC", apr: "7.2%-10.8%", type: "Flexible/Locked", duration: "Various", color: "from-blue-500 to-indigo-500" },
  { coin: "BNB", symbol: "BNB", apr: "3.5%-8.9%", type: "Flexible/Locked", duration: "Various", color: "from-yellow-500 to-orange-500" },
  { coin: "Polkadot", symbol: "DOT", apr: "12.5%-15.2%", type: "Locked", duration: "90 Days", color: "from-pink-500 to-rose-500" },
  { coin: "Avalanche", symbol: "AVAX", apr: "9.8%-14.5%", type: "Locked", duration: "60 Days", color: "from-red-500 to-pink-500" },
  { coin: "Polygon", symbol: "MATIC", apr: "11.2%-16.8%", type: "Locked", duration: "30 Days", color: "from-purple-500 to-violet-500" },
  { coin: "Chainlink", symbol: "LINK", apr: "6.5%-9.2%", type: "Flexible/Locked", duration: "Various", color: "from-blue-600 to-cyan-500" },
];

const Earn = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("all");

  const filteredProducts = allProducts.filter((product) =>
    product.coin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-20">
          <img src={cryptoHero} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent">
              Crypto Earn
            </h1>
            <p className="mb-8 text-xl text-muted-foreground">
              Smart Earning Starts Here – 300+ Crypto Assets Supported
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[var(--shadow-glow)]">
              Start Earning
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-transparent border-b-0 h-14">
              <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                Overview
              </TabsTrigger>
              <TabsTrigger value="simple" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                Simple Earn
              </TabsTrigger>
              <TabsTrigger value="advanced" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                Advanced Earn
              </TabsTrigger>
              <TabsTrigger value="locked" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                Locked Staking
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card
                key={product.symbol}
                className="relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-glow)] group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{product.symbol}</h3>
                      <p className="text-sm text-muted-foreground">{product.coin}</p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 bg-secondary rounded-full">
                      {product.type === "Flexible" ? (
                        <Zap className="w-3 h-3 text-primary" />
                      ) : (
                        <Lock className="w-3 h-3 text-primary" />
                      )}
                      <span className="text-xs text-muted-foreground">{product.type}</span>
                    </div>
                  </div>
                  <div className="mb-2">
                    <div className="text-xs text-muted-foreground mb-1">APR</div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
                      {product.apr}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Duration: {product.duration}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search coins..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="bg-card border-border hover:bg-secondary">
                All Durations <ChevronDown className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" className="bg-card border-border hover:bg-secondary">
                All Products <ChevronDown className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Table */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Popular Products
            </h2>
            <Button variant="link" className="text-primary">
              Yield Arena →
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 p-4 bg-secondary text-muted-foreground text-sm font-medium border-b border-border">
              <div>Coin</div>
              <div>Est. APR</div>
              <div>Duration</div>
              <div className="hidden md:block">Action</div>
            </div>

            {/* Table Rows */}
            {filteredProducts.map((product) => (
              <div
                key={product.symbol}
                className="grid grid-cols-3 md:grid-cols-4 gap-4 p-4 hover:bg-secondary/50 transition-colors items-center border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${product.color} flex items-center justify-center`}>
                    <span className="text-white text-xs font-bold">{product.symbol.substring(0, 3)}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{product.symbol}</div>
                    <div className="text-xs text-muted-foreground">{product.coin}</div>
                  </div>
                </div>
                <div className="font-semibold text-primary">{product.apr}</div>
                <div className="text-sm text-muted-foreground">{product.duration}</div>
                <div className="hidden md:block">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Subscribe
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Earn;
