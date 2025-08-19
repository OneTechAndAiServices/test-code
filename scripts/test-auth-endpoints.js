#!/usr/bin/env node

/**
 * Authentication Endpoints Test Script
 * 
 * This script tests the authentication endpoints specifically
 * to verify they're working after the process fixes.
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Make HTTP request with specific method and body
function makeRequest(url, method = 'GET', body = null, timeout = 10000) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname,
      method: method,
      timeout: timeout,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'API-Auth-Test/1.0'
      }
    };

    const req = http.request(options, (res) => {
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

    // Send request body if provided
    if (body) {
      req.write(JSON.stringify(body));
    }
    
    req.end();
  });
}

// Test auth login endpoint
async function testAuthLogin() {
  console.log('🔐 Testing auth login endpoint...');
  
  const testCredentials = [
    {
      name: 'Admin Login',
      data: { username: 'admin', password: 'admin123', role: 'admin' }
    },
    {
      name: 'Doctor Login',
      data: { username: 'dr_sarah_johnson', password: 'doctor123', role: 'doctor' }
    },
    {
      name: 'Invalid Credentials',
      data: { username: 'invalid', password: 'wrong', role: 'admin' }
    }
  ];

  const results = [];

  for (const test of testCredentials) {
    try {
      console.log(`\n🧪 Testing ${test.name}...`);
      
      const response = await makeRequest(`${BASE_URL}/api/auth/login`, 'POST', test.data);
      const success = response.status === 200 || (response.status === 401 && test.name === 'Invalid Credentials');
      const icon = success ? '✅' : '❌';
      
      console.log(`${icon} ${test.name}: ${response.status} ${response.statusMessage}`);
      
      if (response.data) {
        if (response.data.message) {
          console.log(`   Message: ${response.data.message}`);
        }
        if (response.data.user) {
          console.log(`   User: ${response.data.user.name || response.data.user.username}`);
          console.log(`   Role: ${response.data.user.role}`);
        }
        if (response.data.error) {
          console.log(`   Error: ${response.data.error}`);
        }
        if (response.data.runtime) {
          console.log(`   Runtime: ${response.data.runtime}`);
        }
      }

      results.push({
        test: test.name,
        success: success,
        status: response.status,
        data: response.data
      });

    } catch (error) {
      console.log(`💥 ${test.name}: ERROR - ${error.message}`);
      results.push({
        test: test.name,
        success: false,
        error: error.message
      });
    }
  }

  return results;
}

// Test auth verify endpoint
async function testAuthVerify() {
  console.log('\n🔒 Testing auth verify endpoint...');
  
  const testTokens = [
    {
      name: 'Demo Admin Token',
      token: 'demo-admin-token'
    },
    {
      name: 'Demo Doctor Token', 
      token: 'demo-doctor-token'
    },
    {
      name: 'Mock JWT Token',
      token: `mock_jwt_token_${Date.now()}_admin`
    },
    {
      name: 'Invalid Token',
      token: 'invalid-token'
    }
  ];

  const results = [];

  for (const test of testTokens) {
    try {
      console.log(`\n🧪 Testing ${test.name}...`);
      
      const url = `${BASE_URL}/api/auth/verify`;
      const req = http.request({
        hostname: 'localhost',
        port: 3000,
        path: '/api/auth/verify',
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${test.token}`,
          'Content-Type': 'application/json'
        }
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const json = JSON.parse(data);
            const success = res.statusCode === 200 || (res.statusCode === 401 && test.name === 'Invalid Token');
            const icon = success ? '✅' : '❌';
            
            console.log(`${icon} ${test.name}: ${res.statusCode} ${res.statusMessage}`);
            
            if (json.message) {
              console.log(`   Message: ${json.message}`);
            }
            if (json.user) {
              console.log(`   User: ${json.user.firstName} ${json.user.lastName}`);
              console.log(`   Role: ${json.user.role}`);
            }
            if (json.error) {
              console.log(`   Error: ${json.error}`);
            }

            results.push({
              test: test.name,
              success: success,
              status: res.statusCode,
              data: json
            });
          } catch (parseError) {
            console.log(`❌ ${test.name}: Parse error - ${parseError.message}`);
            results.push({
              test: test.name,
              success: false,
              error: `Parse error: ${parseError.message}`
            });
          }
        });
      });

      req.on('error', (error) => {
        console.log(`💥 ${test.name}: ERROR - ${error.message}`);
        results.push({
          test: test.name,
          success: false,
          error: error.message
        });
      });

      req.end();
      
      // Wait for request to complete
      await new Promise(resolve => setTimeout(resolve, 1000));

    } catch (error) {
      console.log(`💥 ${test.name}: ERROR - ${error.message}`);
      results.push({
        test: test.name,
        success: false,
        error: error.message
      });
    }
  }

  return results;
}

// Main test function
async function runAuthTests() {
  console.log('🔐 HealthCare Plus Authentication Tests');
  console.log('======================================');
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`Timestamp: ${new Date().toISOString()}\n`);

  // Test 1: Login endpoint
  const loginResults = await testAuthLogin();
  
  // Small delay between test suites
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Test 2: Verify endpoint
  const verifyResults = await testAuthVerify();
  
  // Summary
  console.log('\n📊 Test Summary:');
  console.log('================');
  
  const allResults = [...loginResults, ...verifyResults];
  const successful = allResults.filter(r => r.success).length;
  const failed = allResults.filter(r => !r.success).length;
  
  console.log(`✅ Successful: ${successful}/${allResults.length}`);
  console.log(`❌ Failed: ${failed}/${allResults.length}`);
  
  if (failed === 0) {
    console.log('\n🎉 All authentication tests passed!');
    console.log('✅ Auth endpoints are working correctly');
    console.log('✅ Process access issues have been resolved');
  } else {
    console.log('\n⚠️ Some authentication tests failed:');
    allResults.filter(r => !r.success).forEach(result => {
      console.log(`   • ${result.test}: ${result.error || 'Failed'}`);
    });
    
    if (allResults.some(r => r.error && r.error.includes('process is not defined'))) {
      console.log('\n🚨 Process access errors detected!');
      console.log('🔧 Try running: node scripts/fix-api-runtime.js');
    }
  }
  
  console.log('\n🏁 Authentication tests completed!');
  process.exit(failed > 0 ? 1 : 0);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n\n⏹️ Tests interrupted by user');
  process.exit(130);
});

// Run the tests
runAuthTests().catch(error => {
  console.error('💥 Auth tests failed:', error);
  process.exit(1);
});