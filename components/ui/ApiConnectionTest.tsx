'use client'

import React, { useState, useEffect } from 'react';
import { Button } from './button';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Badge } from './badge';
import { Separator } from './separator';
import { RefreshCw, CheckCircle, XCircle, AlertCircle, Globe, Database, Heart } from 'lucide-react';
import apiService from '../../lib/api';
import { dataService } from '../../lib/dataService';

export function ApiConnectionTest() {
  const [isVisible, setIsVisible] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const runConnectionTest = async () => {
    setIsLoading(true);
    
    try {
      console.log('🔧 Running comprehensive API connection test...');
      
      const results = {
        timestamp: new Date().toISOString(),
        apiService: {
          baseURL: apiService.baseURL,
          timeout: apiService.timeout,
          debugMode: apiService.isDevelopment()
        },
        tests: {}
      };

      // Test 1: Basic connectivity
      console.log('1️⃣ Testing basic API connectivity...');
      try {
        const connectTest = await apiService.testConnection();
        results.tests.connectivity = {
          status: connectTest.success ? 'success' : 'failed',
          message: connectTest.message,
          error: connectTest.error
        };
      } catch (error) {
        results.tests.connectivity = {
          status: 'failed',
          message: 'Connection test failed',
          error: error.message
        };
      }

      // Test 2: Health check endpoint
      console.log('2️⃣ Testing health check endpoint...');
      try {
        const healthResponse = await apiService.checkHealth();
        results.tests.health = {
          status: healthResponse.success ? 'success' : 'failed',
          message: healthResponse.message,
          data: healthResponse.data,
          error: healthResponse.error
        };
      } catch (error) {
        results.tests.health = {
          status: 'failed',
          message: 'Health check failed',
          error: error.message
        };
      }

      // Test 3: API root endpoint
      console.log('3️⃣ Testing API root endpoint...');
      try {
        const rootResponse = await fetch('/api');
        if (rootResponse.ok) {
          const data = await rootResponse.json();
          results.tests.root = {
            status: 'success',
            message: 'API root accessible',
            data: data
          };
        } else {
          results.tests.root = {
            status: 'failed',
            message: `HTTP ${rootResponse.status}: ${rootResponse.statusText}`,
            error: 'Root endpoint not accessible'
          };
        }
      } catch (error) {
        results.tests.root = {
          status: 'failed',
          message: 'Root endpoint test failed',
          error: error.message
        };
      }

      // Test 4: Data service availability
      console.log('4️⃣ Testing data service...');
      try {
        const dataSource = await dataService.getDataSource();
        const debugInfo = await dataService.getDebugInfo();
        results.tests.dataService = {
          status: dataSource.apiAvailable ? 'success' : 'warning',
          message: dataSource.message,
          usingMockData: dataSource.usingMockData,
          debugInfo: debugInfo
        };
      } catch (error) {
        results.tests.dataService = {
          status: 'failed',
          message: 'Data service test failed',
          error: error.message
        };
      }

      // Test 5: Sample API endpoint (doctors)
      console.log('5️⃣ Testing sample API endpoint...');
      try {
        const doctorsResponse = await apiService.getDoctors();
        results.tests.sampleEndpoint = {
          status: doctorsResponse.success ? 'success' : 'failed',
          message: `Doctors endpoint test: ${doctorsResponse.success ? 'SUCCESS' : 'FAILED'}`,
          dataCount: Array.isArray(doctorsResponse.data) ? doctorsResponse.data.length : 0,
          error: doctorsResponse.error
        };
      } catch (error) {
        results.tests.sampleEndpoint = {
          status: 'failed',
          message: 'Sample endpoint test failed',
          error: error.message
        };
      }

      setTestResults(results);
      console.log('✅ API connection test completed', results);
      
    } catch (error) {
      console.error('❌ API connection test failed:', error);
      setTestResults({
        timestamp: new Date().toISOString(),
        error: 'Test execution failed',
        message: error.message
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800'
    };
    
    return (
      <Badge className={variants[status] || 'bg-gray-100 text-gray-800'}>
        {status?.toUpperCase() || 'UNKNOWN'}
      </Badge>
    );
  };

  // Auto-run test on component mount if in development
  useEffect(() => {
    if (apiService.isDevelopment() && !testResults && !isLoading) {
      setTimeout(() => {
        runConnectionTest();
      }, 1000);
    }
  }, []);

  // Show/hide based on development mode or explicit toggle
  if (!isVisible && !apiService.isDevelopment()) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 left-4 z-50"
      >
        <Globe className="w-4 h-4 mr-2" />
        API Test
      </Button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-md">
      <Card className="shadow-lg border-2">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Database className="w-4 h-4" />
              API Connection Test
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={runConnectionTest}
                disabled={isLoading}
              >
                {isLoading ? (
                  <RefreshCw className="w-3 h-3 animate-spin" />
                ) : (
                  <RefreshCw className="w-3 h-3" />
                )}
              </Button>
              {!apiService.isDevelopment() && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsVisible(false)}
                >
                  ×
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {isLoading && (
            <div className="text-center py-4">
              <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Running connection tests...</p>
            </div>
          )}
          
          {testResults && (
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground">
                Last tested: {new Date(testResults.timestamp).toLocaleTimeString()}
              </div>
              
              {testResults.error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">{testResults.error}</p>
                  <p className="text-xs text-red-600 mt-1">{testResults.message}</p>
                </div>
              )}
              
              {testResults.apiService && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Configuration:</div>
                  <div className="text-xs space-y-1 pl-2 border-l-2 border-gray-200">
                    <div>Base URL: <code className="bg-gray-100 px-1 rounded">{testResults.apiService.baseURL}</code></div>
                    <div>Debug Mode: {testResults.apiService.debugMode ? '✅' : '❌'}</div>
                    <div>Timeout: {testResults.apiService.timeout}ms</div>
                  </div>
                </div>
              )}
              
              {testResults.tests && Object.keys(testResults.tests).length > 0 && (
                <div className="space-y-2">
                  <div className="text-sm font-medium">Test Results:</div>
                  <div className="space-y-2">
                    {Object.entries(testResults.tests).map(([testName, result]) => (
                      <div key={testName} className="p-2 bg-gray-50 rounded border">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium capitalize">{testName.replace(/([A-Z])/g, ' $1')}</span>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(result.status)}
                            {getStatusBadge(result.status)}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600">{result.message}</p>
                        {result.error && (
                          <p className="text-xs text-red-600 mt-1">Error: {result.error}</p>
                        )}
                        {result.dataCount !== undefined && (
                          <p className="text-xs text-blue-600 mt-1">Data items: {result.dataCount}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <Separator />
              
              <div className="text-xs text-muted-foreground space-y-1">
                <div>💡 <strong>Tips:</strong></div>
                <div>• Check that the Next.js server is running</div>
                <div>• Verify API routes exist in /app/api/</div>
                <div>• Check browser console for detailed errors</div>
                <div>• Mock data is used when API is unavailable</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}