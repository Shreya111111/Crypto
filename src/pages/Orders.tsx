import { DashboardLayout } from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Orders = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Orders</h1>

        <Card className="p-6 bg-card border border-card-border shadow-card">
          <Tabs defaultValue="open">
            <TabsList className="mb-6">
              <TabsTrigger value="open">Open Orders</TabsTrigger>
              <TabsTrigger value="history">Order History</TabsTrigger>
              <TabsTrigger value="trades">Trade History</TabsTrigger>
            </TabsList>

            <TabsContent value="open" className="space-y-4">
              <div className="text-center py-12">
                <p className="text-muted-foreground">No open orders</p>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <div className="text-center py-12">
                <p className="text-muted-foreground">No order history</p>
              </div>
            </TabsContent>

            <TabsContent value="trades" className="space-y-4">
              <div className="text-center py-12">
                <p className="text-muted-foreground">No trade history</p>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Orders;
