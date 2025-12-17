



import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Star, RefreshCw } from "lucide-react";
import { cryptoService, type CryptoPrice } from "@/lib/cryptoService";
import { usePortfolio } from "@/contexts/PortfolioContext";
import { toast } from "sonner";



const Markets = () => {
  const [cryptoData, setCryptoData] = useState<CryptoPrice[]>([]);
  const [filteredData, setFilteredData] = useState<CryptoPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [liveUpdating, setLiveUpdating] = useState(false);
  
  
  const { addToPortfolio } = usePortfolio();

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("cryptoFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Fetch cryptocurrency data
  const fetchCryptoData = async () => {
    try {
      if (cryptoData.length === 0) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      setError(null);

      const data = await cryptoService.getFormattedCryptos(50);
      setCryptoData(data);
      setFilteredData(data);
    } catch (err) {
      console.error("Error fetching crypto data:", err);
      setError("Failed to fetch cryptocurrency data. Please try again.");
      toast.error("Failed to load cryptocurrency data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };



  // Load data on component mount and set up live updates
  useEffect(() => {
    fetchCryptoData();
  }, []);


  // Separate effect for live price updates
  useEffect(() => {
    // Live price updates every 4 seconds (without page reload)
    const liveUpdateInterval = setInterval(async () => {
      console.log('Live price update triggered:', new Date().toLocaleTimeString());
      if (cryptoData.length > 0) {
        setLiveUpdating(true);
        
        try {
          // Update with real-time prices from API
          const updatedData = await cryptoService.updateLivePrices(cryptoData);
          setCryptoData(updatedData);
          
          // Update filtered data if search is active
          if (searchTerm.trim() === "") {
            setFilteredData(updatedData);
          } else {
            const filtered = updatedData.filter(
              (crypto) =>
                crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredData(filtered);
          }
        } catch (error) {
          console.error('Error updating live prices:', error);
          // Keep existing data if update fails
        }
        
        setTimeout(() => setLiveUpdating(false), 300);
      }
    }, 4000);

    return () => clearInterval(liveUpdateInterval);
  }, [cryptoData.length, searchTerm]); // Depends on data length and search term




  // Filter data based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredData(cryptoData);
    } else {
      const filtered = cryptoData.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchTerm, cryptoData]);

  // Toggle favorite
  const toggleFavorite = (symbol: string) => {
    const updatedFavorites = favorites.includes(symbol)
      ? favorites.filter((fav) => fav !== symbol)
      : [...favorites, symbol];
    
    setFavorites(updatedFavorites);
    localStorage.setItem("cryptoFavorites", JSON.stringify(updatedFavorites));
  };


  // Handle manual refresh
  const handleRefresh = () => {
    fetchCryptoData();
  };

  

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">

          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <h1 className="text-4xl font-bold">Markets</h1>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${liveUpdating ? 'bg-green-500 animate-pulse' : 'bg-green-600'}`}></div>
                <span className="text-sm text-muted-foreground">
                  {liveUpdating ? 'Live updating...' : 'Live prices'}
                </span>
              </div>
            </div>
            <p className="text-muted-foreground">Track live cryptocurrency prices for ETH, USDT, BNB, XRP, SOL, TRX, DOGE and more</p>
          </div>


          <Card className="p-6 mb-8">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search cryptocurrency..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button 
                variant={searchTerm === "" ? "default" : "outline"}
                onClick={() => setSearchTerm("")}
              >
                All Cryptos
              </Button>
              <Button variant="outline">Spot</Button>
              <Button 
                variant="outline"
                onClick={() => {
                  const favoritesData = cryptoData.filter(crypto => favorites.includes(crypto.symbol));
                  setFilteredData(favoritesData);
                }}
              >
                Favorites ({favorites.length})
              </Button>
            </div>
            {searchTerm && (
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {filteredData.length} results for "{searchTerm}"
              </div>
            )}
          </Card>


          <Card>
            <div className="overflow-x-auto">
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                    <div className="text-muted-foreground">Loading cryptocurrency data...</div>
                  </div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center py-16">
                  <div className="text-center">
                    <div className="text-destructive mb-4">Failed to load data</div>
                    <p className="text-muted-foreground mb-4">{error}</p>
                    <Button onClick={handleRefresh} variant="outline">
                      Try Again
                    </Button>
                  </div>
                </div>
              ) : filteredData.length === 0 ? (
                <div className="flex items-center justify-center py-16">
                  <div className="text-center">
                    <div className="text-muted-foreground mb-4">No cryptocurrencies found</div>
                    {searchTerm && (
                      <p className="text-sm text-muted-foreground">
                        Try searching for a different cryptocurrency
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="border-b border-border">
                    <tr className="text-left text-sm text-muted-foreground">
                      <th className="p-4 font-medium">Name</th>
                      <th className="p-4 font-medium">Price</th>
                      <th className="p-4 font-medium">24h Change</th>
                      <th className="p-4 font-medium">24h Volume</th>
                      <th className="p-4 font-medium">Market Cap</th>
                      {/* Action column removed for customer view */}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((crypto) => (
                      <tr key={crypto.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <Star 
                              className={`h-4 w-4 cursor-pointer hover:text-primary ${
                                favorites.includes(crypto.symbol) 
                                  ? 'text-yellow-500 fill-current' 
                                  : 'text-muted-foreground'
                              }`}
                              onClick={() => toggleFavorite(crypto.symbol)}
                            />
                            <div className="flex items-center gap-3">
                              {crypto.image && (
                                <img 
                                  src={crypto.image} 
                                  alt={crypto.name} 
                                  className="w-6 h-6 rounded-full"
                                />
                              )}
                              <div>
                                <div className="font-semibold">{crypto.name}</div>
                                <div className="text-sm text-muted-foreground">{crypto.symbol}</div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-semibold">{crypto.price}</td>
                        <td className={`p-4 font-semibold ${
                          crypto.positive ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {crypto.change}
                        </td>
                        <td className="p-4 text-muted-foreground">{crypto.volume}</td>
                        <td className="p-4 text-muted-foreground">{crypto.marketCap}</td>

                        {/* Action column removed */}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            {!loading && !error && filteredData.length > 0 && (
              <div className="p-4 border-t border-border text-sm text-muted-foreground">
                Last updated: {new Date().toLocaleTimeString()} • Auto-refreshes every 30 seconds
              </div>
            )}

          </Card>
        </div>
      </main>
      <Footer />

      {/* Trading UI removed for customer users */}
    </div>
  );
};

export default Markets;
