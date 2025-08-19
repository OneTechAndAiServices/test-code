#!/usr/bin/env node

/**
 * Process Issue Diagnostic Script
 * 
 * This script helps diagnose "process is not defined" errors
 * by testing API endpoints and checking their responses.
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Test basic server connectivity
async function testServerConnectivity() {
  return new Promise((resolve, reject) => {
    console.log('🔍 Testing server connectivity...');
    
    const req = http.get(BASE_URL, (res) => {
      console.log(`✅ Server is running (Status: ${res.statusCode})`);
      resolve(true);
    });

    req.on('error', (error) => {
      console.log(`❌ Server is not running: ${error.message}`);
      console.log('💡 Start the server with: npm run dev');
      resolve(false);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      console.log(`❌ Server connection timeout`);
      resolve(false);
    });
  });
}

// Test specific API endpoint for process errors
async function testApiEndpoint(path, name) {
  return new Promise((resolve) => {
    console.log(`\n🧪 Testing ${name} (${path})...`);
    
    const req = http.get(`${BASE_URL}${path}`, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          
          if (res.statusCode === 200) {
            console.log(`✅ ${name}: SUCCESS`);
            console.log(`   Message: ${json.message || 'No message'}`);
            console.log(`   Runtime: ${json.runtime || 'Not specified'}`);
            
            if (json.server && json.server.processAvailable !== undefined) {
              console.log(`   Process Available: ${json.server.processAvailable}`);
            }
            
            resolve({ success: true, data: json });
          } else {
            console.log(`❌ ${name}: HTTP ${res.statusCode}`);
            console.log(`   Error: ${json.error || json.message || 'Unknown error'}`);
            resolve({ success: false, error: json.error || json.message });
          }
        } catch (parseError) {
          console.log(`❌ ${name}: Response parsing failed`);
          console.log(`   Status: ${res.statusCode}`);
          console.log(`   Raw response: ${data.substring(0, 200)}...`);
          resolve({ success: false, error: 'Response parsing failed' });
        }
      });
    });

    req.on('error', (error) => {
      console.log(`💥 ${name}: Connection failed`);
      console.log(`   Error: ${error.message}`);
      resolve({ success: false, error: error.message });
    });

    req.setTimeout(10000, () => {
      req.destroy();
      console.log(`⏰ ${name}: Request timeout`);
      resolve({ success: false, error: 'Request timeout' });
    });
  });
}

// Main diagnostic function
async function runDiagnostics() {
  console.log('🏥 HealthCare Plus - Process Issue Diagnostics');
  console.log('=============================================');
  console.log(`🌐 Base URL: ${BASE_URL}`);
  console.log(`⏰ Timestamp: ${new Date().toISOString()}\n`);

  // Step 1: Test server connectivity
  const serverRunning = await testServerConnectivity();
  
  if (!serverRunning) {
    console.log('\n🚨 Cannot proceed with API tests - server is not running');
    console.log('\n🔧 To fix this:');
    console.log('1. Run: npm run dev');
    console.log('2. Wait for "Ready" message');
    console.log('3. Run this script again');
    process.exit(1);
  }

  // Step 2: Test critical endpoints that were failing
  const criticalEndpoints = [
    { path: '/api/ping', name: 'Ping Test' },
    { path: '/api/health', name: 'Health Check' },
    { path: '/api', name: 'API Root' },
    { path: '/api/test-connection', name: 'Connection Test' },
    { path: '/api/debug', name: 'Debug Info' }
  ];

  const results = [];
  
  for (const endpoint of criticalEndpoints) {
    const result = await testApiEndpoint(endpoint.path, endpoint.name);
    results.push({ ...endpoint, ...result });
  }

  // Step 3: Analyze results
  console.log('\n📊 Diagnostic Results:');
  console.log('======================');
  
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  console.log(`✅ Successful: ${successful.length}/${results.length}`);
  console.log(`❌ Failed: ${failed.length}/${results.length}`);

  if (failed.length === 0) {
    console.log('\n🎉 All critical endpoints are working!');
    console.log('✅ Process access issues have been resolved');
    console.log('✅ API routes are properly configured');
    console.log('✅ Next.js runtime is working correctly');
  } else {
    console.log('\n⚠️ Some endpoints are still failing:');
    failed.forEach(result => {
      console.log(`   • ${result.name}: ${result.error || 'Unknown error'}`);
    });

    // Check for specific process-related errors
    const processErrors = failed.filter(r => 
      r.error && (
        r.error.includes('process is not defined') || 
        r.error.includes('process')
      )
    );

    if (processErrors.length > 0) {
      console.log('\n🚨 Process-related errors detected:');
      processErrors.forEach(error => {
        console.log(`   • ${error.name}: ${error.error}`);
      });
      
      console.log('\n🔧 Troubleshooting steps:');
      console.log('1. Check API route runtime configuration');
      console.log('2. Ensure "export const runtime = \'nodejs\'" is in route files');
      console.log('3. Restart the development server');
      console.log('4. Check for middleware conflicts');
    }
  }

  // Step 4: Provide next steps
  if (successful.length > 0) {
    console.log('\n📝 Next Steps:');
    if (successful.length === results.length) {
      console.log('✅ All systems operational - you can now use the API');
      console.log('✅ Test the full application with your front-end');
    } else {
      console.log('⚠️ Partial functionality available');
      console.log('🔧 Focus on fixing the failed endpoints above');
      console.log('💡 The working endpoints indicate the core system is functional');
    }
  }

  console.log('\n🏁 Diagnostic completed!');
  process.exit(failed.length > 0 ? 1 : 0);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n\n⏹️ Diagnostic interrupted by user');
  process.exit(130);
});

// Run diagnostics
runDiagnostics().catch(error => {
  console.error('💥 Diagnostic failed:', error);
  process.exit(1);
});