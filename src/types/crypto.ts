/**
 * TypeScript types for crypto data
 * 
 * These interfaces define the structure of data we'll receive from
 * Binance and Hyperliquid APIs
 */

// Base interface for all crypto data entries
export interface CryptoData {
  asset: string;           // e.g., "BTC/USDT", "ETH/USDT", "BTC/USDC"
  exchange: string;        // "Binance" or "Hyperliquid"
  price: string;           // Formatted price string
  fundingRate: string;     // Formatted funding rate percentage
  lastUpdated: Date;       // When this data was last fetched
}

// Binance API response types
export interface BinanceTickerResponse {
  symbol: string;
  price: string;
}

export interface BinanceFundingRateResponse {
  symbol: string;
  fundingRate: string;
  fundingTime: number;
}

// Hyperliquid API response types
export interface HyperliquidTickerResponse {
  coin: string;
  px: string;  // price
}

export interface HyperliquidFundingRateResponse {
  coin: string;
  fundingRate: string;
}

// API error type
export interface ApiError {
  message: string;
  status?: number;
}
