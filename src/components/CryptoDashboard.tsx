'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CryptoData } from '@/types/crypto';
import { fetchAllCryptoData } from '@/services/cryptoApi';
import CryptoTable from './CryptoTable';
import AnimatedBackground from './AnimatedBackground';

/**
 * CryptoDashboard Component
 * 
 * Main dashboard component that manages state and data fetching
 * Handles automatic refresh every 30 seconds and error states
 */
export default function CryptoDashboard() {
  // State management for crypto data
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Function to fetch crypto data from APIs
   * This function is wrapped in useCallback to prevent unnecessary re-renders
   */
  const loadCryptoData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('Fetching crypto data...');
      const data = await fetchAllCryptoData();
      
      setCryptoData(data);
      setLastUpdated(new Date());
      
      console.log('Crypto data updated successfully:', data);
    } catch (err) {
      console.error('Failed to load crypto data:', err);
      setError('Failed to load crypto data. Please check your internet connection.');
      
      // Set fallback data with error indicators
      setCryptoData([
        {
          asset: 'BTC/USDT',
          exchange: 'Binance',
          price: 'N/A',
          fundingRate: 'N/A',
          lastUpdated: new Date()
        },
        {
          asset: 'ETH/USDT',
          exchange: 'Binance',
          price: 'N/A',
          fundingRate: 'N/A',
          lastUpdated: new Date()
        },
        {
          asset: 'BTC/USDC',
          exchange: 'Hyperliquid',
          price: 'N/A',
          fundingRate: 'N/A',
          lastUpdated: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * useEffect hook to handle initial data loading and automatic refresh
   * This runs when the component mounts and sets up the 30-second interval
   */
  useEffect(() => {
    // Load data immediately when component mounts
    loadCryptoData();
    
    // Set up automatic refresh every 30 seconds
    const interval = setInterval(() => {
      loadCryptoData();
    }, 30000); // 30 seconds = 30000 milliseconds
    
    // Cleanup function to clear the interval when component unmounts
    return () => {
      clearInterval(interval);
    };
  }, [loadCryptoData]);

  /**
   * Manual refresh function (can be called by user interaction)
   */
  const handleManualRefresh = () => {
    loadCryptoData();
  };

  return (
    <div className="min-h-screen relative">
      {/* Animated background */}
      <AnimatedBackground />
      
      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full">
          {/* Error message display */}
          {error && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-center">
              <p className="font-medium">⚠️ {error}</p>
              <button
                onClick={handleManualRefresh}
                className="mt-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-md text-sm transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
          
          {/* Crypto data table */}
          <CryptoTable 
            data={cryptoData}
            isLoading={isLoading}
            lastUpdated={lastUpdated}
          />
          
          {/* Manual refresh button */}
          <div className="mt-6 text-center">
            <button
              onClick={handleManualRefresh}
              disabled={isLoading}
              className="px-6 py-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:cursor-not-allowed text-white rounded-lg border border-white/20 transition-all duration-200 hover:scale-105 disabled:hover:scale-100"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Refreshing...</span>
                </div>
              ) : (
                'Refresh Data'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
