-- Create customer portfolios table to store crypto holdings per user
CREATE TABLE customer_portfolios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  symbol VARCHAR(20) NOT NULL, -- e.g., BTC, ETH, ADA
  name VARCHAR(100) NOT NULL, -- e.g., Bitcoin, Ethereum, Cardano
  quantity DECIMAL(20, 8) NOT NULL DEFAULT 0,
  average_price DECIMAL(20, 8) NOT NULL DEFAULT 0,
  total_cost DECIMAL(20, 2) NOT NULL DEFAULT 0,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Ensure one entry per customer per crypto symbol
  UNIQUE(customer_id, symbol)
);

-- Create index for faster queries
CREATE INDEX idx_customer_portfolios_customer_id ON customer_portfolios(customer_id);
CREATE INDEX idx_customer_portfolios_symbol ON customer_portfolios(symbol);

-- Create audit log for admin actions
CREATE TABLE admin_audit_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id UUID, -- Admin user who performed the action
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  action_type VARCHAR(50) NOT NULL, -- 'balance_update', 'portfolio_add', 'portfolio_update', 'portfolio_remove'
  details JSONB NOT NULL, -- Store action details
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for audit log queries
CREATE INDEX idx_admin_audit_log_customer_id ON admin_audit_log(customer_id);
CREATE INDEX idx_admin_audit_log_action_type ON admin_audit_log(action_type);
CREATE INDEX idx_admin_audit_log_created_at ON admin_audit_log(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE customer_portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_audit_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies for customer_portfolios (admins can manage all)
CREATE POLICY "Admins can manage all portfolios" ON customer_portfolios
  FOR ALL USING (true);

-- RLS Policies for admin_audit_log (admins can read all)
CREATE POLICY "Admins can read all audit logs" ON admin_audit_log
  FOR SELECT USING (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for customer_portfolios updated_at
CREATE TRIGGER update_customer_portfolios_updated_at 
  BEFORE UPDATE ON customer_portfolios 
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
