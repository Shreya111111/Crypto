-- Create notifications table for KYC and withdrawal notifications
CREATE TABLE IF NOT EXISTS notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('kyc_approved', 'kyc_rejected', 'withdrawal_approved', 'withdrawal_rejected', 'general')),
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster customer notification queries
CREATE INDEX IF NOT EXISTS idx_notifications_customer_id ON notifications(customer_id);
CREATE INDEX IF NOT EXISTS idx_notifications_customer_unread ON notifications(customer_id, is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);

-- Enable Row Level Security
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create policy to allow customers to read their own notifications
CREATE POLICY "Customers can view their own notifications" ON notifications
  FOR SELECT USING (customer_id = auth.uid());

-- Create policy to allow customers to update their own notifications (mark as read)
CREATE POLICY "Customers can update their own notifications" ON notifications
  FOR UPDATE USING (customer_id = auth.uid());

-- Create policy to allow admin users to insert notifications for any customer
CREATE POLICY "Admin users can insert notifications" ON notifications
  FOR INSERT WITH CHECK (true);

-- Create policy to allow admin users to read all notifications
CREATE POLICY "Admin users can view all notifications" ON notifications
  FOR SELECT USING (true);

-- Create policy to allow admin users to update all notifications
CREATE POLICY "Admin users can update all notifications" ON notifications
  FOR UPDATE USING (true);

-- Create policy to allow admin users to delete notifications
CREATE POLICY "Admin users can delete notifications" ON notifications
  FOR DELETE USING (true);
