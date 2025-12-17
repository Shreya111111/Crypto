import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MarketOverview from "@/components/MarketOverview";
import Features from "@/components/Features";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { DashboardLayout } from "@/components/DashboardLayout";
import { UserProfile } from "@/components/UserProfile";
import { ActionCards } from "@/components/ActionCards";
import { BalanceSection } from "@/components/BalanceSection";

const Index = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  // Show dashboard if user is logged in
  if (user) {
    return (
      <DashboardLayout>
        <UserProfile />

        <ActionCards />
        <BalanceSection />
      </DashboardLayout>
    );
  }

  // Show landing page if not logged in
  return (
    <>
      <Header />
      <Hero />
      <MarketOverview />
      <Features />
      <CTASection />
      <Footer />
    </>
  );
};

export default Index;