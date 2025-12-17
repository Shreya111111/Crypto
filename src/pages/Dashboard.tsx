import { DashboardLayout } from '@/components/DashboardLayout';
import { UserProfile } from '@/components/UserProfile';
import { ActionCards } from '@/components/ActionCards';
import { BalanceSection } from '@/components/BalanceSection';
import KYCStatusBanner from '@/components/KYCStatusBanner';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <UserProfile />
        
        {/* KYC Status Banner */}
        <KYCStatusBanner />
        
        <ActionCards />
        <BalanceSection />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
