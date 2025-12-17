import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { Search, Star, TrendingUp, TrendingDown, Clock, Menu, User } from "lucide-react";

const chartData = [
  { time: "00:00", price: 43250 },
  { time: "04:00", price: 43180 },
  { time: "08:00", price: 43520 },
  { time: "12:00", price: 43890 },
  { time: "16:00", price: 43650 },
  { time: "20:00", price: 44120 },
  { time: "24:00", price: 44350 },
];

const orderBookBids = [
  { price: 44325.50, amount: 0.5234, total: 23189.45 },
  { price: 44324.20, amount: 1.2341, total: 54678.23 },
  { price: 44323.10, amount: 0.8923, total: 39543.87 },
  { price: 44322.00, amount: 2.1234, total: 94123.56 },
  { price: 44321.50, amount: 0.4567, total: 20234.78 },
];

const orderBookAsks = [
  { price: 44326.50, amount: 0.7234, total: 32067.89 },
  { price: 44327.20, amount: 1.4521, total: 64356.12 },
  { price: 44328.10, amount: 0.6723, total: 29789.34 },
  { price: 44329.00, amount: 1.8934, total: 83912.45 },
  { price: 44330.50, amount: 0.3456, total: 15321.67 },
];

const recentTrades = [
  { price: 44326.20, amount: 0.0234, time: "18:45:23", type: "sell" },
  { price: 44327.50, amount: 0.1523, time: "18:45:21", type: "buy" },
  { price: 44325.80, amount: 0.0891, time: "18:45:19", type: "sell" },
  { price: 44328.10, amount: 0.2341, time: "18:45:17", type: "buy" },
  { price: 44326.90, amount: 0.0567, time: "18:45:15", type: "sell" },
];

const Trade = () => {
  const [orderType, setOrderType] = useState<"limit" | "market">("limit");
  const [buyAmount, setBuyAmount] = useState("");
  const [sellAmount, setSellAmount] = useState("");
  const [buyPrice, setBuyPrice] = useState("44326.50");
  const [sellPrice, setSellPrice] = useState("44326.50");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-2xl font-bold text-primary">Binance</Link>
            <nav className="hidden md:flex items-center gap-4">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">Buy Crypto</Link>
              <Link to="/futures" className="text-sm text-muted-foreground hover:text-foreground">Futures</Link>
              <Link to="/earn" className="text-sm text-muted-foreground hover:text-foreground">Earn</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Log In</Button>
            <Button size="sm">Register</Button>
          </div>
        </div>
      </header>

      {/* Trading Pair Header */}
      <div className="border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-muted-foreground" />
              <span className="text-xl font-bold">BTC/USDT</span>
              <Badge variant="secondary" className="text-xs">Spot</Badge>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-green-500">44,326.50</span>
              <span className="text-xs text-muted-foreground">$44,326.50</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex flex-col">
                <span className="text-muted-foreground">24h Change</span>
                <span className="text-green-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +2.34%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">24h High</span>
                <span className="text-foreground">44,892.30</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">24h Low</span>
                <span className="text-foreground">43,125.80</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">24h Volume(BTC)</span>
                <span className="text-foreground">23,456.78</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Trading Interface */}
      <div className="grid grid-cols-12 gap-0.5 bg-border">
        {/* Left Column - Order Book */}
        <div className="col-span-12 lg:col-span-2 bg-card p-4">
          <h3 className="text-sm font-semibold mb-4">Order Book</h3>
          
          {/* Asks */}
          <div className="space-y-1 mb-4">
            {orderBookAsks.reverse().map((ask, idx) => (
              <div key={idx} className="grid grid-cols-3 text-xs text-muted-foreground hover:bg-accent/50 px-1 py-0.5 rounded cursor-pointer">
                <span className="text-red-500">{ask.price.toFixed(2)}</span>
                <span className="text-right">{ask.amount.toFixed(4)}</span>
                <span className="text-right">{ask.total.toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Current Price */}
          <div className="text-center py-2 text-lg font-bold text-green-500 border-y border-border mb-4">
            44,326.50
          </div>

          {/* Bids */}
          <div className="space-y-1">
            {orderBookBids.map((bid, idx) => (
              <div key={idx} className="grid grid-cols-3 text-xs text-muted-foreground hover:bg-accent/50 px-1 py-0.5 rounded cursor-pointer">
                <span className="text-green-500">{bid.price.toFixed(2)}</span>
                <span className="text-right">{bid.amount.toFixed(4)}</span>
                <span className="text-right">{bid.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Column - Chart */}
        <div className="col-span-12 lg:col-span-7 bg-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">1m</Button>
              <Button variant="ghost" size="sm">5m</Button>
              <Button variant="ghost" size="sm">15m</Button>
              <Button variant="secondary" size="sm">1H</Button>
              <Button variant="ghost" size="sm">4H</Button>
              <Button variant="ghost" size="sm">1D</Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">Original</Button>
              <Button variant="ghost" size="sm">Trading View</Button>
              <Button variant="ghost" size="sm">Depth</Button>
            </div>
          </div>

          <div className="h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={['dataMin - 100', 'dataMax + 100']}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Trades */}
          <div className="mt-4">
            <h3 className="text-sm font-semibold mb-2">Recent Trades</h3>
            <div className="space-y-1">
              <div className="grid grid-cols-3 text-xs text-muted-foreground font-semibold pb-2">
                <span>Price(USDT)</span>
                <span className="text-right">Amount(BTC)</span>
                <span className="text-right">Time</span>
              </div>
              {recentTrades.map((trade, idx) => (
                <div key={idx} className="grid grid-cols-3 text-xs hover:bg-accent/50 px-1 py-0.5 rounded">
                  <span className={trade.type === "buy" ? "text-green-500" : "text-red-500"}>
                    {trade.price.toFixed(2)}
                  </span>
                  <span className="text-right text-muted-foreground">{trade.amount.toFixed(4)}</span>
                  <span className="text-right text-muted-foreground">{trade.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Trading Panel */}
        <div className="col-span-12 lg:col-span-3 bg-card p-4">
          <Tabs defaultValue="buy" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="buy" className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-500">
                Buy
              </TabsTrigger>
              <TabsTrigger value="sell" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-500">
                Sell
              </TabsTrigger>
            </TabsList>

            {/* Buy Tab */}
            <TabsContent value="buy" className="space-y-4">
              <div className="flex gap-2 mb-4">
                <Button 
                  variant={orderType === "limit" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setOrderType("limit")}
                  className="flex-1"
                >
                  Limit
                </Button>
                <Button 
                  variant={orderType === "market" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setOrderType("market")}
                  className="flex-1"
                >
                  Market
                </Button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Avbl</label>
                  <div className="text-sm font-semibold">0.00 USDT</div>
                </div>

                {orderType === "limit" && (
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Price</label>
                    <Input 
                      type="number" 
                      value={buyPrice}
                      onChange={(e) => setBuyPrice(e.target.value)}
                      className="text-right"
                      placeholder="0.00"
                    />
                    <span className="text-xs text-muted-foreground">USDT</span>
                  </div>
                )}

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Amount</label>
                  <Input 
                    type="number" 
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                    className="text-right"
                    placeholder="0.00"
                  />
                  <span className="text-xs text-muted-foreground">BTC</span>
                </div>

                <div>
                  <Slider defaultValue={[0]} max={100} step={25} className="my-4" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>25%</span>
                    <span>50%</span>
                    <span>75%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Total</label>
                  <Input 
                    type="number" 
                    className="text-right"
                    placeholder="0.00"
                    disabled
                  />
                  <span className="text-xs text-muted-foreground">USDT</span>
                </div>

                <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                  Buy BTC
                </Button>
              </div>
            </TabsContent>

            {/* Sell Tab */}
            <TabsContent value="sell" className="space-y-4">
              <div className="flex gap-2 mb-4">
                <Button 
                  variant={orderType === "limit" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setOrderType("limit")}
                  className="flex-1"
                >
                  Limit
                </Button>
                <Button 
                  variant={orderType === "market" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setOrderType("market")}
                  className="flex-1"
                >
                  Market
                </Button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Avbl</label>
                  <div className="text-sm font-semibold">0.00 BTC</div>
                </div>

                {orderType === "limit" && (
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Price</label>
                    <Input 
                      type="number" 
                      value={sellPrice}
                      onChange={(e) => setSellPrice(e.target.value)}
                      className="text-right"
                      placeholder="0.00"
                    />
                    <span className="text-xs text-muted-foreground">USDT</span>
                  </div>
                )}

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Amount</label>
                  <Input 
                    type="number" 
                    value={sellAmount}
                    onChange={(e) => setSellAmount(e.target.value)}
                    className="text-right"
                    placeholder="0.00"
                  />
                  <span className="text-xs text-muted-foreground">BTC</span>
                </div>

                <div>
                  <Slider defaultValue={[0]} max={100} step={25} className="my-4" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>25%</span>
                    <span>50%</span>
                    <span>75%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Total</label>
                  <Input 
                    type="number" 
                    className="text-right"
                    placeholder="0.00"
                    disabled
                  />
                  <span className="text-xs text-muted-foreground">USDT</span>
                </div>

                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Sell BTC
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {/* Open Orders */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-3">Open Orders</h3>
            <div className="text-center text-muted-foreground text-sm py-8">
              No open orders
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trade;
