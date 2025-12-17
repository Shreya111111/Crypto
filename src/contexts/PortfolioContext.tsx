
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CryptoPrice } from '@/lib/cryptoService';
import { portfolioService, PortfolioAsset } from '@/lib/portfolioService';
import { useAuth } from '@/contexts/AuthContext';

interface PortfolioContextType {
  portfolio: PortfolioAsset[];
  addToPortfolio: (crypto: CryptoPrice, quantity: number, totalCost: number) => Promise<boolean>;
  removeFromPortfolio: (symbol: string, quantity?: number) => Promise<boolean>;
  updatePortfolioItem: (symbol: string, newQuantity: number, newAveragePrice: number) => Promise<boolean>;
  getPortfolioValue: (currentPrices: CryptoPrice[]) => number;
  getPortfolioValueInBTC: (currentPrices: CryptoPrice[]) => number;
  isInPortfolio: (symbol: string) => boolean;
  getAssetQuantity: (symbol: string) => number;
  loadUserPortfolio: () => Promise<void>;
  refreshPortfolio: () => Promise<void>;
  loading: boolean;
  error: string | null;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);


export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

interface PortfolioProviderProps {
  children: React.ReactNode;
}

export const PortfolioProvider: React.FC<PortfolioProviderProps> = ({ children }) => {
  const [portfolio, setPortfolio] = useState<PortfolioAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  // Load portfolio from database when user changes
  useEffect(() => {
    if (user) {
      loadUserPortfolio();
    } else {
      // Clear portfolio when user logs out
      setPortfolio([]);
      setLoading(false);
    }
  }, [user]);

  // Subscribe to realtime changes on customer_portfolios for the logged-in user
  useEffect(() => {
    if (!user) return;

    const channel = (window as any).supabase?.channel
      ? (window as any).supabase.channel(`public:customer_portfolios:user_${user.id}`)
      : null;

    // If client supports channel API, use it; otherwise use older 'from' listener
    if (channel) {
      channel
        .on('postgres_changes', { event: '*', schema: 'public', table: 'customer_portfolios', filter: `customer_id=eq.${user.id}` }, () => {
          loadUserPortfolio();
        })
        .subscribe();

      return () => {
        channel.unsubscribe();
      };
    } else if ((window as any).supabase && (window as any).supabase.from) {
      // fallback to older realtime API
      const sub = (window as any).supabase
        .from(`customer_portfolios:customer_id=eq.${user.id}`)
        .on('*', () => loadUserPortfolio())
        .subscribe();

      return () => {
        try { (window as any).supabase.removeSubscription(sub); } catch (e) { /* ignore */ }
      };
    }

    return;
  }, [user]);

  const loadUserPortfolio = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      setError(null);
      const userPortfolio = await portfolioService.loadUserPortfolio(user.id);
      setPortfolio(userPortfolio);
    } catch (err) {
      console.error('Error loading user portfolio:', err);
      setError('Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  };

  const refreshPortfolio = async () => {
    await loadUserPortfolio();
  };


  const addToPortfolio = async (crypto: CryptoPrice, quantity: number, totalCost: number): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const success = await portfolioService.addToPortfolio(user.id, crypto, quantity, totalCost);
      if (success) {
        // Refresh portfolio from database to get updated data
        await refreshPortfolio();
      }
      return success;
    } catch (err) {
      console.error('Error adding to portfolio:', err);
      return false;
    }
  };


  const removeFromPortfolio = async (symbol: string, quantity?: number): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const success = await portfolioService.removeFromPortfolio(user.id, symbol, quantity);
      if (success) {
        // Refresh portfolio from database to get updated data
        await refreshPortfolio();
      }
      return success;
    } catch (err) {
      console.error('Error removing from portfolio:', err);
      return false;
    }
  };

  const updatePortfolioItem = async (symbol: string, newQuantity: number, newAveragePrice: number): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const success = await portfolioService.updatePortfolioItem(user.id, symbol, newQuantity, newAveragePrice);
      if (success) {
        // Refresh portfolio from database to get updated data
        await refreshPortfolio();
      }
      return success;
    } catch (err) {
      console.error('Error updating portfolio item:', err);
      return false;
    }
  };

  const getPortfolioValue = (currentPrices: CryptoPrice[]): number => {
    return portfolio.reduce((total, asset) => {
      const currentPrice = currentPrices.find(p => p.symbol === asset.symbol);
      if (currentPrice) {
        const price = parseFloat(currentPrice.price.replace('$', '').replace(',', ''));
        return total + (asset.quantity * price);
      }
      return total;
    }, 0);
  };

  const getPortfolioValueInBTC = (currentPrices: CryptoPrice[]): number => {
    const totalValue = getPortfolioValue(currentPrices);
    const btcPrice = currentPrices.find(p => p.symbol === 'BTC');
    if (btcPrice) {
      const btc = parseFloat(btcPrice.price.replace('$', '').replace(',', ''));
      return totalValue / btc;
    }
    return 0;
  };

  const isInPortfolio = (symbol: string): boolean => {
    return portfolio.some(asset => asset.symbol === symbol);
  };

  const getAssetQuantity = (symbol: string): number => {
    const asset = portfolio.find(a => a.symbol === symbol);
    return asset ? asset.quantity : 0;
  };


  return (
    <PortfolioContext.Provider value={{
      portfolio,
      addToPortfolio,
      removeFromPortfolio,
      updatePortfolioItem,
      getPortfolioValue,
      getPortfolioValueInBTC,
      isInPortfolio,
      getAssetQuantity,
      loadUserPortfolio,
      refreshPortfolio,
      loading,
      error
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};
