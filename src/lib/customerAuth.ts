import { supabase } from './supabase';

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  mobile: string | null;
  balance: number;
  kyc_status: string;
  status: string;
  email_verified: boolean;
}

export const customerAuth = {
  // Sign up new customer
  async signup(name: string, email: string, password: string, mobile?: string) {
    try {
      const { data: existingUser } = await supabase
        .from('customers')
        .select('id')
        .eq('email', email)
        .single();

      if (existingUser) throw new Error('Email already registered');

      const { data, error } = await supabase
        .from('customers')
        .insert([
          {
            name,
            email,
            mobile: mobile || null,
            password_hash: password,
            balance: 0,
            kyc_status: 'pending',
            status: 'active',
            email_verified: true
          }
        ])
        .select()
        .single();

      if (error) throw error;

      const newUser: CustomerUser = {
        id: data.id,
        name: data.name,
        email: data.email,
        mobile: data.mobile,
        balance: data.balance,
        kyc_status: data.kyc_status,
        status: data.status,
        email_verified: data.email_verified
      };

      // 🔥 Save customer to localStorage after signup
      localStorage.setItem("customerUser", JSON.stringify(newUser));

      return newUser;
    } catch (error: any) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  // Login customer
  async login(email: string, password: string): Promise<CustomerUser | null> {
    try {
      const { data: customer, error } = await supabase
        .from('customers')
        .select('*')
        .eq('email', email)
        .single();

      if (error || !customer) throw new Error('Invalid email or password');
      if (customer.status !== 'active') throw new Error('Account is suspended. Please contact support.');
      if (password !== customer.password_hash) throw new Error('Invalid email or password');

      const loggedInUser: CustomerUser = {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        mobile: customer.mobile,
        balance: customer.balance,
        kyc_status: customer.kyc_status,
        status: customer.status,
        email_verified: customer.email_verified
      };

      // 🔥 Save customer to localStorage after login
      localStorage.setItem("customerUser", JSON.stringify(loggedInUser));

      return loggedInUser;
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Get customer by ID
  async getCustomer(customerId: string) {
    try {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .eq('id', customerId)
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Get customer error:', error);
      return null;
    }
  },

  // Update customer profile
  async updateProfile(customerId: string, updates: Partial<CustomerUser>) {
    try {
      const { data, error } = await supabase
        .from('customers')
        .update(updates)
        .eq('id', customerId)
        .select()
        .single();

      if (error) throw error;

      // 🔥 Update stored localStorage data after profile update
      localStorage.setItem("customerUser", JSON.stringify(data));

      return data;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }
};
