'use client';

import React from 'react';
import { CryptoData } from '@/types/crypto';

/**
 * CryptoTable Component
 * 
 * Displays crypto data in a clean, responsive table format
 * Features hover animations and proper styling for price and funding rate data
 */

interface CryptoTableProps {
  data: CryptoData[];
  isLoading: boolean;
  lastUpdated: Date | null;
}

export default function CryptoTable({ data, isLoading, lastUpdated }: CryptoTableProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header with last updated time */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">
          Crypto Dashboard
        </h1>
        {lastUpdated && (
          <p className="text-gray-300 text-sm">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        )}
      </div>

      {/* Table container with glassmorphism effect */}
      <div className="bg-black/20 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Table header */}
            <thead className="bg-black/30">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Asset
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Exchange
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Funding Rate %
                </th>
              </tr>
            </thead>
            
            {/* Table body */}
            <tbody className="divide-y divide-white/10">
              {isLoading ? (
                // Loading skeleton
                Array.from({ length: 3 }).map((_, index) => (
                  <tr key={index} className="hover:bg-white/5 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="h-4 bg-gray-600/30 rounded animate-pulse"></div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="h-4 bg-gray-600/30 rounded animate-pulse"></div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="h-4 bg-gray-600/30 rounded animate-pulse ml-auto w-20"></div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="h-4 bg-gray-600/30 rounded animate-pulse ml-auto w-16"></div>
                    </td>
                  </tr>
                ))
              ) : (
                // Actual data rows
                data.map((item, index) => (
                  <tr 
                    key={`${item.asset}-${item.exchange}`}
                    className="hover:bg-white/5 transition-all duration-200 hover:scale-[1.01]"
                  >
                    {/* Asset column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">
                              {item.asset.split('/')[0].charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-white">
                            {item.asset}
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    {/* Exchange column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        item.exchange === 'Binance' 
                          ? 'bg-yellow-100/20 text-yellow-300 border border-yellow-300/30' 
                          : 'bg-blue-100/20 text-blue-300 border border-blue-300/30'
                      }`}>
                        {item.exchange}
                      </span>
                    </td>
                    
                    {/* Price column - Green text */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-sm font-mono font-semibold text-green-400">
                        {item.price === 'N/A' ? (
                          <span className="text-red-400">N/A</span>
                        ) : (
                          `$${item.price}`
                        )}
                      </div>
                    </td>
                    
                    {/* Funding Rate column - Red text */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-sm font-mono font-semibold text-red-400">
                        {item.fundingRate === 'N/A' ? (
                          <span className="text-gray-400">N/A</span>
                        ) : (
                          `${item.fundingRate}%`
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer with refresh indicator */}
        <div className="px-6 py-3 bg-black/20 border-t border-white/10">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Auto-refresh every 30 seconds</span>
            {isLoading && (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-400"></div>
                <span>Updating...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
