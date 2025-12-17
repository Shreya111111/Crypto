import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { adminService } from '@/lib/adminService';
import { portfolioService } from '@/lib/portfolioService';
import { cryptoService } from '@/lib/cryptoService';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { toast } from 'sonner';
import type { Customer } from '@/lib/supabase';

interface EditBalanceModalProps {
  customer: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBalanceUpdated: () => void;
}

export function EditBalanceModal({ customer, open, onOpenChange, onBalanceUpdated }: EditBalanceModalProps) {
  const { admin } = useAdminAuth();
  const [amount, setAmount] = useState('');
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [cryptos, setCryptos] = useState<any[]>([]);
  const [cryptoLoading, setCryptoLoading] = useState(false);
  const [selectedCoin, setSelectedCoin] = useState<string | null>(null);
  const [sliderValue, setSliderValue] = useState<number>(0);

  const currencyFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
  const priceFmt = (v: number | string | undefined) => {
    if (v == null) return '-';
    const n = typeof v === 'string' ? Number(String(v).replace(/[$,]/g, '')) : Number(v);
    if (Number.isNaN(n)) return '-';
    if (n >= 1) return currencyFmt.format(n);
    return n.toPrecision(6).replace(/\.?0+$/,'');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customer || !admin) {
      toast.error('Missing customer or admin information');
      return;
    }

    const numericAmount = parseFloat(amount);
    if (!numericAmount || numericAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    // If changing cash balance require reason, crypto updates don't need reason
    if (!selectedCoin && !reason.trim()) {
      toast.error('Please provide a reason for the balance change');
      return;
    }

    try {
      setLoading(true);

      if (!selectedCoin) {
        const success = await adminService.updateBalanceWithAudit(
          customer.id,
          numericAmount,
          operation,
          admin.id,
          reason.trim()
        );

        if (success) {
          toast.success(`Balance ${operation === 'add' ? 'increased' : 'decreased'} by $${numericAmount.toLocaleString()}`);
          onBalanceUpdated();
          onOpenChange(false);
          resetForm();
        } else {
          toast.error('Failed to update balance');
        }
      } else {
        // Crypto update: amount is quantity
        const coin = cryptos.find(c => c.symbol === selectedCoin || c.id === selectedCoin);
        const qty = numericAmount;
        if (!coin) {
          toast.error('Selected coin not found');
          return;
        }

        // parse price from formatted string if necessary
        let priceNum = 0;
        if (coin.price) {
          priceNum = parseFloat(String(coin.price).replace(/[$,]/g, '')) || 0;
        } else if (coin.current_price) {
          priceNum = Number(coin.current_price) || 0;
        }

        const totalCost = qty * priceNum;

        try {
          const ok = await adminService.addPortfolioItem(
            customer.id,
            coin.symbol,
            coin.name,
            qty,
            priceNum,
            coin.image || undefined,
          );

          if (ok) {
            toast.success(`Added ${qty} ${coin.symbol} to ${customer.name}'s portfolio`);
            onBalanceUpdated();
            onOpenChange(false);
            resetForm();
          } else {
            // fallback to portfolioService which writes directly
            const fallback = await portfolioService.addToPortfolio(customer.id, coin, qty, totalCost);
            if (fallback) {
              toast.success(`(Fallback) Added ${qty} ${coin.symbol} to ${customer.name}'s portfolio`);
              onBalanceUpdated();
              onOpenChange(false);
              resetForm();
            } else {
              toast.error('Failed to add portfolio item');
            }
          }
        } catch (err) {
          console.error('Error adding portfolio item:', err);
          toast.error('Failed to add portfolio item');
        }
      }
    } catch (error) {
      console.error('Error updating balance:', error);
      toast.error('Failed to update balance');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setAmount('');
    setOperation('add');
    setReason('');
  };

  const handleClose = () => {
    if (!loading) {
      onOpenChange(false);
      resetForm();
    }
  };

  useEffect(() => {
    const loadCryptos = async () => {
      try {
        setCryptoLoading(true);
        const list = await cryptoService.getFormattedCryptos();
        setCryptos(list);
      } catch (err) {
        console.error('Error loading cryptos', err);
      } finally {
        setCryptoLoading(false);
      }
    };

    if (open) loadCryptos();
  }, [open]);

  const selectedCoinObj = cryptos.find(c => c.symbol === selectedCoin || c.id === selectedCoin);

  if (!customer) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Edit Balance - {customer.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Current Balance */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <Label className="text-sm font-medium text-gray-600">Current Balance</Label>
            <div className="text-2xl font-extrabold text-gray-800">{currencyFmt.format(customer.balance || 0)}</div>
            <div className="text-xs text-gray-500 mt-1">Customer ID: {customer.id}</div>
          </div>

          {/* Crypto Wallet - show target coins */}
          <div className="bg-white p-3 rounded-lg border">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium text-gray-600">Crypto Wallet — Available Coins</Label>
              <div className="text-xs text-gray-500">Live prices (approx)</div>
            </div>
            {cryptoLoading ? (
              <div className="text-sm text-gray-500">Loading coins...</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cryptos.slice(0, 8).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCoin(c.symbol || c.id);
                      // set a reasonable default slider/amount when selecting a coin
                      const defaultQty = 1;
                      setSliderValue(defaultQty);
                      setAmount(String(defaultQty));
                    }}
                    className={`flex items-center gap-3 p-3 rounded-lg border bg-white hover:shadow-sm transition-shadow text-left w-full ${selectedCoin === (c.symbol || c.id) ? 'ring-2 ring-blue-400 border-blue-300 bg-blue-50' : ''}`}
                  >
                    <img src={c.image} alt={c.symbol} className="w-8 h-8 rounded" />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-gray-800 uppercase">{c.symbol}</div>
                      <div className="text-xs text-gray-500">{c.name}</div>
                    </div>
                    <div className="text-sm font-medium text-gray-800">{priceFmt(c.price ?? c.current_price)}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Slider for crypto quantity (shown when a coin is selected) */}
          {selectedCoin && (
            <div className="bg-white p-3 rounded-lg border">
              <Label className="text-sm font-medium text-gray-600">Quantity for {selectedCoin}</Label>
              <div className="mt-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.0001}
                  value={sliderValue}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setSliderValue(v);
                    setAmount(String(v));
                  }}
                  className="w-full"
                />
                <div className="flex items-center justify-between mt-2">
                  <div className="text-sm text-gray-600">Selected quantity:</div>
                  <div className="text-sm font-medium text-gray-800">{sliderValue}</div>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {selectedCoinObj && (
              <div className="flex items-center gap-3 p-3 rounded-lg border bg-gray-50">
                <img src={selectedCoinObj.image} alt={selectedCoinObj.symbol} className="w-10 h-10 rounded" />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{selectedCoinObj.symbol} — {selectedCoinObj.name}</div>
                  <div className="text-sm text-gray-500">Price: {priceFmt(selectedCoinObj.price ?? selectedCoinObj.current_price)}</div>
                </div>
                <div className="text-sm font-semibold text-gray-800">{priceFmt(selectedCoinObj.price ?? selectedCoinObj.current_price)}</div>
              </div>
            )}
            {/* Amount / Quantity */}
            <div className="space-y-2">
              <Label htmlFor="amount">{selectedCoin ? 'Quantity' : 'Amount (USD)'}</Label>
              <Input
                id="amount"
                type="number"
                step={selectedCoin ? '0.0001' : '0.01'}
                min="0"
                placeholder={selectedCoin ? 'e.g. 0.5' : 'e.g. 100.00'}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={loading}
                required
              />
              {selectedCoin ? (
                <div className="text-xs text-gray-500">Enter the crypto quantity to add to the portfolio.</div>
              ) : (
                <div className="text-xs text-gray-500">Enter the USD amount to add or subtract from the cash balance.</div>
              )}
            </div>

            {/* Operation */}
            <div className="space-y-2">
              <Label>Operation</Label>
              <RadioGroup
                value={operation}
                onValueChange={(value) => setOperation(value as 'add' | 'subtract')}
                disabled={loading}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="add" id="add" />
                  <Label htmlFor="add" className="text-green-600 font-medium">Add Funds</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="subtract" id="subtract" />
                  <Label htmlFor="subtract" className="text-red-600 font-medium">Deduct Funds</Label>
                </div>
              </RadioGroup>
            </div>

            {/* New Balance Preview (cash only) */}
            {amount && !selectedCoin && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <Label className="text-sm font-medium text-blue-600">New Balance Preview</Label>
                <div className="text-xl font-extrabold text-blue-800">
                  {operation === 'add' 
                    ? currencyFmt.format((customer.balance || 0) + parseFloat(amount))
                    : currencyFmt.format((customer.balance || 0) - parseFloat(amount))
                  }
                </div>
              </div>
            )}

            {/* Reason (required for cash edits, optional for crypto) */}
            <div className="space-y-2">
              <Label htmlFor="reason">Reason {selectedCoin ? '(optional for crypto)' : '*'}</Label>
              <Textarea
                id="reason"
                placeholder="Provide a reason for this balance change..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                disabled={loading}
                rows={3}
              />
            </div>

            {/* Actions (sticky footer) */}
            <div className="sticky bottom-0 bg-white z-10 py-4 flex gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={loading}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || !amount || (!selectedCoin && !reason.trim())}
                className="flex-1"
              >
                {loading ? 'Updating...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
