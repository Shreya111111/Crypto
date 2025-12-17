import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Trophy, Star } from "lucide-react";

const rewards = [
  { title: "Trading Rewards", description: "Earn up to $100 in rewards", icon: Trophy, points: "0" },
  { title: "Referral Bonus", description: "Invite friends and earn together", icon: Gift, points: "0" },
  { title: "VIP Rewards", description: "Exclusive benefits for VIP members", icon: Star, points: "0" },
];

const Rewards = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Rewards Hub</h1>
        </div>

        <Card className="p-6 bg-gradient-card border border-card-border shadow-elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Rewards</p>
              <p className="text-4xl font-bold mt-2">0 Points</p>
              <p className="text-muted-foreground mt-1">≈ $0.00</p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
              Claim Rewards
            </Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rewards.map((reward) => (
            <Card key={reward.title} className="p-6 bg-card border border-card-border shadow-card hover:shadow-elevated transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <reward.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{reward.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{reward.description}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-2xl font-bold">{reward.points}</span>
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Rewards;
