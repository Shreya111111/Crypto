import { Card } from "@/components/ui/card";
import { Shield, Zap, TrendingUp, Lock, Wallet, BarChart3 } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Industry-leading security with 2FA, cold storage, and insurance protection for your digital assets."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades in milliseconds with our high-performance matching engine and advanced infrastructure."
    },
    {
      icon: TrendingUp,
      title: "Low Trading Fees",
      description: "Competitive fees starting at 0.1% with volume discounts and zero deposit fees."
    },
    {
      icon: Lock,
      title: "Secure Wallet",
      description: "Multi-signature wallets with cold storage for 95% of funds and real-time monitoring."
    },
    {
      icon: Wallet,
      title: "Multiple Payment Methods",
      description: "Buy crypto with credit card, bank transfer, P2P, and 50+ payment options globally."
    },
    {
      icon: BarChart3,
      title: "Advanced Trading Tools",
      description: "Professional charting, technical indicators, and algorithmic trading capabilities."
    }
  ];

  return (
    <section className="py-20 bg-gradient-dark relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(215_85%_55%_/_0.1),transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold">Why Choose CryptoX</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built for traders of all levels with cutting-edge technology and unmatched security
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="mb-4 w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
