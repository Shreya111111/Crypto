



import { supabase } from "./supabase";
import type { Customer, Withdrawal } from "./supabase";
import { portfolioService } from "./portfolioService";
import type { CryptoPrice } from "./cryptoService";

// Portfolio interfaces
export interface CustomerPortfolio {
  id: string;
  customer_id: string;
  symbol: string;
  name: string;
  quantity: number;
  average_price: number;
  total_cost: number;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface PortfolioItem {
  symbol: string;
  name: string;
  quantity: number;
  averagePrice: number;
  totalCost: number;
  image?: string;
}

export interface AuditLog {
  id: string;
  admin_id?: string;
  customer_id?: string;
  action_type: string;
  details: any;
  created_at: string;
}

// Removed notificationService import - using simple KYC status check instead

export const adminService = {
  // -------- Customers ----------
  getAllCustomers: async (): Promise<Customer[]> => {
    try {
      const { data, error } = await supabase
        .from("customers")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("getAllCustomers error", error);
        return [];
      }
      
      // Ensure we return an array, not a stringified JSON
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getAllCustomers exception:", err);
      return [];
    }
  },

  searchCustomers: async (term: string): Promise<Customer[]> => {
    try {
      const { data, error } = await supabase
        .from("customers")
        .select("*")
        .or(
          `name.ilike.%${term}%,email.ilike.%${term}%,mobile.ilike.%${term}%`
        );

      if (error) {
        console.error("searchCustomers error", error);
        return [];
      }
      
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("searchCustomers exception:", err);
      return [];
    }
  },

  updateBalance: async (
    customerId: string,
    amount: number,
    action: "add" | "subtract"
  ): Promise<boolean> => {
    try {
      const op = action === "add" ? "+" : "-";
      const { error } = await supabase.rpc("update_customer_balance", {
        p_customer_id: customerId,
        p_amount: amount,
        p_operation: op,
      });
      
      if (error) {
        console.error("updateBalance error", error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error("updateBalance exception:", err);
      return false;
    }
  },

  deleteCustomer: async (customerId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("customers")
        .delete()
        .eq("id", customerId);
      
      if (error) {
        console.error("deleteCustomer error", error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error("deleteCustomer exception:", err);
      return false;
    }
  },



  updateCustomerKYCStatus: async (
    customerId: string,
    status: "pending" | "approved" | "rejected"
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("customers")
        .update({ kyc_status: status })
        .eq("id", customerId);

      if (error) {
        console.error("updateCustomerKYCStatus error", error);
        return false;
      }

      // Note: Customers will see KYC status change via KYCStatusBanner component
      // No notification creation needed - simple solution
      
      return true;
    } catch (err) {
      console.error("updateCustomerKYCStatus exception:", err);
      return false;
    }
  },

  // -------- Withdrawals ----------
  getPendingWithdrawals: async (): Promise<Withdrawal[]> => {
    try {
      const { data, error } = await supabase
        .from("withdrawals")
        .select("*, customers:customer_id(id,name,email,mobile)")
        .eq("status", "pending")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("getPendingWithdrawals error", error);
        return [];
      }
      
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getPendingWithdrawals exception:", err);
      return [];
    }
  },


  updateWithdrawalStatus: async (
    id: string,
    status: "approved" | "rejected"
  ): Promise<boolean> => {
    try {
      // First get the withdrawal details to get customer_id
      const { data: withdrawal, error: fetchError } = await supabase
        .from("withdrawals")
        .select("customer_id, amount")
        .eq("id", id)
        .single();

      if (fetchError) {
        console.error("Error fetching withdrawal details:", fetchError);
        return false;
      }

      const { error } = await supabase
        .from("withdrawals")
        .update({
          status,
          processed_at: new Date().toISOString(),
        })
        .eq("id", id);


      if (error) {
        console.error("updateWithdrawalStatus error", error);
        return false;
      }

      // Note: No notification creation needed - simple solution
      // Customers can check withdrawal status in their account
      
      return true;
    } catch (err) {
      console.error("updateWithdrawalStatus exception:", err);
      return false;
    }
  },

  // -------- KYC Requests ----------
  getKYCRequests: async () => {
    try {
      const { data, error } = await supabase
        .from("kyc_requests")
        .select("*, customers:customer_id(id,name,email)")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("getKYCRequests error", error);
        return [];
      }
      
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getKYCRequests exception:", err);
      return [];
    }
  },

  updateKYCRequest: async (
    id: string,
    status: "approved" | "rejected"
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("kyc_requests")
        .update({ status })
        .eq("id", id);

      if (error) {
        console.error("updateKYCRequest error", error);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error("updateKYCRequest exception:", err);
      return false;
    }
  },


  // -------- Dashboard Stats ----------
  getDashboardStats: async () => {
    try {
      // Get total customers
      const { count: totalCustomers } = await supabase
        .from("customers")
        .select("*", { count: "exact", head: true });

      // Get pending withdrawals count
      const { count: pendingWithdrawals } = await supabase
        .from("withdrawals")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending");

      // Get pending KYC requests count
      const { count: pendingKYC } = await supabase
        .from("kyc_requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending");

      // Get total balance across all customers
      const { data: customers } = await supabase
        .from("customers")
        .select("balance");

      const totalBalance = customers?.reduce((sum, c) => sum + (c.balance || 0), 0) || 0;

      return {
        totalCustomers: totalCustomers || 0,
        pendingWithdrawals: pendingWithdrawals || 0,
        pendingKYC: pendingKYC || 0,
        totalBalance,
      };
    } catch (err) {
      console.error("getDashboardStats exception:", err);
      return {
        totalCustomers: 0,
        pendingWithdrawals: 0,
        pendingKYC: 0,
        totalBalance: 0,
      };
    }
  },

  // -------- Portfolio Management ----------
  getCustomerPortfolio: async (customerId: string): Promise<CustomerPortfolio[]> => {
    try {
      const { data, error } = await supabase.rpc("get_customer_portfolio", {
        p_customer_id: customerId,
      });

      if (error) {
        console.error("getCustomerPortfolio error", error);
        return [];
      }

      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getCustomerPortfolio exception:", err);
      return [];
    }
  },

  addPortfolioItem: async (
    customerId: string,
    symbol: string,
    name: string,
    quantity: number,
    averagePrice: number,
    imageUrl?: string
  ): Promise<boolean> => {
    try {
      const { error } = await supabase.rpc("add_portfolio_item", {
        p_customer_id: customerId,
        p_symbol: symbol,
        p_name: name,
        p_quantity: quantity,
        p_average_price: averagePrice,
        p_image_url: imageUrl || null,
      });

      if (error) {
        console.error("addPortfolioItem error", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("addPortfolioItem exception:", err);
      return false;
    }
  },

  updatePortfolioItem: async (
    customerId: string,
    symbol: string,
    newQuantity: number,
    newAveragePrice: number
  ): Promise<boolean> => {
    try {
      const { error } = await supabase.rpc("update_portfolio_item", {
        p_customer_id: customerId,
        p_symbol: symbol,
        p_new_quantity: newQuantity,
        p_new_average_price: newAveragePrice,
      });

      if (error) {
        console.error("updatePortfolioItem error", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("updatePortfolioItem exception:", err);
      return false;
    }
  },

  removePortfolioItem: async (
    customerId: string,
    symbol: string,
    removeQuantity: number
  ): Promise<boolean> => {
    try {
      const { error } = await supabase.rpc("remove_portfolio_item", {
        p_customer_id: customerId,
        p_symbol: symbol,
        p_remove_quantity: removeQuantity,
      });

      if (error) {
        console.error("removePortfolioItem error", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("removePortfolioItem exception:", err);
      return false;
    }
  },

  // Enhanced balance update with admin ID and reason
  updateBalanceWithAudit: async (
    customerId: string,
    amount: number,
    operation: "add" | "subtract",
    adminId: string,
    reason?: string
  ): Promise<boolean> => {
    try {
      const op = operation === "add" ? "+" : "-";
      const { error } = await supabase.rpc("update_customer_balance", {
        p_customer_id: customerId,
        p_amount: amount,
        p_operation: op,
        p_admin_id: adminId,
        p_reason: reason || null,
      });

      if (error) {
        console.error("updateBalanceWithAudit error", error);
        return false;
      }

      // Try to reflect this change in the customer's portfolio as USDT (stablecoin)
      try {
        const usdt: CryptoPrice = {
          id: 'tether',
          symbol: 'USDT',
          name: 'Tether',
          price: '$1.00',
          change: '0%',
          volume: '$0',
          marketCap: '$0',
          positive: true,
          image: 'https://assets.coingecko.com/coins/images/325/large/Tether-logo.png'
        };

        if (operation === 'add') {
          await portfolioService.addToPortfolio(customerId, usdt, amount, amount);
        } else {
          // For subtract, remove USDT quantity equal to the USD amount
          await portfolioService.removeFromPortfolio(customerId, usdt.symbol, amount);
        }
      } catch (pfErr) {
        console.error('Portfolio update after balance change failed:', pfErr);
      }

      return true;
    } catch (err) {
      console.error("updateBalanceWithAudit exception:", err);
      return false;
    }
  },

  // Get audit logs for a customer
  getCustomerAuditLogs: async (customerId: string): Promise<AuditLog[]> => {
    try {
      const { data, error } = await supabase
        .from("admin_audit_log")
        .select("*")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("getCustomerAuditLogs error", error);
        return [];
      }

      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getCustomerAuditLogs exception:", err);
      return [];
    }
  },

  // Get all audit logs (for admin dashboard)
  getAllAuditLogs: async (limit: number = 100): Promise<AuditLog[]> => {
    try {
      const { data, error } = await supabase
        .from("admin_audit_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) {
        console.error("getAllAuditLogs error", error);
        return [];
      }

      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getAllAuditLogs exception:", err);
      return [];
    }
  },
};
