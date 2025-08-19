'use client'

import React, { useEffect } from 'react';

// This component injects safe environment variables into the window object
// so they can be accessed in the browser environment
export function EnvironmentProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return;

    // Initialize window.ENV if it doesn't exist
    if (!window.ENV) {
      window.ENV = {};
    }

    // Inject safe environment variables
    // These would normally come from the server during SSR
    const safeEnvVars = {
      'NEXT_PUBLIC_API_URL': '/api',
      'NEXT_PUBLIC_APP_VERSION': '1.0.0',
      'NODE_ENV': 'development', // Default for client-side
      'NEXT_PUBLIC_FEATURE_DEMO_MODE': 'true'
    };

    // Set environment variables on window object
    Object.entries(safeEnvVars).forEach(([key, value]) => {
      if (!window.ENV[key]) {
        window.ENV[key] = value;
      }
    });

    // Set development mode indicator based on hostname
    if (!window.ENV['NODE_ENV']) {
      const isDev = window.location.hostname === 'localhost' || 
                   window.location.hostname === '127.0.0.1' ||
                   window.location.hostname.includes('dev') ||
                   window.location.port === '3000';
      
      window.ENV['NODE_ENV'] = isDev ? 'development' : 'production';
    }

    console.log('🌍 Environment variables initialized for browser');
  }, []);

  return <>{children}</>;
}