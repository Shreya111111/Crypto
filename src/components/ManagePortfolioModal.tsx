import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { adminService, CustomerPortfolio } from '@/lib/adminService';
import { toast } from 'sonner';
import type { Customer } from '@/lib/supabase';
import { Trash2, Plus, Edit } from 'lucide-react';

// Popular crypto symbols for quick selection
const CRYPTO_OPTIONS = [
  { symbol: 'BTC', name: 'Bitcoin', image: '₿' },
  { symbol: 'ETH', name: 'Ethereum', image: 'Ξ' },
  { symbol: 'ADA', name: 'Cardano', image: '₳' },
  { symbol: 'DOT', name: 'Polkadot', image: '●' },
  { symbol: 'LINK', name: 'Chainlink', image: '🔗' },
  { symbol: 'LTC', name: 'Litecoin', image: 'Ł' },
  { symbol: 'XRP', name: 'XRP', image: '✕' },
  { symbol: 'BCH', name: 'Bitcoin Cash', image: 'Ɓ' },
  { symbol: 'XLM', name: 'Stellar', image: '★' },
  { symbol: 'USDT', name: 'Tether', image: '₮' },
  { symbol: 'BNB', name: 'Binance Coin', image: '🟡' },
  { symbol: 'SOL', name: 'Solana', image: '◎' },
];

interface ManagePortfolioModalProps {
  customer: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPortfolioUpdated: () => void;
}

interface AddPortfolioItem {
  symbol: string;
  name: string;
  quantity: string;
  averagePrice: string;
}

interface EditPortfolioItem {
  symbol: string;
  newQuantity: string;
  newAveragePrice: string;
}

export function ManagePortfolioModal({ customer, open, onOpenChange, onPortfolioUpdated }: ManagePortfolioModalProps) {
  const [portfolio, setPortfolio] = useState<CustomerPortfolio[]>([]);
  const [loading, setLoading] = useState(false);
  const [addItem, setAddItem] = useState<AddPortfolioItem>({
    symbol: '',
    name: '',
    quantity: '',
    averagePrice: '',
  });
  const [editItem, setEditItem] = useState<EditPortfolioItem>({
    symbol: '',
    newQuantity: '',
    newAveragePrice: '',
  });
  const [editingAsset, setEditingAsset] = useState<CustomerPortfolio | null>(null);

  // Load portfolio when modal opens
  useEffect(() => {
    if (open && customer) {
      loadPortfolio();
    }
  }, [open, customer]);

  const loadPortfolio = async () => {
    if (!customer) return;
    
    try {
      setLoading(true);
      const portfolioData = await adminService.getCustomerPortfolio(customer.id);
      setPortfolio(portfolioData);
    } catch (error) {
      console.error('Error loading portfolio:', error);
      toast.error('Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customer || !addItem.symbol || !addItem.name || !addItem.quantity || !addItem.averagePrice) {
      toast.error('Please fill in all fields');
      return;
    }

    const quantity = parseFloat(addItem.quantity);
    const averagePrice = parseFloat(addItem.averagePrice);
    
    if (quantity <= 0 || averagePrice <= 0) {
      toast.error('Quantity and average price must be positive numbers');
      return;
    }

    try {
      setLoading(true);
      
      const success = await adminService.addPortfolioItem(
        customer.id,
        addItem.symbol,
        addItem.name,
        quantity,
        averagePrice
      );

      if (success) {
        toast.success(`${addItem.symbol} added to portfolio`);
        setAddItem({ symbol: '', name: '', quantity: '', averagePrice: '' });
        loadPortfolio();
        onPortfolioUpdated();
      } else {
        toast.error('Failed to add asset to portfolio');
      }
    } catch (error) {
      console.error('Error adding portfolio item:', error);
      toast.error('Failed to add asset to portfolio');
    } finally {
      setLoading(false);
    }
  };

  const handleEditAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customer || !editingAsset || !editItem.newQuantity || !editItem.newAveragePrice) {
      toast.error('Please fill in all fields');
      return;
    }

    const newQuantity = parseFloat(editItem.newQuantity);
    const newAveragePrice = parseFloat(editItem.newAveragePrice);
    
    if (newQuantity < 0 || newAveragePrice <= 0) {
      toast.error('Quantity must be non-negative and average price must be positive');
      return;
    }

    try {
      setLoading(true);
      
      const success = await adminService.updatePortfolioItem(
        customer.id,
        editingAsset.symbol,
        newQuantity,
        newAveragePrice
      );

      if (success) {
        toast.success(`${editingAsset.symbol} portfolio updated`);
        setEditingAsset(null);
        setEditItem({ symbol: '', newQuantity: '', newAveragePrice: '' });
        loadPortfolio();
        onPortfolioUpdated();
      } else {
        toast.error('Failed to update portfolio item');
      }
    } catch (error) {
      console.error('Error updating portfolio item:', error);
      toast.error('Failed to update portfolio item');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveAsset = async (asset: CustomerPortfolio) => {
    if (!customer) return;
    
    if (!confirm(`Are you sure you want to remove ${asset.quantity} ${asset.symbol} from ${customer.name}'s portfolio?`)) {
      return;
    }

    try {
      setLoading(true);
      
      const success = await adminService.removePortfolioItem(
        customer.id,
        asset.symbol,
        asset.quantity
      );

      if (success) {
        toast.success(`${asset.symbol} removed from portfolio`);
        loadPortfolio();
        onPortfolioUpdated();
      } else {
        toast.error('Failed to remove asset from portfolio');
      }
    } catch (error) {
      console.error('Error removing portfolio item:', error);
      toast.error('Failed to remove asset from portfolio');
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (asset: CustomerPortfolio) => {
    setEditingAsset(asset);
    setEditItem({
      symbol: asset.symbol,
      newQuantity: asset.quantity.toString(),
      newAveragePrice: asset.average_price.toString(),
    });
  };

  const handleCryptoSelect = (value: string) => {
    const selected = CRYPTO_OPTIONS.find(crypto => crypto.symbol === value);
    if (selected) {
      setAddItem(prev => ({
        ...prev,
        symbol: selected.symbol,
        name: selected.name,
      }));
    }
  };

  const calculateTotalValue = () => {
    return portfolio.reduce((total, asset) => total + asset.total_cost, 0);
  };

  const handleClose = () => {
    if (!loading) {
      onOpenChange(false);
      setEditingAsset(null);
      setAddItem({ symbol: '', name: '', quantity: '', averagePrice: '' });
      setEditItem({ symbol: '', newQuantity: '', newAveragePrice: '' });
    }
  };

  if (!customer) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Manage Portfolio - {customer.name}</DialogTitle>
        </DialogHeader>
        
        <div className="flex flex-col h-full">
          {/* Portfolio Summary */}
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-600">Cash Balance</Label>
                <div className="text-xl font-bold">${customer.balance?.toLocaleString() || '0'}</div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Portfolio Value</Label>
                <div className="text-xl font-bold">${calculateTotalValue().toLocaleString()}</div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Total Assets</Label>
                <div className="text-xl font-bold">{portfolio.length}</div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="portfolio" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="portfolio">Current Portfolio</TabsTrigger>
              <TabsTrigger value="add">Add Assets</TabsTrigger>
            </TabsList>
            
            <TabsContent value="portfolio" className="flex-1 mt-4">
              {loading && portfolio.length === 0 ? (
                <div className="text-center py-8">Loading portfolio...</div>
              ) : portfolio.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No assets in portfolio. Add some crypto assets using the "Add Assets" tab.
                </div>
              ) : (
                <div className="overflow-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Crypto</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Avg. Price</TableHead>
                        <TableHead>Total Cost</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {portfolio.map((asset) => (
                        <TableRow key={asset.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{CRYPTO_OPTIONS.find(c => c.symbol === asset.symbol)?.image || '🪙'}</span>
                              <div>
                                <div className="font-medium">{asset.symbol}</div>
                                <div className="text-sm text-gray-500">{asset.name}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{asset.quantity.toLocaleString()}</TableCell>
                          <TableCell>${asset.average_price.toLocaleString()}</TableCell>
                          <TableCell>${asset.total_cost.toLocaleString()}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => startEdit(asset)}
                                disabled={loading}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleRemoveAsset(asset)}
                                disabled={loading}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="add" className="mt-4">
              <div className="space-y-4">
                <form onSubmit={handleAddAsset} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Crypto Asset</Label>
                      <Select onValueChange={handleCryptoSelect} disabled={loading}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select crypto..." />
                        </SelectTrigger>
                        <SelectContent>
                          {CRYPTO_OPTIONS.map((crypto) => (
                            <SelectItem key={crypto.symbol} value={crypto.symbol}>
                              <div className="flex items-center gap-2">
                                <span>{crypto.image}</span>
                                <span>{crypto.name} ({crypto.symbol})</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        step="0.00000001"
                        min="0"
                        placeholder="0.00000000"
                        value={addItem.quantity}
                        onChange={(e) => setAddItem(prev => ({ ...prev, quantity: e.target.value }))}
                        disabled={loading}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="averagePrice">Average Price ($)</Label>
                      <Input
                        id="averagePrice"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={addItem.averagePrice}
                        onChange={(e) => setAddItem(prev => ({ ...prev, averagePrice: e.target.value }))}
                        disabled={loading}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Total Cost</Label>
                      <div className="p-2 bg-gray-50 rounded text-lg font-semibold">
                        ${addItem.quantity && addItem.averagePrice 
                          ? (parseFloat(addItem.quantity) * parseFloat(addItem.averagePrice)).toLocaleString()
                          : '0'
                        }
                      </div>
                    </div>
                  </div>
                  
                  <Button type="submit" disabled={loading || !addItem.symbol || !addItem.quantity || !addItem.averagePrice}>
                    <Plus className="w-4 h-4 mr-2" />
                    {loading ? 'Adding...' : 'Add Asset'}
                  </Button>
                </form>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Edit Asset Modal */}
        {editingAsset && (
          <Dialog open={!!editingAsset} onOpenChange={() => setEditingAsset(null)}>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Edit {editingAsset.symbol}</DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleEditAsset} className="space-y-4">
                <div className="space-y-2">
                  <Label>Current Quantity</Label>
                  <div className="p-2 bg-gray-50 rounded">{editingAsset.quantity}</div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newQuantity">New Quantity</Label>
                  <Input
                    id="newQuantity"
                    type="number"
                    step="0.00000001"
                    min="0"
                    value={editItem.newQuantity}
                    onChange={(e) => setEditItem(prev => ({ ...prev, newQuantity: e.target.value }))}
                    disabled={loading}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newAveragePrice">New Average Price ($)</Label>
                  <Input
                    id="newAveragePrice"
                    type="number"
                    step="0.01"
                    min="0"
                    value={editItem.newAveragePrice}
                    onChange={(e) => setEditItem(prev => ({ ...prev, newAveragePrice: e.target.value }))}
                    disabled={loading}
                    required
                  />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditingAsset(null)}
                    disabled={loading}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? 'Updating...' : 'Update'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  );
}
