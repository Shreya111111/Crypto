import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Percent, 
  Gift, 
  Headphones, 
  Users, 
  Calendar,
  Shield,
  Zap,
  BarChart3,
  Lock,
  Globe,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

const VIP = () => {
  const benefits = [
    {
      icon: Percent,
      title: "Lower Trading Fees",
      description: "Discounted fee structure per VIP level"
    },
    {
      icon: Gift,
      title: "Bespoke Products",
      description: "Tailor-made solutions to suit your needs"
    },
    {
      icon: TrendingUp,
      title: "Customized Limits",
      description: "Flexible trading limit configurations"
    },
    {
      icon: Headphones,
      title: "Dedicated 24/7 Support",
      description: "Priority assistance available anytime"
    },
    {
      icon: Award,
      title: "Loyalty Rewards",
      description: "Reward program for VIP tier upgrades"
    },
    {
      icon: Calendar,
      title: "Private Invitations",
      description: "Access to VIP-only gatherings and events"
    }
  ];

  const vipTiers = [
    {
      level: "VIP 1",
      volume: "$100K - $500K",
      tradingFee: "0.08%",
      withdrawalLimit: "$5M",
      benefits: ["Basic priority support", "Monthly reports", "Lower fees"]
    },
    {
      level: "VIP 2",
      volume: "$500K - $2M",
      tradingFee: "0.06%",
      withdrawalLimit: "$10M",
      benefits: ["Enhanced support", "Weekly analysis", "Custom limits", "Exclusive events"]
    },
    {
      level: "VIP 3",
      volume: "$2M - $10M",
      tradingFee: "0.04%",
      withdrawalLimit: "$25M",
      benefits: ["Dedicated account manager", "Daily insights", "Priority execution", "VIP lounge access"]
    },
    {
      level: "VIP 4",
      volume: "$10M+",
      tradingFee: "0.02%",
      withdrawalLimit: "Unlimited",
      benefits: ["Personal trading desk", "Real-time support", "White glove service", "Bespoke solutions"]
    }
  ];

  const institutionalFeatures = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security with multi-signature wallets and cold storage"
    },
    {
      icon: Zap,
      title: "High-Speed Execution",
      description: "Ultra-low latency trading with dedicated infrastructure"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive reporting and portfolio management tools"
    },
    {
      icon: Lock,
      title: "Custody Solutions",
      description: "Institutional-grade asset custody with insurance coverage"
    },
    {
      icon: Globe,
      title: "OTC Trading Desk",
      description: "Large block trades with minimal market impact"
    },
    {
      icon: Users,
      title: "Multi-User Access",
      description: "Team management with customizable permission controls"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-primary">
              CryptoEx
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/trade" className="text-sm hover:text-primary transition-colors">Trade</Link>
              <Link to="/futures" className="text-sm hover:text-primary transition-colors">Futures</Link>
              <Link to="/earn" className="text-sm hover:text-primary transition-colors">Earn</Link>
              <Link to="/square" className="text-sm hover:text-primary transition-colors">Square</Link>
              <Button variant="default" size="sm">Contact Us</Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Alert Banner */}
      <div className="bg-primary/10 border-b border-primary/20">
        <div className="container mx-auto px-4 py-3">
          <p className="text-sm text-center">
            🎉 New VIP tier benefits now available. Enjoy enhanced rewards and exclusive perks. <span className="text-primary font-semibold cursor-pointer hover:underline">Learn more</span>
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <Badge className="mb-4">VIP & INSTITUTIONAL</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Amplify your trading edge<br />as a CryptoEx VIP
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Reap the most out of your CryptoEx experience by unlocking exclusive benefits with the VIP Program
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-base">Contact Us</Button>
              <Button size="lg" variant="outline" className="text-base">VIP Promotions</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits/Criteria Tabs */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="benefits" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="benefits">BENEFITS</TabsTrigger>
              <TabsTrigger value="criteria">CRITERIA</TabsTrigger>
            </TabsList>
            
            <TabsContent value="benefits" className="mt-0">
              <div className="mb-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <p className="text-sm text-center">
                  ⚡ Unlock exclusive benefits at every level—your journey to premium rewards starts here!
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <benefit.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{benefit.title}</CardTitle>
                      <CardDescription>{benefit.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold mb-8">The higher your VIP tier, the greater your rewards</h3>
                <div className="bg-card p-6 rounded-lg border max-w-3xl mx-auto">
                  <ul className="space-y-3 text-sm text-muted-foreground text-left">
                    <li>• VIP fees and benefits gained from any VIP program will apply universally to all products</li>
                    <li>• VIP tiers are determined by 30-day trading volume and platform holdings</li>
                    <li>• Benefits are calculated and updated daily based on your activity</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="criteria" className="mt-0">
              <div className="grid md:grid-cols-2 gap-6">
                {vipTiers.map((tier, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <CardTitle className="text-2xl">{tier.level}</CardTitle>
                        <Badge variant="secondary">{tier.tradingFee}</Badge>
                      </div>
                      <CardDescription className="text-base font-semibold">{tier.volume} / 30 days</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <p className="text-sm text-muted-foreground mb-1">Withdrawal Limit</p>
                        <p className="font-semibold">{tier.withdrawalLimit} / 24h</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Key Benefits:</p>
                        <ul className="space-y-2">
                          {tier.benefits.map((benefit, i) => (
                            <li key={i} className="text-sm flex items-start">
                              <span className="text-primary mr-2">✓</span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Institutional Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">INSTITUTIONAL SERVICES</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Enterprise-Grade Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by leading institutions worldwide for secure, scalable, and compliant crypto trading infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {institutionalFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" className="text-base">Request Institutional Demo</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <Card className="border-primary/20">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to unlock VIP benefits?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join thousands of traders who have elevated their experience with exclusive VIP perks and institutional-grade services
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">Apply for VIP</Button>
                <Button size="lg" variant="outline">Schedule a Call</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default VIP;
