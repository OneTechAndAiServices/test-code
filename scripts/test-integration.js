#!/usr/bin/env node

/**
 * Healthcare Plus - Integration Test Script
 * Tests all API endpoints and system integration
 * Run with: node scripts/test-integration.js
 */

const https = require('https');
const http = require('http');

// Configuration
const BASE_URL = process.env.VERCEL_URL ? 
  `https://${process.env.VERCEL_URL}` : 
  'http://localhost:3000';

const TIMEOUT = 10000; // 10 seconds

// ANSI color codes for console output
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bold: '\x1b[1m'
};

// Test results storage
const testResults = [];
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

// Utility functions
function log(message, color = 'white') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green');
}

function logError(message) {
  log(`❌ ${message}`, 'red');
}

function logInfo(message) {
  log(`ℹ️  ${message}`, 'blue');
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow');
}

// HTTP request wrapper
function makeRequest(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Healthcare-Plus-Integration-Test/1.0'
      },
      timeout: TIMEOUT
    };

    const client = url.protocol === 'https:' ? https : http;
    
    const req = client.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsedBody = body ? JSON.parse(body) : {};
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: parsedBody,
            rawBody: body
          });
        } catch (parseError) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: null,
            rawBody: body,
            parseError: parseError.message
          });
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

// Test functions
async function testApiEndpoint(name, path, expectedStatus = 200, method = 'GET', data = null) {
  totalTests++;
  const startTime = Date.now();
  
  try {
    const response = await makeRequest(path, method, data);
    const duration = Date.now() - startTime;
    
    if (response.statusCode === expectedStatus) {
      passedTests++;
      logSuccess(`${name}: ${response.statusCode} (${duration}ms)`);
      testResults.push({
        name,
        status: 'PASS',
        duration,
        statusCode: response.statusCode,
        path
      });
      return true;
    } else {
      failedTests++;
      logError(`${name}: Expected ${expectedStatus}, got ${response.statusCode} (${duration}ms)`);
      testResults.push({
        name,
        status: 'FAIL',
        duration,
        statusCode: response.statusCode,
        path,
        error: `Status code mismatch`
      });
      return false;
    }
  } catch (error) {
    failedTests++;
    const duration = Date.now() - startTime;
    logError(`${name}: ${error.message} (${duration}ms)`);
    testResults.push({
      name,
      status: 'ERROR',
      duration,
      path,
      error: error.message
    });
    return false;
  }
}

async function testAdminPanelIntegration() {
  log('\n📊 Testing Admin Panel Integration...', 'cyan');
  
  // Test admin login endpoint
  await testApiEndpoint('Admin Login Endpoint', '/api/auth/login', 405, 'GET'); // Should be Method Not Allowed for GET
  
  // Test data endpoints that admin panel uses
  await testApiEndpoint('Doctors API', '/api/doctors', 200);
  await testApiEndpoint('Appointments API', '/api/appointments', 200);
  await testApiEndpoint('Services API', '/api/services', 200);
  await testApiEndpoint('News API', '/api/news', 200);
  
  log('Admin Panel Integration Tests Completed', 'cyan');
}

async function testDoctorPanelIntegration() {
  log('\n👨‍⚕️ Testing Doctor Panel Integration...', 'cyan');
  
  // Test endpoints that doctor panel uses
  await testApiEndpoint('Doctor Profile Access', '/api/doctors', 200);
  await testApiEndpoint('Doctor Appointments', '/api/appointments', 200);
  await testApiEndpoint('Appointment Verification', '/api/appointments/verify', 405, 'GET'); // POST endpoint
  
  log('Doctor Panel Integration Tests Completed', 'cyan');
}

async function testApiConnectivity() {
  log('\n🌐 Testing API Connectivity...', 'blue');
  
  await testApiEndpoint('API Root', '/api', 200);
  await testApiEndpoint('Health Check', '/api/health', 200);
  await testApiEndpoint('Ping Test', '/api/ping', 200);
  await testApiEndpoint('Simple Test', '/api/simple', 200);
  await testApiEndpoint('Debug Endpoint', '/api/debug', 200);
  await testApiEndpoint('Connection Test', '/api/test-connection', 200);
  
  log('API Connectivity Tests Completed', 'blue');
}

async function testDataIntegrity() {
  log('\n🗄️ Testing Data Integrity...', 'magenta');
  
  try {
    // Test doctors data structure
    const doctorsResponse = await makeRequest('/api/doctors');
    if (doctorsResponse.statusCode === 200 && Array.isArray(doctorsResponse.body)) {
      const doctors = doctorsResponse.body;
      const hasValidStructure = doctors.every(doc => 
        doc.id && doc.firstName && doc.lastName && doc.specialization
      );
      
      if (hasValidStructure) {
        passedTests++;
        logSuccess(`Doctors Data Structure: Valid (${doctors.length} doctors)`);
      } else {
        failedTests++;
        logError('Doctors Data Structure: Invalid - Missing required fields');
      }
      totalTests++;
    }
    
    // Test appointments data structure
    const appointmentsResponse = await makeRequest('/api/appointments');
    if (appointmentsResponse.statusCode === 200 && Array.isArray(appointmentsResponse.body)) {
      const appointments = appointmentsResponse.body;
      const hasValidStructure = appointments.every(apt => 
        apt.id && apt.patientName && apt.date && apt.time
      );
      
      if (hasValidStructure) {
        passedTests++;
        logSuccess(`Appointments Data Structure: Valid (${appointments.length} appointments)`);
      } else {
        failedTests++;
        logError('Appointments Data Structure: Invalid - Missing required fields');
      }
      totalTests++;
    }
    
  } catch (error) {
    failedTests++;
    totalTests++;
    logError(`Data Integrity Test Error: ${error.message}`);
  }
  
  log('Data Integrity Tests Completed', 'magenta');
}

async function testErrorHandling() {
  log('\n🚨 Testing Error Handling...', 'yellow');
  
  // Test non-existent endpoints
  await testApiEndpoint('Non-existent Endpoint', '/api/nonexistent', 404);
  await testApiEndpoint('Invalid Doctor ID', '/api/doctors/invalid-id', 404);
  
  log('Error Handling Tests Completed', 'yellow');
}

// Performance test
async function testPerformance() {
  log('\n⚡ Testing Performance...', 'cyan');
  
  const performanceTests = [
    { name: 'API Root Performance', path: '/api' },
    { name: 'Doctors API Performance', path: '/api/doctors' },
    { name: 'Appointments API Performance', path: '/api/appointments' }
  ];
  
  for (const test of performanceTests) {
    const startTime = Date.now();
    try {
      await makeRequest(test.path);
      const duration = Date.now() - startTime;
      
      if (duration < 1000) {
        logSuccess(`${test.name}: ${duration}ms (Excellent)`);
      } else if (duration < 3000) {
        logWarning(`${test.name}: ${duration}ms (Acceptable)`);
      } else {
        logError(`${test.name}: ${duration}ms (Slow)`);
      }
    } catch (error) {
      logError(`${test.name}: Failed - ${error.message}`);
    }
  }
  
  log('Performance Tests Completed', 'cyan');
}

// Generate test report
function generateReport() {
  log('\n📋 Test Report', 'bold');
  log('='.repeat(50), 'white');
  
  log(`Total Tests: ${totalTests}`, 'white');
  log(`Passed: ${passedTests}`, 'green');
  log(`Failed: ${failedTests}`, 'red');
  log(`Success Rate: ${Math.round((passedTests / totalTests) * 100)}%`, 'white');
  
  if (failedTests > 0) {
    log('\n❌ Failed Tests:', 'red');
    testResults
      .filter(test => test.status !== 'PASS')
      .forEach(test => {
        log(`  • ${test.name}: ${test.error || 'Status code mismatch'}`, 'red');
      });
  }
  
  log('\n🔍 Recommendations:', 'blue');
  
  if (failedTests === 0) {
    log('  ✅ All systems operational!', 'green');
    log('  ✅ Admin and doctor panels are fully integrated', 'green');
    log('  ✅ API endpoints are responding correctly', 'green');
  } else {
    log('  ⚠️  Some tests failed - please review the errors above', 'yellow');
    log('  ⚠️  Check API endpoint implementations', 'yellow');
    log('  ⚠️  Verify database connections', 'yellow');
  }
  
  // Environment-specific recommendations
  if (BASE_URL.includes('localhost')) {
    log('  💡 Running on localhost - ensure development server is running', 'blue');
  } else {
    log('  💡 Running on deployed environment - check production logs for errors', 'blue');
  }
  
  log('\n🚀 Next Steps:', 'cyan');
  log('  1. Access admin panel at: /admin', 'cyan');
  log('  2. Access doctor panel at: /doctor', 'cyan');
  log('  3. Run integration tests in browser at: /?test=true', 'cyan');
  log('  4. Monitor API performance and errors', 'cyan');
}

// Main test execution
async function runIntegrationTests() {
  log('🏥 Healthcare Plus - Integration Test Suite', 'bold');
  log(`Testing against: ${BASE_URL}`, 'white');
  log('='.repeat(50), 'white');
  
  const startTime = Date.now();
  
  try {
    await testApiConnectivity();
    await testAdminPanelIntegration();
    await testDoctorPanelIntegration();
    await testDataIntegrity();
    await testErrorHandling();
    await testPerformance();
    
    const totalDuration = Date.now() - startTime;
    
    log('\n✅ Integration Tests Completed!', 'green');
    log(`Total execution time: ${totalDuration}ms`, 'white');
    
    generateReport();
    
    // Exit with appropriate code
    process.exit(failedTests > 0 ? 1 : 0);
    
  } catch (error) {
    logError(`Test suite execution failed: ${error.message}`);
    process.exit(1);
  }
}

// Handle process signals
process.on('SIGINT', () => {
  log('\n\n⏹️  Test execution interrupted', 'yellow');
  generateReport();
  process.exit(1);
});

process.on('unhandledRejection', (error) => {
  logError(`Unhandled rejection: ${error.message}`);
  process.exit(1);
});

// Run the tests
if (require.main === module) {
  runIntegrationTests();
}

module.exports = {
  runIntegrationTests,
  testApiEndpoint,
  makeRequest
};