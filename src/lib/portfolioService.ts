import { supabase } from "./supabase";
import { CryptoPrice } from "./cryptoService";

export interface PortfolioAsset {
  id?: string;
  symbol: string;
  name: string;
  quantity: number;
  averagePrice: number;
  totalCost: number;
  image?: string;
  customer_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PortfolioContextType {
  portfolio: PortfolioAsset[];
  addToPortfolio: (crypto: CryptoPrice, quantity: number, totalCost: number) => Promise<boolean>;
  removeFromPortfolio: (symbol: string, quantity?: number) => Promise<boolean>;
  updatePortfolioItem: (symbol: string, newQuantity: number, newAveragePrice: number) => Promise<boolean>;
  getPortfolioValue: (currentPrices: CryptoPrice[]) => number;
  getPortfolioValueInBTC: (currentPrices: CryptoPrice[]) => number;
  isInPortfolio: (symbol: string) => boolean;
  getAssetQuantity: (symbol: string) => number;
  loadUserPortfolio: (customerId: string) => Promise<void>;
  refreshPortfolio: () => Promise<void>;
}

export class PortfolioService {
  private static instance: PortfolioService;
  private currentCustomerId: string | null = null;

  static getInstance(): PortfolioService {
    if (!PortfolioService.instance) {
      PortfolioService.instance = new PortfolioService();
    }
    return PortfolioService.instance;
  }

  // Set current customer ID
  setCurrentCustomer(customerId: string) {
    this.currentCustomerId = customerId;
  }


  // Load portfolio from database with localStorage fallback
  async loadUserPortfolio(customerId: string): Promise<PortfolioAsset[]> {
    try {
      const { data, error } = await supabase
        .from("customer_portfolios")
        .select("*")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: true });

      if (!error && data) {
        return data.map(item => ({
          id: item.id,
          symbol: item.symbol,
          name: item.name,
          quantity: item.quantity,
          averagePrice: item.average_price,
          totalCost: item.total_cost,
          image: item.image_url || undefined,
          customer_id: item.customer_id,
          created_at: item.created_at,
          updated_at: item.updated_at,
        }));
      }

      // Fallback to localStorage if database fails
      console.log("Database load failed, falling back to localStorage");
      return this.loadUserPortfolioLocalStorage(customerId);

    } catch (error) {
      console.error("Exception loading portfolio, falling back to localStorage:", error);
      return this.loadUserPortfolioLocalStorage(customerId);
    }
  }

  // LocalStorage fallback for loading portfolio
  private loadUserPortfolioLocalStorage(customerId: string): PortfolioAsset[] {
    try {
      const storageKey = `portfolio_${customerId}`;
      const portfolioData = localStorage.getItem(storageKey);
      
      if (portfolioData) {
        return JSON.parse(portfolioData);
      }
      
      return [];
    } catch (error) {
      console.error("Exception loading from localStorage:", error);
      return [];
    }
  }


  // Add asset to portfolio with fallback to localStorage
  async addToPortfolio(
    customerId: string,
    crypto: CryptoPrice,
    quantity: number,
    totalCost: number
  ): Promise<boolean> {
    try {
      // First try database operation
      const averagePrice = totalCost / quantity;

      const symbol = (crypto.symbol || '').toString().toUpperCase();

      // Check if asset already exists (normalize symbol to uppercase)
      const { data: existing, error: selectError } = await supabase
        .from("customer_portfolios")
        .select("*")
        .eq("customer_id", customerId)
        .eq("symbol", symbol)
        .maybeSingle();

      if (existing) {
        // Update existing asset
        const newQuantity = existing.quantity + quantity;
        const newTotalCost = existing.total_cost + totalCost;
        const newAveragePrice = newTotalCost / newQuantity;

        const { error } = await supabase
          .from("customer_portfolios")
          .update({
            quantity: newQuantity,
            average_price: newAveragePrice,
            total_cost: newTotalCost,
            image_url: crypto.image || null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existing.id);

        if (!error) {
          return true;
        }
      }

      // Try to add new asset if no existing record
      if (!existing) {
        const { error: insertError } = await supabase
          .from("customer_portfolios")
          .insert({
            customer_id: customerId,
            symbol,
            name: crypto.name,
            quantity,
            average_price: averagePrice,
            total_cost: totalCost,
            image_url: crypto.image || null,
          });

        if (!insertError) {
          return true;
        }
      }

      // Fallback to localStorage if database fails
      console.log("Database operation failed, falling back to localStorage");
      return this.addToPortfolioLocalStorage(customerId, crypto, quantity, totalCost);

    } catch (error) {
      console.error("Exception adding to portfolio, falling back to localStorage:", error);
      // Fallback to localStorage
      return this.addToPortfolioLocalStorage(customerId, crypto, quantity, totalCost);
    }
  }

  // LocalStorage fallback for portfolio operations
  private addToPortfolioLocalStorage(
    customerId: string,
    crypto: CryptoPrice,
    quantity: number,
    totalCost: number
  ): boolean {
    try {
      const averagePrice = totalCost / quantity;
      const storageKey = `portfolio_${customerId}`;
      const existingPortfolio = JSON.parse(localStorage.getItem(storageKey) || '[]');

      const existingIndex = existingPortfolio.findIndex((item: any) => item.symbol === crypto.symbol);

      if (existingIndex >= 0) {
        // Update existing asset
        existingPortfolio[existingIndex].quantity += quantity;
        existingPortfolio[existingIndex].total_cost += totalCost;
        existingPortfolio[existingIndex].averagePrice = existingPortfolio[existingIndex].total_cost / existingPortfolio[existingIndex].quantity;
        existingPortfolio[existingIndex].updated_at = new Date().toISOString();
      } else {
        // Add new asset
        existingPortfolio.push({
          id: `local_${Date.now()}`,
          symbol: crypto.symbol,
          name: crypto.name,
          quantity,
          averagePrice,
          totalCost,
          image: crypto.image,
          customer_id: customerId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }

      localStorage.setItem(storageKey, JSON.stringify(existingPortfolio));
      return true;
    } catch (error) {
      console.error("Exception with localStorage fallback:", error);
      return false;
    }
  }

  // Remove asset from portfolio
  async removeFromPortfolio(
    customerId: string,
    symbol: string,
    quantity?: number
  ): Promise<boolean> {
    try {
      // Get current asset
      const normSymbol = (symbol || '').toString().toUpperCase();

      const { data: asset } = await supabase
        .from("customer_portfolios")
        .select("*")
        .eq("customer_id", customerId)
        .eq("symbol", normSymbol)
        .single();

      if (!asset) {
        console.error("Asset not found in portfolio");
        return false;
      }

      if (!quantity || quantity >= asset.quantity) {
        // Remove entire asset
        const { error } = await supabase
          .from("customer_portfolios")
          .delete()
          .eq("id", asset.id);

        if (error) {
          console.error("Error removing portfolio item:", error);
          return false;
        }
      } else {
        // Remove partial quantity
        const newQuantity = asset.quantity - quantity;
        const newTotalCost = asset.total_cost * (newQuantity / asset.quantity);

        const { error } = await supabase
          .from("customer_portfolios")
          .update({
            quantity: newQuantity,
            total_cost: newTotalCost,
            updated_at: new Date().toISOString(),
          })
          .eq("id", asset.id);

        if (error) {
          console.error("Error updating portfolio item:", error);
          return false;
        }
      }

      return true;
    } catch (error) {
      console.error("Exception removing from portfolio:", error);
      return false;
    }
  }

  // Update portfolio item
  async updatePortfolioItem(
    customerId: string,
    symbol: string,
    newQuantity: number,
    newAveragePrice: number
  ): Promise<boolean> {
    try {
      const newTotalCost = newQuantity * newAveragePrice;

      const normSymbol = (symbol || '').toString().toUpperCase();

      const { error } = await supabase
        .from("customer_portfolios")
        .update({
          quantity: newQuantity,
          average_price: newAveragePrice,
          total_cost: newTotalCost,
          updated_at: new Date().toISOString(),
        })
        .eq("customer_id", customerId)
        .eq("symbol", normSymbol);

      if (error) {
        console.error("Error updating portfolio item:", error);
        return false;
      }

      return true;
    } catch (error) {
      console.error("Exception updating portfolio item:", error);
      return false;
    }
  }

  // Get portfolio value
  getPortfolioValue(portfolio: PortfolioAsset[], currentPrices: CryptoPrice[]): number {
    return portfolio.reduce((total, asset) => {
      const currentPrice = currentPrices.find(p => p.symbol === asset.symbol);
      if (currentPrice) {
        const price = parseFloat(currentPrice.price.replace('$', '').replace(',', ''));
        return total + (asset.quantity * price);
      }
      return total;
    }, 0);
  }

  // Get portfolio value in BTC
  getPortfolioValueInBTC(portfolio: PortfolioAsset[], currentPrices: CryptoPrice[]): number {
    const totalValue = this.getPortfolioValue(portfolio, currentPrices);
    const btcPrice = currentPrices.find(p => p.symbol === 'BTC');
    if (btcPrice) {
      const btc = parseFloat(btcPrice.price.replace('$', '').replace(',', ''));
      return totalValue / btc;
    }
    return 0;
  }

  // Check if asset is in portfolio
  isInPortfolio(portfolio: PortfolioAsset[], symbol: string): boolean {
    return portfolio.some(asset => asset.symbol === symbol);
  }

  // Get asset quantity
  getAssetQuantity(portfolio: PortfolioAsset[], symbol: string): number {
    const asset = portfolio.find(a => a.symbol === symbol);
    return asset ? asset.quantity : 0;
  }


  // Get all customers with their portfolios (for admin)
  async getAllCustomerPortfolios(): Promise<any[]> {
    try {
      const { data, error } = await supabase
        .from("customer_portfolios")
        .select(`
          *,
          customers:customer_id (
            id,
            name,
            email,
            balance
          )
        `)
        .order("customer_id", { ascending: true });

      if (!error && data) {
        return data;
      }

      // Fallback to localStorage
      console.log("Database admin query failed, falling back to localStorage");
      return this.getAllCustomerPortfoliosLocalStorage();

    } catch (error) {
      console.error("Exception fetching customer portfolios, falling back to localStorage:", error);
      return this.getAllCustomerPortfoliosLocalStorage();
    }
  }

  // LocalStorage fallback for admin portfolio data
  private getAllCustomerPortfoliosLocalStorage(): any[] {
    try {
      const portfolios: any[] = [];
      
      // Get all localStorage keys that start with 'portfolio_'
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('portfolio_')) {
          const customerId = key.replace('portfolio_', '');
          const portfolioData = JSON.parse(localStorage.getItem(key) || '[]');
          
          // Mock customer data for localStorage portfolios
          const mockCustomer = {
            id: customerId,
            name: `User ${customerId.slice(0, 8)}`,
            email: `user${customerId.slice(0, 8)}@example.com`,
            balance: 10000
          };

          portfolioData.forEach((asset: any) => {
            portfolios.push({
              ...asset,
              customers: mockCustomer
            });
          });
        }
      }
      
      return portfolios;
    } catch (error) {
      console.error("Exception loading admin data from localStorage:", error);
      return [];
    }
  }


  // Get portfolio summary by customer (for admin dashboard)
  async getCustomerPortfolioSummary(): Promise<any[]> {
    try {
      const { data, error } = await supabase
        .from("customers")
        .select(`
          id,
          name,
          email,
          balance,
          created_at,
          customer_portfolios (
            symbol,
            name,
            quantity,
            average_price,
            total_cost
          )
        `)
        .order("created_at", { ascending: false });

      if (!error && data) {
        // Calculate portfolio totals for each customer
        return data.map(customer => {
          const portfolioItems = customer.customer_portfolios || [];
          const totalPortfolioValue = portfolioItems.reduce((sum: number, item: any) => {
            return sum + item.total_cost;
          }, 0);

          return {
            ...customer,
            portfolio_count: portfolioItems.length,
            total_portfolio_value: totalPortfolioValue,
            portfolio_items: portfolioItems,
          };
        });
      }

      // Fallback to localStorage
      console.log("Database summary query failed, falling back to localStorage");
      return this.getCustomerPortfolioSummaryLocalStorage();

    } catch (error) {
      console.error("Exception fetching portfolio summary, falling back to localStorage:", error);
      return this.getCustomerPortfolioSummaryLocalStorage();
    }
  }

  // LocalStorage fallback for portfolio summary
  private getCustomerPortfolioSummaryLocalStorage(): any[] {
    try {
      const customerSummaries: any[] = [];
      const customerMap = new Map();
      
      // Get all localStorage keys that start with 'portfolio_'
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('portfolio_')) {
          const customerId = key.replace('portfolio_', '');
          const portfolioData = JSON.parse(localStorage.getItem(key) || '[]');
          
          // Mock customer data
          const customer = {
            id: customerId,
            name: `User ${customerId.slice(0, 8)}`,
            email: `user${customerId.slice(0, 8)}@example.com`,
            balance: 10000,
            created_at: new Date().toISOString(),
          };

          // Calculate portfolio totals
          const totalPortfolioValue = portfolioData.reduce((sum: number, asset: any) => {
            return sum + asset.totalCost;
          }, 0);

          customerSummaries.push({
            ...customer,
            portfolio_count: portfolioData.length,
            total_portfolio_value: totalPortfolioValue,
            portfolio_items: portfolioData,
          });
        }
      }
      
      return customerSummaries;
    } catch (error) {
      console.error("Exception loading summary from localStorage:", error);
      return [];
    }
  }
}

export const portfolioService = PortfolioService.getInstance();
