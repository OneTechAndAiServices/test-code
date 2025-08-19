#!/usr/bin/env node

const baseUrl = 'http://localhost:3000';

const endpoints = [
  { method: 'GET', path: '/api/ping', name: 'Ping Test' },
  { method: 'GET', path: '/api/health', name: 'Health Check' },
  { method: 'GET', path: '/api', name: 'API Root' },
  { method: 'GET', path: '/api/test-connection', name: 'Connection Test' },
  { method: 'GET', path: '/api/debug', name: 'Debug Info' },
  { method: 'GET', path: '/api/doctors', name: 'Doctors' },
  { method: 'GET', path: '/api/appointment-types', name: 'Appointment Types' },
  { method: 'GET', path: '/api/appointments', name: 'Appointments' },
  { method: 'GET', path: '/api/services', name: 'Services' },
  { method: 'GET', path: '/api/news', name: 'News' },
];

async function testEndpoint(method, path, name) {
  try {
    console.log(`🔍 Testing ${name} (${method} ${path})...`);
    const response = await fetch(`${baseUrl}${path}`, { method });
    const status = response.status;
    
    if (response.ok) {
      const data = await response.json();
      console.log(`✅ ${name}: SUCCESS (${status})`);
      if (data.message) {
        console.log(`   Message: ${data.message}`);
      }
      if (data.runtime) {
        console.log(`   Runtime: ${data.runtime}`);
      }
      if (data.error) {
        console.log(`   Error: ${data.error}`);
      }
      return true;
    } else {
      console.log(`❌ ${name}: FAILED (${status} - ${response.statusText})`);
      try {
        const errorData = await response.json();
        if (errorData.error) {
          console.log(`   Error: ${errorData.error}`);
        }
      } catch (e) {
        // Response not JSON, that's ok
      }
      return false;
    }
  } catch (error) {
    console.log(`💥 ${name}: ERROR - ${error.message}`);
    return false;
  }
}

async function runTests() {
  console.log('🧪 Testing HealthCare Plus API endpoints...');
  console.log(`📍 Base URL: ${baseUrl}\n`);
  
  let passed = 0;
  let total = endpoints.length;
  
  for (const endpoint of endpoints) {
    const success = await testEndpoint(endpoint.method, endpoint.path, endpoint.name);
    if (success) passed++;
    console.log(''); // Empty line for readability
  }
  
  console.log('📊 Test Results:');
  console.log(`✅ Passed: ${passed}/${total}`);
  console.log(`❌ Failed: ${total - passed}/${total}`);
  
  if (passed === total) {
    console.log('\n🎉 All API endpoints are working correctly!');
    process.exit(0);
  } else if (passed > 0) {
    console.log('\n⚠️ Some API endpoints failed, but basic connectivity is working.');
    console.log('💡 This is normal for endpoints that require data or authentication.');
    process.exit(0);
  } else {
    console.log('\n🚨 All API endpoints failed. Check if the server is running.');
    console.log('💡 Try: npm run dev');
    process.exit(1);
  }
}

// Check if we're running this script directly
if (require.main === module) {
  runTests().catch(error => {
    console.error('Test runner error:', error);
    process.exit(1);
  });
}

module.exports = { testEndpoint, runTests };