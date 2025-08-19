const https = require('https');
const http = require('http');

// Comprehensive API testing script
class APITester {
  constructor() {
    this.baseURL = 'http://localhost:3000';
    this.apiPath = '/api';
    this.results = [];
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = {
      'info': '🔵',
      'success': '✅',
      'error': '❌',
      'warning': '⚠️'
    };
    console.log(`${prefix[type]} [${timestamp}] ${message}`);
  }

  async makeRequest(endpoint, options = {}) {
    return new Promise((resolve, reject) => {
      const url = `${this.baseURL}${this.apiPath}${endpoint}`;
      const urlObj = new URL(url);
      
      const requestOptions = {
        hostname: urlObj.hostname,
        port: urlObj.port || 3000,
        path: urlObj.pathname + urlObj.search,
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'HealthCare-Plus-API-Tester/1.0',
          ...options.headers
        },
        timeout: 10000
      };

      if (options.body) {
        requestOptions.headers['Content-Length'] = Buffer.byteLength(options.body);
      }

      const req = http.request(requestOptions, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const jsonData = JSON.parse(data);
            resolve({
              status: res.statusCode,
              headers: res.headers,
              data: jsonData,
              success: res.statusCode >= 200 && res.statusCode < 300
            });
          } catch (error) {
            resolve({
              status: res.statusCode,
              headers: res.headers,
              data: data,
              success: res.statusCode >= 200 && res.statusCode < 300,
              parseError: error.message
            });
          }
        });
      });

      req.on('error', (error) => {
        reject({
          success: false,
          error: error.message,
          code: error.code
        });
      });

      req.on('timeout', () => {
        req.destroy();
        reject({
          success: false,
          error: 'Request timeout',
          code: 'TIMEOUT'
        });
      });

      if (options.body) {
        req.write(options.body);
      }

      req.end();
    });
  }

  async testEndpoint(endpoint, description, options = {}) {
    this.log(`Testing ${endpoint} - ${description}`, 'info');
    
    try {
      const result = await this.makeRequest(endpoint, options);
      
      if (result.success) {
        this.log(`✓ ${endpoint} - PASSED`, 'success');
        this.results.push({
          endpoint,
          description,
          status: 'PASSED',
          statusCode: result.status,
          data: result.data
        });
        
        return result;
      } else {
        this.log(`✗ ${endpoint} - FAILED (${result.status})`, 'error');
        this.results.push({
          endpoint,
          description,
          status: 'FAILED',
          statusCode: result.status,
          error: result.data
        });
        
        return result;
      }
    } catch (error) {
      this.log(`✗ ${endpoint} - ERROR: ${error.error}`, 'error');
      this.results.push({
        endpoint,
        description,
        status: 'ERROR',
        error: error.error,
        code: error.code
      });
      
      return error;
    }
  }

  async runBasicTests() {
    this.log('🚀 Starting comprehensive API tests...', 'info');
    
    // Test 1: Basic connectivity tests
    await this.testEndpoint('/', 'API Root - Information endpoint');
    await this.testEndpoint('/ping', 'Ping - Basic connectivity test');
    await this.testEndpoint('/health', 'Health - Health check endpoint');
    await this.testEndpoint('/debug', 'Debug - System debug information');
    await this.testEndpoint('/simple', 'Simple - Ultra-simple test endpoint');
    await this.testEndpoint('/test', 'Test - Comprehensive test endpoint');
    await this.testEndpoint('/test-connection', 'Test Connection - Connection diagnostics');

    // Test 2: Authentication endpoints
    await this.testEndpoint('/auth/login', 'Auth Login - POST endpoint', {
      method: 'POST',
      body: JSON.stringify({
        username: 'admin',
        password: 'admin123',
        role: 'admin'
      })
    });

    // Test 3: Data endpoints
    await this.testEndpoint('/doctors', 'Doctors - List all doctors');
    await this.testEndpoint('/doctors/1', 'Doctors - Get specific doctor');
    await this.testEndpoint('/appointments', 'Appointments - List appointments');
    await this.testEndpoint('/services', 'Services - List services');
    await this.testEndpoint('/news', 'News - List news articles');
    await this.testEndpoint('/appointment-types', 'Appointment Types - List types');

    // Test 4: Error handling tests
    await this.testEndpoint('/nonexistent', 'Non-existent endpoint (should return 404)');
    await this.testEndpoint('/doctors/999', 'Non-existent doctor (should return 404)');
  }

  async runAdvancedTests() {
    this.log('🔬 Running advanced API tests...', 'info');

    // Test POST endpoints with validation
    await this.testEndpoint('/doctors', 'Create Doctor - Missing required fields (should fail)', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'Test',
        // Missing required fields
      })
    });

    await this.testEndpoint('/appointments', 'Create Appointment - Valid data', {
      method: 'POST',
      body: JSON.stringify({
        patientName: 'Test Patient',
        patientEmail: 'test@example.com',
        patientPhone: '+44 20 1234 5678',
        doctorId: '1',
        appointmentType: 'General Consultation',
        date: '2024-02-01',
        time: '10:00'
      })
    });

    // Test query parameters
    await this.testEndpoint('/doctors?specialization=General', 'Doctors - Filter by specialization');
    await this.testEndpoint('/appointments?status=confirmed', 'Appointments - Filter by status');
    await this.testEndpoint('/services?category=General', 'Services - Filter by category');
  }

  generateReport() {
    const passed = this.results.filter(r => r.status === 'PASSED').length;
    const failed = this.results.filter(r => r.status === 'FAILED').length;
    const errors = this.results.filter(r => r.status === 'ERROR').length;
    const total = this.results.length;

    this.log('\n📊 API TEST REPORT', 'info');
    this.log('═══════════════════════════════════════════', 'info');
    this.log(`Total Tests: ${total}`, 'info');
    this.log(`Passed: ${passed}`, 'success');
    this.log(`Failed: ${failed}`, failed > 0 ? 'error' : 'info');
    this.log(`Errors: ${errors}`, errors > 0 ? 'error' : 'info');
    this.log(`Success Rate: ${((passed / total) * 100).toFixed(1)}%`, 'info');

    if (failed > 0 || errors > 0) {
      this.log('\n❌ FAILED/ERROR TESTS:', 'error');
      this.results
        .filter(r => r.status !== 'PASSED')
        .forEach(result => {
          this.log(`   ${result.endpoint} - ${result.description}`, 'error');
          if (result.error) {
            this.log(`      Error: ${JSON.stringify(result.error)}`, 'error');
          }
        });
    }

    this.log('\n🔧 TROUBLESHOOTING TIPS:', 'info');
    if (errors > 0) {
      this.log('   • Make sure Next.js development server is running (npm run dev)', 'warning');
      this.log('   • Check that you are running this script while the server is active', 'warning');
      this.log('   • Verify the server is accessible at http://localhost:3000', 'warning');
    }
    if (failed > 0) {
      this.log('   • Check the API route files in /app/api/ directory', 'warning');
      this.log('   • Verify all route.js files have proper export const runtime = "nodejs"', 'warning');
      this.log('   • Check browser console for additional error details', 'warning');
    }

    this.log('═══════════════════════════════════════════', 'info');
  }

  async run() {
    try {
      await this.runBasicTests();
      await this.runAdvancedTests();
      this.generateReport();
      
      const passed = this.results.filter(r => r.status === 'PASSED').length;
      const total = this.results.length;
      
      if (passed === total) {
        this.log('🎉 All API tests passed! Your HealthCare Plus API is working correctly.', 'success');
        process.exit(0);
      } else {
        this.log('⚠️ Some API tests failed. Please review the report above.', 'warning');
        process.exit(1);
      }
    } catch (error) {
      this.log(`Fatal error during testing: ${error.message}`, 'error');
      process.exit(1);
    }
  }
}

// Run the tests
if (require.main === module) {
  const tester = new APITester();
  tester.run();
}

module.exports = APITester;