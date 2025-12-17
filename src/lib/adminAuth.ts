import { supabase } from './supabase';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export const adminAuth = {
  // Login (simplified - no bcrypt for now)
  async login(email: string, password: string): Promise<AdminUser | null> {
    try {
      const { data: admin, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('email', email)
        .single();

      if (error || !admin) {
        throw new Error('Invalid credentials');
      }

      // Simple password check (for development)
      // In production, use proper bcrypt hashing
      if (password !== admin.password_hash) {
        throw new Error('Invalid credentials');
      }

      // Update last login
      await supabase
        .from('admin_users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', admin.id);

      return {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      };
    } catch (error) {
      console.error('Login error:', error);
      return null;
    }
  }
};