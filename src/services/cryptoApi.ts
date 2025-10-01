/**
 * Crypto API Service
 * 
 * This service handles all API calls to Binance and Hyperliquid
 * It fetches price and funding rate data for various crypto pairs
 */

import { 
  CryptoData, 
  BinanceTickerResponse, 
  BinanceFundingRateResponse,
  HyperliquidTickerResponse,
  HyperliquidFundingRateResponse,
  ApiError 
} from '@/types/crypto';

// Base URLs for the APIs
const BINANCE_BASE_URL = 'https://api.binance.com';
const BINANCE_FUTURES_BASE_URL = 'https://fapi.binance.com';
const HYPERLIQUID_BASE_URL = 'https://api.hyperliquid.xyz';

/**
 * Generic function to handle API requests with error handling
 */
async function fetchWithErrorHandling<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url, {
      // Add timeout to prevent hanging requests
      signal: AbortSignal.timeout(10000)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${url}:`, error);
    throw error;
  }
}

/**
 * Fetch price data from Binance Spot API
 */
async function fetchBinanceSpotPrice(symbol: string): Promise<string> {
  try {
    const url = `${BINANCE_BASE_URL}/api/v3/ticker/price?symbol=${symbol}`;
    const data: BinanceTickerResponse = await fetchWithErrorHandling(url);
    return parseFloat(data.price).toFixed(2);
  } catch (error) {
    console.error(`Failed to fetch Binance spot price for ${symbol}:`, error);
    return 'N/A';
  }
}

/**
 * Fetch funding rate from Binance Futures API
 */
async function fetchBinanceFundingRate(symbol: string): Promise<string> {
  try {
    const url = `${BINANCE_FUTURES_BASE_URL}/fapi/v1/premiumIndex?symbol=${symbol}`;
    const data: BinanceFundingRateResponse = await fetchWithErrorHandling(url);
    return (parseFloat(data.fundingRate) * 100).toFixed(4);
  } catch (error) {
    console.error(`Failed to fetch Binance funding rate for ${symbol}:`, error);
    return 'N/A';
  }
}

/**
 * Fetch price data from Hyperliquid API
 */
async function fetchHyperliquidPrice(coin: string): Promise<string> {
  try {
    const url = `${HYPERLIQUID_BASE_URL}/info`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'allMids'
      }),
      signal: AbortSignal.timeout(10000)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: Record<string, string> = await response.json();
    const price = data[coin];
    
    if (!price) {
      throw new Error(`Price not found for ${coin}`);
    }
    
    return parseFloat(price).toFixed(2);
  } catch (error) {
    console.error(`Failed to fetch Hyperliquid price for ${coin}:`, error);
    return 'N/A';
  }
}

/**
 * Fetch funding rate from Hyperliquid API
 */
async function fetchHyperliquidFundingRate(coin: string): Promise<string> {
  try {
    const url = `${HYPERLIQUID_BASE_URL}/info`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'meta'
      }),
      signal: AbortSignal.timeout(10000)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: any = await response.json();
    
    // Find the funding rate for the specific coin
    const coinMeta = data.universe?.find((item: any) => item.name === coin);
    
    if (!coinMeta || !coinMeta.fundingRate) {
      throw new Error(`Funding rate not found for ${coin}`);
    }
    
    return (parseFloat(coinMeta.fundingRate) * 100).toFixed(4);
  } catch (error) {
    console.error(`Failed to fetch Hyperliquid funding rate for ${coin}:`, error);
    return 'N/A';
  }
}

/**
 * Main function to fetch all crypto data
 * This function combines data from both Binance and Hyperliquid APIs
 */
export async function fetchAllCryptoData(): Promise<CryptoData[]> {
  const now = new Date();
  
  try {
    // Fetch all data in parallel for better performance
    const [
      btcUsdtPrice,
      ethUsdtPrice,
      btcUsdtFunding,
      ethUsdtFunding,
      btcUsdcPrice,
      btcUsdcFunding
    ] = await Promise.all([
      fetchBinanceSpotPrice('BTCUSDT'),
      fetchBinanceSpotPrice('ETHUSDT'),
      fetchBinanceFundingRate('BTCUSDT'),
      fetchBinanceFundingRate('ETHUSDT'),
      fetchHyperliquidPrice('BTC'),
      fetchHyperliquidFundingRate('BTC')
    ]);
    
    // Combine all data into the final array
    const cryptoData: CryptoData[] = [
      {
        asset: 'BTC/USDT',
        exchange: 'Binance',
        price: btcUsdtPrice,
        fundingRate: btcUsdtFunding,
        lastUpdated: now
      },
      {
        asset: 'ETH/USDT',
        exchange: 'Binance',
        price: ethUsdtPrice,
        fundingRate: ethUsdtFunding,
        lastUpdated: now
      },
      {
        asset: 'BTC/USDC',
        exchange: 'Hyperliquid',
        price: btcUsdcPrice,
        fundingRate: btcUsdcFunding,
        lastUpdated: now
      }
    ];
    
    return cryptoData;
  } catch (error) {
    console.error('Failed to fetch crypto data:', error);
    // Return empty data with error indicators
    return [
      {
        asset: 'BTC/USDT',
        exchange: 'Binance',
        price: 'N/A',
        fundingRate: 'N/A',
        lastUpdated: now
      },
      {
        asset: 'ETH/USDT',
        exchange: 'Binance',
        price: 'N/A',
        fundingRate: 'N/A',
        lastUpdated: now
      },
      {
        asset: 'BTC/USDC',
        exchange: 'Hyperliquid',
        price: 'N/A',
        fundingRate: 'N/A',
        lastUpdated: now
      }
    ];
  }
}
