import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CheckCircle2, Shield, Bell, CreditCard } from "lucide-react";

const Account = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Account</h1>

        <Card className="p-6 bg-card border border-card-border shadow-card">
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl">U</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">User-8c844</h2>
              <p className="text-muted-foreground">UID: 113888009</p>
              <div className="flex gap-2 mt-3">
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">Regular User</span>
              </div>
            </div>
            <Button variant="outline">Edit Profile</Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 bg-card border border-card-border shadow-card">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Verification Status</h3>
                  <p className="text-sm text-muted-foreground">Identity verification pending</p>
                </div>
                <Button variant="outline" size="sm">Verify</Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border border-card-border shadow-card">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-info/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-info" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Security</h3>
                  <p className="text-sm text-muted-foreground">2FA not enabled</p>
                </div>
                <Button variant="outline" size="sm">Setup</Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border border-card-border shadow-card">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-warning" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Notifications</h3>
                  <p className="text-sm text-muted-foreground">Manage preferences</p>
                </div>
                <Button variant="outline" size="sm">Settings</Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border border-card-border shadow-card">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Payment Methods</h3>
                  <p className="text-sm text-muted-foreground">No payment methods added</p>
                </div>
                <Button variant="outline" size="sm">Add</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Account;
