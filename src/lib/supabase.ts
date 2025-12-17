import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


// Auth helpers
export const auth = supabase.auth;

// Types
export interface Customer {
  id: string;
  name: string;
  email: string;
  mobile: string | null;
  balance: number;
  kyc_status: 'pending' | 'approved' | 'rejected';
  kyc_documents: any;
  status: 'active' | 'suspended';
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  customer_id: string;
  type: string;
  amount: number;
  crypto: string;
  status: string;
  created_at: string;
}

export interface Notification {
  id: string;
  customer_id: string;
  title: string;
  message: string;
  type: 'kyc_approved' | 'kyc_rejected' | 'withdrawal_approved' | 'withdrawal_rejected' | 'general';
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

export interface KYCRequest {
  id: string;
  customer_id: string;
  documents: any;
  status: 'pending' | 'approved' | 'rejected';
  submitted_at: string;
  processed_at: string | null;
  notes: string | null;
}


export interface Withdrawal {
  id: string;
  customer_id: string;
  amount: number;
  crypto: string;
  method: 'bank_transfer' | 'crypto' | 'paypal' | 'other';
  wallet_address: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  processed_at: string | null;

  // 🔥 Added relation so UI can read withdrawal.customers.name
  customers?: {
    id: string;
    name: string;
    email: string;
    mobile: string | null;
  };
}
