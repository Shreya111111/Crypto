import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Shield, Zap, Users, Bot, Sparkles, ArrowRight, BarChart3, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const tradingMarkets = [
  {
    title: "USDⓈ-M Futures",
    description: "Perpetual or Quarterly Contracts settled in USDT and USDC.",
    icon: TrendingUp,
    color: "from-yellow-500 to-orange-500",
    link: "#",
  },
  {
    title: "COIN-M Futures",
    description: "Perpetual or Quarterly Contracts settled in Cryptocurrency.",
    icon: BarChart3,
    color: "from-blue-500 to-cyan-500",
    link: "#",
  },
  {
    title: "Trading Bots",
    description: "Trade like a pro with strategic automated bots.",
    icon: Bot,
    color: "from-purple-500 to-pink-500",
    link: "#",
  },
  {
    title: "Smart Money",
    description: "Follow top performers and benefit from their success.",
    icon: Sparkles,
    color: "from-green-500 to-emerald-500",
    link: "#",
  },
];

const features = [
  {
    icon: Shield,
    title: "Industry-Leading Security",
    description: "Advanced security protocols to protect your assets",
  },
  {
    icon: Zap,
    title: "Ultra-Fast Execution",
    description: "Lightning-fast order matching engine",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Round-the-clock customer support team",
  },
  {
    icon: Clock,
    title: "24/7 Trading",
    description: "Trade anytime, anywhere with no restrictions",
  },
];

const Futures = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Futures</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm hover:text-primary transition-colors">Home</Link>
            <Link to="/earn" className="text-sm hover:text-primary transition-colors">Earn</Link>
            <Link to="/futures" className="text-sm text-primary font-medium">Futures</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Log In</Button>
            <Button size="sm">Register Now</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Futures Trading
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Trade Crypto Futures
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Access leveraged trading with perpetual and quarterly contracts. Trade with confidence on our industry-leading platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                Start Trading <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">Learn More</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-y border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <Badge className="mb-2 bg-primary text-primary-foreground">Live Now</Badge>
              <h2 className="text-3xl font-bold mb-2">Futures Masters Arena</h2>
              <p className="text-muted-foreground">
                Join trading competitions and win prizes worth up to $1M USDT
              </p>
            </div>
            <Button size="lg" className="gap-2">
              Join Competition <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Our Markets */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Our Markets</h2>
              <p className="text-muted-foreground">Choose the trading type that suits your strategy</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">Get Started</Button>
              <Button variant="outline" size="sm">FAQ</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tradingMarkets.map((market) => (
              <Card key={market.title} className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50">
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${market.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <market.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{market.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{market.description}</p>
                  <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Trade Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Trade Futures With Us?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the most advanced trading platform with cutting-edge features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join millions of traders worldwide and access the most liquid crypto futures market
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="gap-2">
              Create Account <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">View Demo</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Crypto Futures. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Futures;
