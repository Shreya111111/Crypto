# Database Error Fix: Missing Notifications Table

## 🔍 Problem Analysis

**Error Message:**

```
notificationService.ts:57 getCustomerNotifications error: {code: 'PGRST205', details: null, hint: "Perhaps you meant the table 'public.transactions'", message: "Could not find the table 'public.notifications' in the schema cache"}
```

**Root Cause:** The `notifications` table doesn't exist in your Supabase database, but the code is trying to query it.

## ✅ Solution Implemented

### 1. Database Schema Update

- **File Created:** `migrations/20240101000000_create_notifications_table.sql`
- **Contents:** Complete SQL to create the notifications table with proper structure, indexes, and Row Level Security policies

### 2. TypeScript Interface Update

- **File Modified:** `src/lib/supabase.ts`
- **Changes:** Added `Notification` and `KYCRequest` interfaces for type safety

### 3. Service Layer Cleanup

- **File Modified:** `src/lib/notificationService.ts`
- **Changes:** Updated to use the centralized Notification interface from supabase.ts

### 4. Migration Helper

- **File Created:** `scripts/migrate-notifications.js`
- **Purpose:** Helper script to execute the migration

## 🚀 Migration Instructions

### Option 1: Execute SQL in Supabase Dashboard (Recommended)

1. **Go to Supabase Dashboard:**

   - Visit: https://supabase.com/dashboard
   - Select your project

2. **Open SQL Editor:**

   - Click on "SQL Editor" in the left sidebar

3. **Copy and Execute Migration:**

   ```bash
   cat migrations/20240101000000_create_notifications_table.sql
   ```

   Copy the entire content of the SQL file and paste it into the SQL editor, then click "Run".

### Option 2: Use Supabase CLI (If installed)

```bash
# Navigate to project directory
cd binance-home-forge

# Execute migration
supabase db reset
# OR
supabase migration up
```

### Option 3: Use the Helper Script

```bash
# Make script executable
chmod +x scripts/migrate-notifications.js

# Run with environment variables
VITE_SUPABASE_URL=your_supabase_url SUPABASE_SERVICE_ROLE_KEY=your_service_key node scripts/migrate-notifications.js
```

## 📋 What the Migration Creates

The SQL migration will create:

### Table Structure

```sql
CREATE TABLE notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('kyc_approved', 'kyc_rejected', 'withdrawal_approved', 'withdrawal_rejected', 'general')),
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Indexes for Performance

- `idx_notifications_customer_id` - For customer lookups
- `idx_notifications_customer_unread` - For unread notifications per customer
- `idx_notifications_created_at` - For sorting by creation time

### Row Level Security Policies

- Customers can view their own notifications
- Customers can update their own notifications (mark as read)
- Admin users can perform all operations

## 🔧 Files Modified

| File                                                       | Purpose               | Status     |
| ---------------------------------------------------------- | --------------------- | ---------- |
| `migrations/20240101000000_create_notifications_table.sql` | Database schema       | ✅ Created |
| `src/lib/supabase.ts`                                      | TypeScript interfaces | ✅ Updated |
| `src/lib/notificationService.ts`                           | Service layer         | ✅ Updated |
| `scripts/migrate-notifications.js`                         | Migration helper      | ✅ Created |

## 🧪 Testing the Fix

After running the migration:

1. **Start the development server:**

   ```bash
   npm run dev
   ```

2. **Visit Dashboard:**

   - Go to: http://localhost:5173/dashboard
   - Check browser console for any errors

3. **Test Admin Flow:**
   - Go to Admin Dashboard: http://localhost:5173/admin
   - Approve a KYC request
   - Check if user receives notification

## 🚨 Important Notes

### Environment Variables Required

Make sure these are set in your environment:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (for admin operations)

### Database Permissions

The migration creates proper RLS policies, but ensure:

- Your service role key has admin privileges
- The customers table exists (referenced by foreign key)

## 🔄 Rollback (If Needed)

To rollback the migration:

```sql
DROP TABLE IF EXISTS notifications;
```

## 🎯 Expected Result

After successful migration:

- ✅ No more "PGRST205" errors
- ✅ NotificationBanner component works correctly
- ✅ KYC approval notifications appear for users
- ✅ Admin can manage notifications properly

The notification system should now be fully functional!
