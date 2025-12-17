
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import AdminProtectedRoute from "@/components/AdminProtectedRoute";

import Header from "@/components/Header";

import Index from "./pages/Index";
import Markets from "./pages/Markets";
import Trade from "./pages/Trade";
import Earn from "./pages/Earn";
import BuyCrypto from "./pages/BuyCrypto";
import Futures from "./pages/Futures";
import LimitBuy from "./pages/LimitBuy";
import NotFound from "./pages/NotFound";
import BinanceBuySell from "./pages/BuySell";
import RecurringBuy from "./pages/RecurringBuy";
import Deposite from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Square from "./pages/Square";
import More from "./pages/More";
import Dashboard from "./pages/Dashboard";
import Account from "./pages/Accounts";
import Assets from "./pages/Assets";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";
import Referal from "./pages/Referal";
import Rewards from "./pages/Rewards";
import SubAccounts from "./pages/SubAccounts";

// Admin imports
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

const queryClient = new QueryClient();


const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <AdminAuthProvider>
        <PortfolioProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter basename="/">
              <Header />

            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/markets" element={<Markets />} />
              <Route path="/trade" element={<Trade />} />
              <Route path="/earn" element={<Earn />} />
              
              {/* Buy Crypto Routes */}
              <Route path="/buy-crypto" element={<BuyCrypto />} />
              <Route path="/buy-crypto/:fiat/:crypto" element={<BuyCrypto />} />
              
              {/* Buy/Sell Routes */}
              <Route path="/buy-sell" element={<BinanceBuySell />} />
              <Route path="/limit-buy" element={<LimitBuy />} />
              <Route path="/recurring-buy" element={<RecurringBuy />} />
              
              {/* Deposit/Withdraw Routes */}
              <Route path="/deposite" element={<Deposite />} />
              <Route path="/withdraw" element={<Withdraw />} />
              
              {/* Advanced Trading */}
              <Route path="/futures" element={<Futures />} />
              
              {/* Account & Settings */}
              <Route path="/accounts" element={<Account />} />
              <Route path="/assets" element={<Assets />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/sub-accounts" element={<SubAccounts />} />
              
              {/* Orders & Activity */}
              <Route path="/order" element={<Orders />} />
              
              {/* Rewards & Referral */}
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/referral" element={<Referal />} />
              
              {/* Community & More */}
              <Route path="/square" element={<Square />} />
              <Route path="/more" element={<More />} />

              {/* ============ ADMIN ROUTES ============ */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route 
                path="/admin/dashboard" 
                element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                } 
              />
              
              {/* 404 Page */}
              <Route path="*" element={<NotFound />} />

            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </PortfolioProvider>
    </AdminAuthProvider>
  </AuthProvider>
</QueryClientProvider>
);

export default App;