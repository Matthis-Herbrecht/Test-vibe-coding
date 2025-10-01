'use client';

import React from 'react';

/**
 * AnimatedBackground Component
 * 
 * Creates a subtle animated gradient background with floating particles effect
 * This provides a modern, dynamic backdrop for the crypto dashboard
 */
export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-purple-600/20 animate-pulse"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {/* Large particles */}
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/30 rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400/40 rounded-full animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
          <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-cyan-400/30 rounded-full animate-bounce" style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
          
          {/* Medium particles */}
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-indigo-400/25 rounded-full animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '2s' }}></div>
          <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-violet-400/35 rounded-full animate-pulse" style={{ animationDelay: '1.5s', animationDuration: '3s' }}></div>
          <div className="absolute top-2/3 right-2/3 w-1 h-1 bg-blue-300/20 rounded-full animate-pulse" style={{ animationDelay: '2.5s', animationDuration: '2.5s' }}></div>
          
          {/* Small particles */}
          <div className="absolute top-1/6 left-1/6 w-0.5 h-0.5 bg-white/20 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
          <div className="absolute bottom-1/6 right-1/6 w-0.5 h-0.5 bg-white/15 rounded-full animate-ping" style={{ animationDelay: '1.2s' }}></div>
          <div className="absolute top-5/6 left-5/6 w-0.5 h-0.5 bg-white/25 rounded-full animate-ping" style={{ animationDelay: '2.2s' }}></div>
        </div>
        
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>
    </div>
  );
}
