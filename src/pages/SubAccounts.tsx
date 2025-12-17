import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users } from "lucide-react";

const SubAccounts = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Sub Accounts</h1>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Create Sub Account
          </Button>
        </div>

        <Card className="p-6 bg-card border border-card-border shadow-card">
          <div className="text-center py-16 space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary flex items-center justify-center">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">No Sub Accounts Yet</h3>
              <p className="text-muted-foreground">Create sub accounts to manage separate trading strategies</p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Sub Account
            </Button>
          </div>
        </Card>

        <Card className="p-6 bg-card border border-card-border shadow-card">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Benefits of Sub Accounts</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <p className="font-medium">Separate Trading Strategies</p>
                  <p className="text-sm text-muted-foreground">Manage different trading approaches independently</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <p className="font-medium">Risk Management</p>
                  <p className="text-sm text-muted-foreground">Isolate risks across different accounts</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <p className="font-medium">Team Collaboration</p>
                  <p className="text-sm text-muted-foreground">Allow team members to trade under your account</p>
                </div>
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default SubAccounts;

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
