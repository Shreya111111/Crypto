import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Share2, Users } from "lucide-react";

const Referral = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Referral Program</h1>

        <Card className="p-6 bg-gradient-card border border-card-border shadow-elevated">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold">Earn Up to 40% Commission</h2>
              <p className="text-muted-foreground">Invite friends and earn crypto together</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-3">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <p className="font-semibold">Total Referrals</p>
                <p className="text-3xl font-bold mt-1">0</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-3">
                  <Share2 className="w-8 h-8 text-success" />
                </div>
                <p className="font-semibold">Total Earned</p>
                <p className="text-3xl font-bold mt-1">$0.00</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-info/20 flex items-center justify-center mb-3">
                  <Copy className="w-8 h-8 text-info" />
                </div>
                <p className="font-semibold">Commission Rate</p>
                <p className="text-3xl font-bold mt-1">40%</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card border border-card-border shadow-card">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Your Referral Link</h3>
            <div className="flex gap-2">
              <Input value="https://www.binance.com/en/register?ref=113888009" readOnly className="flex-1" />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card border border-card-border shadow-card">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Referral History</h3>
            <div className="text-center py-12">
              <p className="text-muted-foreground">No referrals yet</p>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Referral;
