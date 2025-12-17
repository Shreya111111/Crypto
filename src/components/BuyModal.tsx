import { useState, useEffect } from 'react';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cryptoService, CryptoPrice } from '@/lib/cryptoService';


interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  crypto: CryptoPrice | null;
  onBuySuccess: (crypto: CryptoPrice, quantity: number, totalCost: number) => Promise<boolean>;
}

const BuyModal = ({ isOpen, onClose, crypto, onBuySuccess }: BuyModalProps) => {
  const [quantity, setQuantity] = useState<string>('');
  const [totalCost, setTotalCost] = useState<string>('0.00');
  const [isLoading, setIsLoading] = useState(false);
  const [realTimePrice, setRealTimePrice] = useState<number>(0);

  // Extract price number from formatted price string
  const extractPriceNumber = (priceStr: string): number => {
    return parseFloat(priceStr.replace('$', '').replace(',', '')) || 0;
  };

  useEffect(() => {
    if (crypto) {
      const priceNum = extractPriceNumber(crypto.price);
      setRealTimePrice(priceNum);
      
      // Update total cost when quantity changes
      if (quantity && !isNaN(parseFloat(quantity))) {
        const calculatedTotal = parseFloat(quantity) * priceNum;
        setTotalCost(calculatedTotal.toFixed(2));
      }
    }
  }, [crypto, quantity]);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow positive numbers
    if (value === '' || (parseFloat(value) > 0 && !isNaN(parseFloat(value)))) {
      setQuantity(value);
    }
  };

  const calculateTotal = (qty: string) => {
    if (!qty || isNaN(parseFloat(qty))) {
      return '0.00';
    }
    return (parseFloat(qty) * realTimePrice).toFixed(2);
  };


  const handleBuy = async () => {
    if (!crypto || !quantity || isNaN(parseFloat(quantity)) || parseFloat(quantity) <= 0) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate buy process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const qty = parseFloat(quantity);
      const cost = parseFloat(calculateTotal(quantity));
      
      // Call success callback and wait for result
      const success = await onBuySuccess(crypto, qty, cost);
      
      if (success) {
        // Reset form
        setQuantity('');
        setTotalCost('0.00');
        onClose();
      }
    } catch (error) {
      console.error('Buy failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAmount = (amount: number) => {
    setQuantity(amount.toString());
  };

  const isValid = quantity && parseFloat(quantity) > 0 && !isNaN(parseFloat(quantity));

  if (!crypto) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-gray-900 border-gray-700 text-white">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <span className="text-sm font-bold text-black">{crypto.symbol.slice(0, 1)}</span>
              </div>
              Buy {crypto.symbol}
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Price Display */}
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Current Price</p>
                <p className="text-2xl font-bold">{crypto.price}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">24h Change</p>
                <div className={`flex items-center gap-1 ${crypto.positive ? 'text-green-500' : 'text-red-500'}`}>
                  {crypto.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="font-semibold">{crypto.change}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quantity Input */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">
              Quantity ({crypto.symbol})
            </label>
            <div className="relative">
              <Input
                type="number"
                value={quantity}
                onChange={handleQuantityChange}
                placeholder="0.00"
                className="bg-gray-800 border-gray-700 text-white text-lg font-mono pr-16"
                min="0"
                step="any"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                {crypto.symbol}
              </div>
            </div>
            
            {/* Quick Amount Buttons */}
            <div className="flex gap-2 mt-2">
              {[10, 50, 100, 500].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAmount(amount)}
                  className="text-xs border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  {amount}
                </Button>
              ))}
            </div>
          </div>

          {/* Total Cost */}
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Cost (USD)</span>
              <span className="text-xl font-bold">${totalCost}</span>
            </div>
            {quantity && !isNaN(parseFloat(quantity)) && (
              <p className="text-sm text-gray-500 mt-1">
                {quantity} {crypto.symbol} × ${realTimePrice.toFixed(6)} = ${totalCost}
              </p>
            )}
          </div>

          {/* Buy Button */}
          <Button
            onClick={handleBuy}
            disabled={!isValid || isLoading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-4 text-lg"
          >
            {isLoading ? 'Processing...' : `Buy ${crypto.symbol}`}
          </Button>

          {/* Info */}
          <div className="text-xs text-gray-500 text-center">
            <p>• Prices are updated in real-time</p>
            <p>• This is a demo buy process</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BuyModal;
