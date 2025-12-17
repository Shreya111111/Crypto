-- Create RPC functions for portfolio management

-- Function to get customer's portfolio
CREATE OR REPLACE FUNCTION get_customer_portfolio(p_customer_id UUID)
RETURNS TABLE(
  id UUID,
  customer_id UUID,
  symbol VARCHAR(20),
  name VARCHAR(100),
  quantity DECIMAL(20, 8),
  average_price DECIMAL(20, 8),
  total_cost DECIMAL(20, 2),
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    cp.id,
    cp.customer_id,
    cp.symbol,
    cp.name,
    cp.quantity,
    cp.average_price,
    cp.total_cost,
    cp.image_url,
    cp.created_at,
    cp.updated_at
  FROM customer_portfolios cp
  WHERE cp.customer_id = p_customer_id
    AND cp.quantity > 0  -- Only return assets with quantity > 0
  ORDER BY cp.total_cost DESC; -- Order by total value (highest first)
END;
$$;

-- Function to add or update portfolio item
CREATE OR REPLACE FUNCTION add_portfolio_item(
  p_customer_id UUID,
  p_symbol VARCHAR(20),
  p_name VARCHAR(100),
  p_quantity DECIMAL(20, 8),
  p_average_price DECIMAL(20, 8),
  p_image_url TEXT DEFAULT NULL
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_total_cost DECIMAL(20, 2);
BEGIN
  -- Calculate total cost
  v_total_cost := p_quantity * p_average_price;
  
  -- Insert or update portfolio item
  INSERT INTO customer_portfolios (
    customer_id, 
    symbol, 
    name, 
    quantity, 
    average_price, 
    total_cost,
    image_url
  ) VALUES (
    p_customer_id,
    p_symbol,
    p_name,
    p_quantity,
    p_average_price,
    v_total_cost,
    p_image_url
  )
  ON CONFLICT (customer_id, symbol)
  DO UPDATE SET
    quantity = customer_portfolios.quantity + p_quantity,
    total_cost = customer_portfolios.total_cost + v_total_cost,
    average_price = (customer_portfolios.total_cost + v_total_cost) / (customer_portfolios.quantity + p_quantity),
    image_url = COALESCE(p_image_url, customer_portfolios.image_url),
    updated_at = NOW();
    
  -- Log admin action
  INSERT INTO admin_audit_log (
    action_type,
    customer_id,
    details
  ) VALUES (
    'portfolio_add',
    p_customer_id,
    json_build_object(
      'symbol', p_symbol,
      'name', p_name,
      'quantity', p_quantity,
      'average_price', p_average_price,
      'total_cost', v_total_cost
    )
  );
  
  RETURN TRUE;
END;
$$;

-- Function to update portfolio item quantity and price
CREATE OR REPLACE FUNCTION update_portfolio_item(
  p_customer_id UUID,
  p_symbol VARCHAR(20),
  p_new_quantity DECIMAL(20, 8),
  p_new_average_price DECIMAL(20, 8)
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_total_cost DECIMAL(20, 2);
BEGIN
  v_total_cost := p_new_quantity * p_new_average_price;
  
  UPDATE customer_portfolios SET
    quantity = p_new_quantity,
    average_price = p_new_average_price,
    total_cost = v_total_cost,
    updated_at = NOW()
  WHERE customer_id = p_customer_id AND symbol = p_symbol;
  
  -- Log admin action
  INSERT INTO admin_audit_log (
    action_type,
    customer_id,
    details
  ) VALUES (
    'portfolio_update',
    p_customer_id,
    json_build_object(
      'symbol', p_symbol,
      'new_quantity', p_new_quantity,
      'new_average_price', p_new_average_price,
      'new_total_cost', v_total_cost
    )
  );
  
  RETURN TRUE;
END;
$$;

-- Function to remove portfolio item or decrease quantity
CREATE OR REPLACE FUNCTION remove_portfolio_item(
  p_customer_id UUID,
  p_symbol VARCHAR(20),
  p_remove_quantity DECIMAL(20, 8)
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_current_quantity DECIMAL(20, 8);
  v_remaining_quantity DECIMAL(20, 8);
  v_remove_cost DECIMAL(20, 2);
  v_average_price DECIMAL(20, 8);
BEGIN
  -- Get current portfolio item details
  SELECT quantity, average_price
  INTO v_current_quantity, v_average_price
  FROM customer_portfolios
  WHERE customer_id = p_customer_id AND symbol = p_symbol;
  
  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;
  
  v_remove_cost := p_remove_quantity * v_average_price;
  
  -- Calculate remaining quantity
  v_remaining_quantity := v_current_quantity - p_remove_quantity;
  
  IF v_remaining_quantity <= 0 THEN
    -- Remove the entire entry
    DELETE FROM customer_portfolios
    WHERE customer_id = p_customer_id AND symbol = p_symbol;
    
    -- Log admin action for complete removal
    INSERT INTO admin_audit_log (
      action_type,
      customer_id,
      details
    ) VALUES (
      'portfolio_remove',
      p_customer_id,
      json_build_object(
        'symbol', p_symbol,
        'removed_quantity', v_current_quantity,
        'remove_cost', v_remove_cost,
        'action', 'complete_removal'
      )
    );
  ELSE
    -- Update the entry with remaining quantity
    UPDATE customer_portfolios SET
      quantity = v_remaining_quantity,
      total_cost = v_remaining_quantity * v_average_price,
      updated_at = NOW()
    WHERE customer_id = p_customer_id AND symbol = p_symbol;
    
    -- Log admin action for partial removal
    INSERT INTO admin_audit_log (
      action_type,
      customer_id,
      details
    ) VALUES (
      'portfolio_remove',
      p_customer_id,
      json_build_object(
        'symbol', p_symbol,
        'removed_quantity', p_remove_quantity,
        'remaining_quantity', v_remaining_quantity,
        'remove_cost', v_remove_cost,
        'action', 'partial_removal'
      )
    );
  END IF;
  
  RETURN TRUE;
END;
$$;

-- Enhanced balance update function with audit logging
CREATE OR REPLACE FUNCTION update_customer_balance(
  p_customer_id UUID,
  p_amount DECIMAL(20, 2),
  p_operation VARCHAR(1), -- '+' or '-'
  p_admin_id UUID DEFAULT NULL,
  p_reason TEXT DEFAULT NULL
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_new_balance DECIMAL(20, 2);
  v_current_balance DECIMAL(20, 2);
BEGIN
  -- Get current balance
  SELECT balance INTO v_current_balance
  FROM customers
  WHERE id = p_customer_id;
  
  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;
  
  -- Calculate new balance
  IF p_operation = '+' THEN
    v_new_balance := v_current_balance + p_amount;
  ELSIF p_operation = '-' THEN
    v_new_balance := v_current_balance - p_amount;
  ELSE
    RAISE EXCEPTION 'Invalid operation. Use + or -';
  END IF;
  
  -- Ensure balance doesn't go negative
  IF v_new_balance < 0 THEN
    RAISE EXCEPTION 'Insufficient balance. Current: %, Requested: %', v_current_balance, p_amount;
  END IF;
  
  -- Update balance
  UPDATE customers SET
    balance = v_new_balance,
    updated_at = NOW()
  WHERE id = p_customer_id;
  
  -- Log admin action
  INSERT INTO admin_audit_log (
    action_type,
    admin_id,
    customer_id,
    details
  ) VALUES (
    'balance_update',
    p_admin_id,
    p_customer_id,
    json_build_object(
      'amount', p_amount,
      'operation', p_operation,
      'old_balance', v_current_balance,
      'new_balance', v_new_balance,
      'reason', p_reason
    )
  );
  
  RETURN TRUE;
END;
$$;
