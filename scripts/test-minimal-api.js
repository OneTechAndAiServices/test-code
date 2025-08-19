#!/usr/bin/env node

/**
 * Minimal API Test Script
 * Tests the simplified API routes to verify basic functionality
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';

async function testEndpoint(path, name) {
  return new Promise((resolve) => {
    console.log(`🧪 Testing ${name} (${path})...`);
    
    const req = http.get(`${BASE_URL}${path}`, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        const status = res.statusCode;
        const icon = status === 200 ? '✅' : '❌';
        
        console.log(`${icon} ${name}: ${status} ${res.statusMessage}`);
        
        if (status === 200) {
          try {
            const json = JSON.parse(data);
            console.log(`   Message: ${json.message || 'No message'}`);
            if (json.success !== undefined) {
              console.log(`   Success: ${json.success}`);
            }
            if (json.error) {
              console.log(`   Error: ${json.error}`);
            }
          } catch (parseError) {
            console.log(`   Raw data: ${data.substring(0, 100)}...`);
          }
          resolve(true);
        } else {
          try {
            const json = JSON.parse(data);
            if (json.error) {
              console.log(`   Error: ${json.error}`);
              
              // Check for specific process errors
              if (json.error.includes('process is not defined')) {
                console.log(`   🚨 PROCESS ERROR DETECTED!`);
              }
            }
          } catch (parseError) {
            console.log(`   Raw error: ${data.substring(0, 100)}...`);
          }
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log(`💥 ${name}: ${error.message}`);
      resolve(false);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      console.log(`⏰ ${name}: Timeout`);
      resolve(false);
    });
  });
}

async function main() {
  console.log('🔬 Minimal API Routes Test');
  console.log('==========================');
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`Time: ${new Date().toISOString()}\n`);

  const endpoints = [
    { path: '/api/simple', name: 'Ultra Simple' },
    { path: '/api/ping', name: 'Ping Test' },
    { path: '/api/health', name: 'Health Check' },
    { path: '/api', name: 'API Root' }
  ];

  const results = [];
  
  for (const endpoint of endpoints) {
    const success = await testEndpoint(endpoint.path, endpoint.name);
    results.push({ ...endpoint, success });
    console.log(''); // Empty line
  }

  console.log('📊 Results Summary:');
  console.log('===================');
  
  const passed = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  
  console.log(`✅ Passed: ${passed}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);

  if (passed === 0) {
    console.log('\n🚨 ALL TESTS FAILED!');
    console.log('🔧 Possible issues:');
    console.log('   • Next.js development server is not running');
    console.log('   • Server is running on different port');
    console.log('   • API routes are not being served properly');
    console.log('\n💡 Try:');
    console.log('   • npm run dev (start/restart server)');
    console.log('   • Check server console for errors');
    console.log('   • Verify you\'re in the project root directory');
  } else if (failed === 0) {
    console.log('\n🎉 ALL TESTS PASSED!');
    console.log('✅ Minimal API routes are working correctly');
    console.log('✅ Process access issues have been resolved');
    console.log('✅ Ready to test more complex endpoints');
  } else {
    console.log('\n⚠️ PARTIAL SUCCESS');
    console.log('✅ Some endpoints working - basic connectivity is OK');
    console.log('❌ Some endpoints failing - check specific errors above');
    
    const failedEndpoints = results.filter(r => !r.success);
    console.log('\n🔧 Failed endpoints:');
    failedEndpoints.forEach(endpoint => {
      console.log(`   • ${endpoint.name} (${endpoint.path})`);
    });
  }

  console.log('\n🏁 Test completed!');
  process.exit(failed > 0 ? 1 : 0);
}

main().catch(error => {
  console.error('💥 Test failed:', error);
  process.exit(1);
});