#!/usr/bin/env node

import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get environment variables
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables:');
  console.error('   - VITE_SUPABASE_URL');
  console.error('   - SUPABASE_SERVICE_ROLE_KEY');
  console.error('');
  console.error('Please set these environment variables and try again.');
  process.exit(1);
}

// Create Supabase client with service role key for admin operations
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runMigration() {
  console.log('🚀 Starting notifications table migration...');
  
  try {
    // Read the migration SQL file
    const migrationPath = path.join(__dirname, '../migrations/20240101000000_create_notifications_table.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');
    
    console.log('📄 Migration SQL loaded successfully');
    
    // Execute the migration SQL
    // Note: For production, you should use Supabase CLI or dashboard to run migrations
    // This script provides the SQL that needs to be executed
    
    console.log('\n📋 Migration SQL to execute:');
    console.log('='.repeat(50));
    console.log(sql);
    console.log('='.repeat(50));
    
    // For this demo, we'll try to create a test notification to verify the table works
    // This will fail if the table doesn't exist, but if it works, the migration was successful
    console.log('\n🔍 Testing table creation...');
    
    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('id')
        .limit(1);
        
      if (error && error.code === 'PGRST205') {
        console.log('❌ Notifications table does not exist yet.');
        console.log('Please execute the migration SQL above in your Supabase dashboard or via CLI.');
        return;
      }
      
      console.log('✅ Notifications table exists and is accessible!');
      
    } catch (testError) {
      console.log('❌ Error testing table:', testError.message);
      console.log('Please execute the migration SQL above in your Supabase dashboard or via CLI.');
    }
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
}

// Instructions for manual execution
console.log('🔧 Migration Instructions:');
console.log('1. Copy the SQL from the migration file:');
console.log('   cat migrations/20240101000000_create_notifications_table.sql');
console.log('');
console.log('2. Paste and execute it in your Supabase dashboard:');
console.log('   - Go to: https://supabase.com/dashboard');
console.log('   - Select your project');
console.log('   - Go to SQL Editor');
console.log('   - Paste and run the SQL');
console.log('');
console.log('3. Or use Supabase CLI:');
console.log('   supabase db reset');
console.log('');
console.log('Running migration test...\n');

runMigration();
