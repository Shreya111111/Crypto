export interface CryptoCurrency {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number | null;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  last_updated: string;
}

export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  volume: string;
  marketCap: string;
  positive: boolean;
  image?: string;
}

// Real-time price data from simple price API
interface SimplePriceData {
  [key: string]: {
    usd: number;
  };
}

const COINGECKO_SIMPLE_PRICE_API = 'https://api.coingecko.com/api/v3/simple/price';
const COINGECKO_MARKETS_API = 'https://api.coingecko.com/api/v3/coins/markets';

// Target cryptocurrencies for live updates
const TARGET_CRYPTOS = [
  'bitcoin',       // BTC
  'ethereum',      // ETH
  'tether',        // USDT
  'binancecoin',   // BNB
  'ripple',        // XRP
  'solana',        // SOL
  'tron',          // TRX
  'dogecoin'       // DOGE
];

// Crypto metadata (names, symbols, images)
const CRYPTO_METADATA = {
  'bitcoin': { symbol: 'btc', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png' },
  'ethereum': { symbol: 'eth', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png' },
  'tether': { symbol: 'usdt', name: 'Tether', image: 'https://assets.coingecko.com/coins/images/325/large/Tether-logo.png' },
  'binancecoin': { symbol: 'bnb', name: 'BNB', image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png' },
  'ripple': { symbol: 'xrp', name: 'XRP', image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png' },
  'solana': { symbol: 'sol', name: 'Solana', image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png' },
  'tron': { symbol: 'trx', name: 'Tron', image: 'https://assets.coingecko.com/coins/images/10978/large/tron-logo.png' },
  'dogecoin': { symbol: 'doge', name: 'Dogecoin', image: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png' }
};

// Mock data for additional fields (market cap, volume, etc.)
const MOCK_MARKET_DATA = {
  'bitcoin': { marketCap: 1320000000000, volume: 28000000000, change: 2.1, rank: 1 },
  'ethereum': { marketCap: 420000000000, volume: 15000000000, change: 1.8, rank: 2 },
  'tether': { marketCap: 95000000000, volume: 42000000000, change: 0.01, rank: 3 },
  'binancecoin': { marketCap: 75000000000, volume: 1200000000, change: -0.5, rank: 4 },
  'ripple': { marketCap: 38000000000, volume: 1800000000, change: 3.2, rank: 5 },
  'solana': { marketCap: 68000000000, volume: 2800000000, change: 4.5, rank: 6 },
  'tron': { marketCap: 8000000000, volume: 650000000, change: 1.2, rank: 7 },
  'dogecoin': { marketCap: 13000000000, volume: 950000000, change: 2.8, rank: 8 }
};

const formatPrice = (price: number): string => {
  if (price < 0.01) {
    return `$${price.toFixed(6)}`;
  } else if (price < 1) {
    return `$${price.toFixed(4)}`;
  } else if (price < 100) {
    return `$${price.toFixed(2)}`;
  } else {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
};

const formatMarketCap = (marketCap: number): string => {
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  } else if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  } else if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  } else {
    return `$${marketCap.toLocaleString()}`;
  }
};

const formatVolume = (volume: number): string => {
  if (volume >= 1e9) {
    return `$${(volume / 1e9).toFixed(2)}B`;
  } else if (volume >= 1e6) {
    return `$${(volume / 1e6).toFixed(2)}M`;
  } else {
    return `$${volume.toLocaleString()}`;
  }
};

const formatChange = (change: number): string => {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(2)}%`;
};

export const cryptoService = {
  // Get real-time prices from CoinGecko simple price API
  getRealTimePrices: async (): Promise<SimplePriceData> => {
    try {
      const ids = TARGET_CRYPTOS.join(',');
      const response = await fetch(
        `${COINGECKO_SIMPLE_PRICE_API}?ids=${ids}&vs_currencies=usd`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching real-time prices:', error);
      
      // Fallback to mock prices if API fails
      return {
        'bitcoin': { usd: 67000 },
        'ethereum': { usd: 3500 },
        'tether': { usd: 1 },
        'binancecoin': { usd: 500 },
        'ripple': { usd: 0.7 },
        'solana': { usd: 150 },
        'tron': { usd: 0.08 },
        'dogecoin': { usd: 0.12 }
      };
    }
  },

  // Get comprehensive crypto data with real prices
  getTopCryptos: async (limit: number = 50): Promise<CryptoCurrency[]> => {
    try {
      // Get real-time prices
      const realTimePrices = await cryptoService.getRealTimePrices();
      
      const cryptos: CryptoCurrency[] = [];
      
      // Create crypto objects with real prices and mock data
      TARGET_CRYPTOS.forEach((cryptoId, index) => {
        const metadata = CRYPTO_METADATA[cryptoId as keyof typeof CRYPTO_METADATA];
        const marketData = MOCK_MARKET_DATA[cryptoId as keyof typeof MOCK_MARKET_DATA];
        const realPrice = realTimePrices[cryptoId]?.usd || 0;
        
        if (metadata && marketData) {
          cryptos.push({
            id: cryptoId,
            symbol: metadata.symbol,
            name: metadata.name,
            image: metadata.image,
            current_price: realPrice, // REAL PRICE from API
            market_cap: marketData.marketCap,
            market_cap_rank: marketData.rank,
            fully_diluted_valuation: marketData.marketCap * 1.1,
            total_volume: marketData.volume,
            high_24h: realPrice * 1.05,
            low_24h: realPrice * 0.95,
            price_change_24h: realPrice * (marketData.change / 100),
            price_change_percentage_24h: marketData.change,
            market_cap_change_24h: marketData.marketCap * (marketData.change / 100),
            market_cap_change_percentage_24h: marketData.change,
            circulating_supply: marketData.marketCap / realPrice,
            total_supply: marketData.marketCap / realPrice,
            max_supply: null,
            ath: realPrice * 2.5,
            ath_change_percentage: -60,
            ath_date: '2021-11-10T14:24:19.604Z',
            atl: realPrice * 0.1,
            atl_change_percentage: 900,
            atl_date: '2020-03-13T02:22:23.509Z',
            last_updated: new Date().toISOString(),
          });
        }
      });
      
      return cryptos;
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      throw error;
    }
  },

  // Get formatted crypto data for UI with real prices
  getFormattedCryptos: async (limit: number = 50): Promise<CryptoPrice[]> => {
    try {
      const cryptos = await cryptoService.getTopCryptos(limit);
      
      const formattedCryptos = cryptos.map((crypto: CryptoCurrency): CryptoPrice => {
        const metadata = CRYPTO_METADATA[crypto.id as keyof typeof CRYPTO_METADATA];
        const marketData = MOCK_MARKET_DATA[crypto.id as keyof typeof MOCK_MARKET_DATA];
        
        return {
          id: crypto.id,
          symbol: crypto.symbol.toUpperCase(),
          name: crypto.name,
          price: formatPrice(crypto.current_price), // REAL PRICE
          change: formatChange(marketData.change),
          volume: formatVolume(crypto.total_volume),
          marketCap: formatMarketCap(crypto.market_cap),
          positive: marketData.change >= 0,
          image: crypto.image
        };
      });
      
      return formattedCryptos.slice(0, limit);
    } catch (error) {
      console.error('Error formatting crypto data:', error);
      throw error;
    }
  },

  // Search cryptocurrencies
  searchCryptos: async (query: string): Promise<CryptoCurrency[]> => {
    try {
      const response = await fetch(
        `${COINGECKO_MARKETS_API}?vs_currency=usd&ids=${TARGET_CRYPTOS.join(',')}&search=${encodeURIComponent(query)}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching crypto data:', error);
      throw error;
    }
  },

  // Get specific cryptocurrency data
  getCryptoById: async (id: string): Promise<CryptoCurrency | null> => {
    try {
      const realTimePrices = await cryptoService.getRealTimePrices();
      const realPrice = realTimePrices[id]?.usd;
      
      if (!realPrice) {
        return null;
      }
      
      const metadata = CRYPTO_METADATA[id as keyof typeof CRYPTO_METADATA];
      const marketData = MOCK_MARKET_DATA[id as keyof typeof MOCK_MARKET_DATA];
      
      if (!metadata || !marketData) {
        return null;
      }
      
      return {
        id: id,
        symbol: metadata.symbol,
        name: metadata.name,
        image: metadata.image,
        current_price: realPrice,
        market_cap: marketData.marketCap,
        market_cap_rank: marketData.rank,
        fully_diluted_valuation: marketData.marketCap * 1.1,
        total_volume: marketData.volume,
        high_24h: realPrice * 1.05,
        low_24h: realPrice * 0.95,
        price_change_24h: realPrice * (marketData.change / 100),
        price_change_percentage_24h: marketData.change,
        market_cap_change_24h: marketData.marketCap * (marketData.change / 100),
        market_cap_change_percentage_24h: marketData.change,
        circulating_supply: marketData.marketCap / realPrice,
        total_supply: marketData.marketCap / realPrice,
        max_supply: null,
        ath: realPrice * 2.5,
        ath_change_percentage: -60,
        ath_date: '2021-11-10T14:24:19.604Z',
        atl: realPrice * 0.1,
        atl_change_percentage: 900,
        atl_date: '2020-03-13T02:22:23.509Z',
        last_updated: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching crypto data by ID:', error);
      throw error;
    }
  },


  // Live price update with real API data
  updateLivePrices: async (currentData: CryptoPrice[]): Promise<CryptoPrice[]> => {
    try {
      // Fetch fresh real-time prices
      const realTimePrices = await cryptoService.getRealTimePrices();
      
      return currentData.map(crypto => {
        const cryptoId = crypto.id.toLowerCase();
        const realPrice = realTimePrices[cryptoId]?.usd;
        
        if (realPrice) {
          return {
            ...crypto,
            price: formatPrice(realPrice), // Update with REAL PRICE
            // Keep other data unchanged (change, volume, market cap)
          };
        }
        
        return crypto; // Keep original if no real price available
      });
    } catch (error) {
      console.error('Error updating live prices:', error);
      return currentData; // Return original data on error
    }
  },

  // Get crypto data by symbols for Asset section
  getCryptoBySymbols: async (symbols: string[]): Promise<CryptoPrice[]> => {
    try {
      const realTimePrices = await cryptoService.getRealTimePrices();
      
      const result: CryptoPrice[] = [];
      
      // Map of symbols to crypto IDs
      const symbolToIdMap: { [key: string]: string } = {
        'BTC': 'bitcoin',
        'ETH': 'ethereum',
        'USDT': 'tether',
        'BNB': 'binancecoin',
        'XRP': 'ripple',
        'SOL': 'solana',
        'TRX': 'tron',
        'DOGE': 'dogecoin'
      };

      for (const symbol of symbols) {
        const cryptoId = symbolToIdMap[symbol.toUpperCase()];
        if (cryptoId && realTimePrices[cryptoId]) {
          const metadata = CRYPTO_METADATA[cryptoId as keyof typeof CRYPTO_METADATA];
          const marketData = MOCK_MARKET_DATA[cryptoId as keyof typeof MOCK_MARKET_DATA];
          const realPrice = realTimePrices[cryptoId].usd;
          
          if (metadata && marketData) {
            result.push({
              id: cryptoId,
              symbol: symbol.toUpperCase(),
              name: metadata.name,
              price: formatPrice(realPrice),
              change: formatChange(marketData.change),
              volume: formatVolume(marketData.volume),
              marketCap: formatMarketCap(marketData.marketCap),
              positive: marketData.change >= 0,
              image: metadata.image
            });
          }
        }
      }
      
      return result;
    } catch (error) {
      console.error('Error fetching crypto data by symbols:', error);
      throw error;
    }
  },

  // Get all target cryptocurrencies for Asset section
  getAssetCryptos: async (): Promise<CryptoPrice[]> => {
    return cryptoService.getCryptoBySymbols(['BTC', 'ETH', 'USDT', 'BNB', 'XRP', 'SOL', 'TRX', 'DOGE']);
  }
};
