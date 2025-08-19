#!/usr/bin/env node

/**
 * API Endpoint Testing Script
 * 
 * This script tests all API endpoints to ensure they're working correctly.
 * Run this script with: node scripts/test-api-endpoints.js
 */

const http = require('http');
const https = require('https');

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const TIMEOUT = 10000; // 10 seconds

console.log('🧪 API Endpoint Testing Script');
console.log('=====================================');
console.log(`Base URL: ${BASE_URL}`);
console.log(`Timeout: ${TIMEOUT}ms`);
console.log('');

// Test endpoints
const endpoints = [
  { path: '/', method: 'GET', description: 'API Root' },
  { path: '/test-connection', method: 'GET', description: 'Connection Test' },
  { path: '/health', method: 'GET', description: 'Health Check' },
  { path: '/doctors', method: 'GET', description: 'List Doctors' },
  { path: '/appointments', method: 'GET', description: 'List Appointments' },
  { path: '/appointment-types', method: 'GET', description: 'List Appointment Types' },
  { path: '/services', method: 'GET', description: 'List Services' },
  { path: '/news', method: 'GET', description: 'List News Articles' },
];

// Make HTTP request
function makeRequest(url, method = 'GET', timeout = TIMEOUT) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname + urlObj.search,
      method: method,
      timeout: timeout,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'API-Test-Script/1.0'
      }
    };

    const httpModule = urlObj.protocol === 'https:' ? https : http;
    
    const req = httpModule.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({
            status: res.statusCode,
            statusMessage: res.statusMessage,
            headers: res.headers,
            data: jsonData
          });
        } catch (error) {
          resolve({
            status: res.statusCode,
            statusMessage: res.statusMessage,
            headers: res.headers,
            data: data,
            parseError: error.message
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

// Format duration
function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

// Get status icon
function getStatusIcon(status) {
  if (status >= 200 && status < 300) return '✅';
  if (status >= 300 && status < 400) return '↩️';
  if (status >= 400 && status < 500) return '❌';
  if (status >= 500) return '💥';
  return '❓';
}

// Test single endpoint
async function testEndpoint(endpoint) {
  const url = `${BASE_URL}${endpoint.path}`;
  const startTime = Date.now();
  
  try {
    const response = await makeRequest(url, endpoint.method);
    const duration = Date.now() - startTime;
    const icon = getStatusIcon(response.status);
    
    console.log(`${icon} ${endpoint.method} ${endpoint.path} - ${response.status} ${response.statusMessage} (${formatDuration(duration)})`);
    
    if (response.status >= 200 && response.status < 300) {
      console.log(`   📄 ${endpoint.description}: SUCCESS`);
      if (response.data && response.data.message) {
        console.log(`   💬 Message: ${response.data.message}`);
      }
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        console.log(`   📊 Data: ${response.data.data.length} items`);
      }
    } else {
      console.log(`   ⚠️  ${endpoint.description}: FAILED`);
      if (response.data && response.data.error) {
        console.log(`   💬 Error: ${response.data.error}`);
      }
    }
    
    return {
      ...endpoint,
      success: response.status >= 200 && response.status < 300,
      status: response.status,
      duration,
      response
    };
    
  } catch (error) {
    const duration = Date.now() - startTime;
    console.log(`💥 ${endpoint.method} ${endpoint.path} - ERROR (${formatDuration(duration)})`);
    console.log(`   ⚠️  ${endpoint.description}: ${error.message}`);
    
    return {
      ...endpoint,
      success: false,
      error: error.message,
      duration
    };
  }
}

// Main test function
async function runTests() {
  console.log('🚀 Starting API endpoint tests...\n');
  
  const results = [];
  
  for (const endpoint of endpoints) {
    const result = await testEndpoint(endpoint);
    results.push(result);
    console.log(''); // Empty line for readability
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  // Summary
  console.log('📊 Test Summary:');
  console.log('================');
  
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  const totalDuration = results.reduce((sum, r) => sum + (r.duration || 0), 0);
  
  console.log(`✅ Successful: ${successful}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  console.log(`⏱️  Total Duration: ${formatDuration(totalDuration)}`);
  console.log(`📏 Average Duration: ${formatDuration(totalDuration / results.length)}`);
  
  if (failed > 0) {
    console.log('\n🔍 Failed Endpoints:');
    results.filter(r => !r.success).forEach(result => {
      console.log(`   • ${result.method} ${result.path}: ${result.error || result.status}`);
    });
    
    console.log('\n💡 Debugging Tips:');
    console.log('   • Make sure Next.js development server is running (npm run dev)');
    console.log('   • Check that API routes exist in /app/api/ directory');
    console.log('   • Verify the base URL is correct');
    console.log('   • Look for errors in the Next.js server console');
  }
  
  console.log('\n🏁 Test completed!');
  
  // Exit with appropriate code
  process.exit(failed > 0 ? 1 : 0);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n\n⏹️  Test interrupted by user');
  process.exit(130);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Run the tests
runTests().catch(error => {
  console.error('💥 Test script failed:', error);
  process.exit(1);
});