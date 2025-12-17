import { supabase, Customer } from './supabase';
import { toast } from '@/hooks/use-toast';

// Migrate a single auth user to the "customers" table
export const migrateSpecificUser = async (userId: string) => {
  try {
    // Fetch the auth user
    const { data: authUserData, error: authError } = await supabase.auth.admin.getUserById(userId);
    if (authError || !authUserData.user) throw authError || new Error('User not found');

    const authUser = authUserData.user;

    // Check if customer already exists
    const { data: existingCustomer } = await supabase
      .from('customers')
      .select('id')
      .eq('id', authUser.id)
      .single();

    if (existingCustomer) {
      return { success: false, message: 'User already exists in customers table' };
    }

    // Insert into customers
    const { error: insertError } = await supabase.from('customers').insert({
      id: authUser.id,
      name: authUser.user_metadata?.name || 'Unnamed User',
      email: authUser.email || '',
      mobile: authUser.user_metadata?.phone || null,
      balance: 0,
      kyc_status: 'pending',
      kyc_documents: {},
      status: 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    if (insertError) throw insertError;

    return { success: true, message: 'User migrated successfully' };
  } catch (error: any) {
    console.error('Migration failed:', error);
    return { success: false, message: error.message || 'Migration failed' };
  }
};

// Migrate all auth users to "customers" table if they don’t exist
export const migrateAllAuthUsers = async () => {
  try {
    // Fetch all users from Supabase Auth
    const { data: authUsers, error: authError } = await supabase.auth.admin.listUsers();
    if (authError || !authUsers) throw authError || new Error('Failed to fetch auth users');

    let migratedCount = 0;

    // Type for each user
    interface AuthUser {
      id: string;
      email: string | null;
      user_metadata?: { name?: string; phone?: string };
    }

    for (const user of authUsers.users) {
      // Check if user already exists in customers
      const { data: existingCustomer } = await supabase
        .from('customers')
        .select('id')
        .eq('id', user.id)
        .single();

      if (!existingCustomer) {
        // Insert new customer
        const { error: insertError } = await supabase.from('customers').insert({
          id: user.id,
          name: user.user_metadata?.name || 'Unnamed User',
          email: user.email || '',
          mobile: user.user_metadata?.phone || null,
          balance: 0,
          kyc_status: 'pending',
          kyc_documents: {},
          status: 'active',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

        if (!insertError) migratedCount++;
      }
    }

    return { success: true, message: `${migratedCount} user(s) migrated` };
  } catch (error: any) {
    console.error('Migration failed:', error);
    return { success: false, message: error.message || 'Migration failed' };
  }
};
