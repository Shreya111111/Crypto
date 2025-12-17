import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";
import SignupDialog from "./SignupDialog";
import { LoginDialog } from "./LoginDialog";

const Hero = () => {
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [signupDialogOpen, setSignupDialogOpen] = useState(false);
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(45_95%_58%_/_0.1),transparent_50%)]" />
      
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-primary/20">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Trade with Confidence</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            The World's Leading
            <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
              Cryptocurrency Exchange
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Buy, sell, and trade Bitcoin, Ethereum, and 350+ cryptocurrencies with industry-leading security and lightning-fast execution.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-glow"
              onClick={() => setSignupDialogOpen(true)}
            >
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-muted hover:bg-card/50 backdrop-blur-sm"
              onClick={() => setLoginDialogOpen(true)}
            >
              Log In
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">350+</div>
              <div className="text-sm text-muted-foreground">Cryptocurrencies</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-secondary">120M+</div>
              <div className="text-sm text-muted-foreground">Registered Users</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-success">$76B</div>
              <div className="text-sm text-muted-foreground">24h Volume</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <LoginDialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen} />
      <SignupDialog open={signupDialogOpen} onOpenChange={setSignupDialogOpen} />
    </section>
  );
};

export default Hero;
