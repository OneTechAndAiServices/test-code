class ApiService {
  constructor() {
    // Safe environment variable access for browser compatibility
    this.baseURL = this.getEnvVar('NEXT_PUBLIC_API_URL') || '/api';
    this.timeout = 10000; // 10 seconds
    this.retryAttempts = 3;
    this.retryDelay = 1000; // 1 second
    this.debugMode = this.isDevelopment();
    
    // Initialize connection check
    this.connectionChecked = false;
    this.connectionStatus = null;
  }

  // Safe environment variable getter
  getEnvVar(name) {
    try {
      // Check if we're in a browser environment
      if (typeof window !== 'undefined') {
        // In browser, only NEXT_PUBLIC_ variables are available
        return window.ENV?.[name] || null;
      }
      // In server environment, process.env is available
      if (typeof process !== 'undefined' && process.env) {
        return process.env[name] || null;
      }
      return null;
    } catch (error) {
      console.warn(`Failed to access environment variable ${name}:`, error);
      return null;
    }
  }

  // Check if we're in development mode
  isDevelopment() {
    try {
      const nodeEnv = this.getEnvVar('NODE_ENV');
      if (nodeEnv) {
        return nodeEnv === 'development';
      }
      
      // In browser, check for development indicators
      if (typeof window !== 'undefined') {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.port === '3000';
      }
      
      return true; // Default to development mode for safety
    } catch (error) {
      return true; // Default to development mode for safety
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      timeout: this.timeout,
      ...options,
    };

    // Add request body if provided
    if (options.body && typeof options.body === 'object') {
      config.body = JSON.stringify(options.body);
    }

    for (let attempt = 1; attempt <= this.retryAttempts; attempt++) {
      try {
        if (this.debugMode) {
          console.log(`🌐 API Request [${attempt}/${this.retryAttempts}]: ${config.method || 'GET'} ${url}`);
        }
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        
        const response = await fetch(url, {
          ...config,
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);

        // Enhanced error handling for different status codes
        if (!response.ok) {
          let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
          let errorDetails = null;
          
          // Try to get more detailed error information
          try {
            const errorData = await response.json();
            if (errorData.error) {
              errorMessage = errorData.error;
            } else if (errorData.message) {
              errorMessage = errorData.message;
            }
            errorDetails = errorData;
          } catch (parseError) {
            // If we can't parse the error response, use the default message
          }

          // Special handling for 404 errors
          if (response.status === 404) {
            console.warn(`🔍 API Endpoint not found: ${url}`);
            console.warn(`💡 Debugging suggestions:`);
            console.warn(`   • Check if Next.js development server is running`);
            console.warn(`   • Verify the API route exists at: /app/api${endpoint}/route.js`);
            console.warn(`   • Try the debug endpoint: ${this.baseURL}/debug`);
            console.warn(`   • Try the ping endpoint: ${this.baseURL}/ping`);
            
            if (this.debugMode) {
              console.warn(`   • Current working directory: ${process?.cwd?.() || 'unknown'}`);
              console.warn(`   • Base URL: ${this.baseURL}`);
            }
            
            throw new Error(`API_ENDPOINT_NOT_FOUND: ${endpoint}`);
          }

          throw new Error(errorMessage);
        }

        const data = await response.json();
        
        if (this.debugMode) {
          console.log(`✅ API Success: ${config.method || 'GET'} ${url}`, {
            status: response.status,
            dataType: Array.isArray(data.data) ? `array[${data.data.length}]` : typeof data.data
          });
        }
        
        return {
          success: true,
          data: data.data || data,
          message: data.message || 'Success'
        };

      } catch (error) {
        if (this.debugMode) {
          console.error(`❌ API Error [${attempt}/${this.retryAttempts}]:`, {
            error: error.message,
            url,
            method: config.method || 'GET'
          });
        }
        
        // Don't retry on client errors (4xx) or endpoint not found
        if (error.message.includes('HTTP 4') || error.message.includes('API_ENDPOINT_NOT_FOUND')) {
          throw error;
        }

        // Don't retry on network abort
        if (error.name === 'AbortError') {
          throw new Error('Request timeout');
        }

        // Retry on network errors or server errors
        if (attempt < this.retryAttempts) {
          const delay = this.retryDelay * attempt;
          if (this.debugMode) {
            console.log(`⏳ Retrying in ${delay}ms...`);
          }
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }

        // All attempts failed
        if (error.message.includes('fetch')) {
          throw new Error('API_NOT_AVAILABLE');
        }
        
        throw error;
      }
    }
  }

  // Basic connectivity test using ping endpoint
  async testPing() {
    try {
      console.log('🏓 Testing basic API connectivity with ping...');
      const response = await this.request('/ping', { method: 'GET' });
      console.log('✅ Ping test successful');
      return {
        success: true,
        message: 'Basic connectivity confirmed',
        data: response.data
      };
    } catch (error) {
      console.log('❌ Ping test failed:', error.message);
      return {
        success: false,
        message: 'Basic connectivity failed',
        error: error.message
      };
    }
  }

  // Get debug information from the API
  async getDebugInfo() {
    try {
      console.log('🔍 Fetching API debug information...');
      const response = await this.request('/debug', { method: 'GET' });
      console.log('✅ Debug info retrieved successfully');
      return response;
    } catch (error) {
      console.log('❌ Debug info request failed:', error.message);
      return {
        success: false,
        message: 'Debug info unavailable',
        error: error.message
      };
    }
  }

  // Comprehensive connection test
  async testConnection() {
    try {
      console.log('🔧 Running comprehensive API connection test...');
      console.log(`📍 Base URL: ${this.baseURL}`);
      
      const results = {
        baseURL: this.baseURL,
        timestamp: new Date().toISOString(),
        tests: {}
      };

      // Test 1: Basic ping
      console.log('1️⃣ Testing basic ping...');
      const pingResult = await this.testPing();
      results.tests.ping = pingResult;

      // Test 2: Debug endpoint
      console.log('2️⃣ Testing debug endpoint...');
      const debugResult = await this.getDebugInfo();
      results.tests.debug = debugResult;

      // Test 3: API root
      console.log('3️⃣ Testing API root...');
      try {
        const rootResult = await this.request('/', { method: 'GET' });
        results.tests.root = {
          success: true,
          message: 'Root endpoint accessible',
          data: rootResult.data
        };
      } catch (error) {
        results.tests.root = {
          success: false,
          message: 'Root endpoint failed',
          error: error.message
        };
      }

      const successfulTests = Object.values(results.tests).filter(test => test.success).length;
      const totalTests = Object.keys(results.tests).length;

      console.log(`📊 Connection test completed: ${successfulTests}/${totalTests} tests passed`);

      return {
        success: successfulTests > 0,
        message: `API connection test: ${successfulTests}/${totalTests} tests passed`,
        results,
        recommendations: this.getConnectionRecommendations(results.tests)
      };
      
    } catch (error) {
      console.error('❌ Connection test failed:', error.message);
      return {
        success: false,
        message: 'Connection test failed completely',
        error: error.message,
        recommendations: [
          'Check if Next.js development server is running (npm run dev)',
          'Verify you are accessing the correct port (usually 3000)',
          'Check for any error messages in the Next.js console',
          'Try restarting the development server'
        ]
      };
    }
  }

  // Get recommendations based on test results
  getConnectionRecommendations(testResults) {
    const recommendations = [];
    
    if (!testResults.ping?.success) {
      recommendations.push('Basic connectivity failed - check if Next.js server is running');
    }
    
    if (!testResults.debug?.success) {
      recommendations.push('Debug endpoint unavailable - verify API routes are properly configured');
    }
    
    if (!testResults.root?.success) {
      recommendations.push('Root API endpoint failed - check Next.js app router configuration');
    }

    if (recommendations.length === 0) {
      recommendations.push('All basic tests passed - API connectivity is working');
    }

    return recommendations;
  }

  // Enhanced health check with fallback testing
  async checkHealth() {
    try {
      // First try the dedicated health endpoint
      const response = await this.request('/health', { method: 'GET' });
      console.log('🟢 API Health Check: PASSED');
      return response;
    } catch (error) {
      console.log('🔴 Health endpoint failed, trying alternatives...');
      
      // Fallback to ping endpoint
      try {
        const pingResult = await this.testPing();
        if (pingResult.success) {
          console.log('🟡 API Ping Check: PASSED (health endpoint unavailable)');
          return {
            success: true,
            message: 'API responsive via ping (health endpoint unavailable)',
            data: pingResult.data,
            fallback: true
          };
        }
      } catch (pingError) {
        console.log('🔴 Ping also failed');
      }

      // Final fallback to debug endpoint
      try {
        const debugResult = await this.getDebugInfo();
        if (debugResult.success) {
          console.log('🟡 API Debug Check: PASSED (other endpoints unavailable)');
          return {
            success: true,
            message: 'API responsive via debug endpoint',
            data: debugResult.data,
            fallback: true
          };
        }
      } catch (debugError) {
        console.log('🔴 Debug also failed');
      }
      
      return { 
        success: false, 
        message: 'All API endpoints unavailable',
        error: error.message,
        suggestions: [
          'Restart the Next.js development server',
          'Check if the server is running on the correct port',
          'Verify API routes exist in /app/api/ directory',
          'Check browser console for CORS or network errors',
          'Try accessing ' + this.baseURL + '/ping directly in browser'
        ]
      };
    }
  }

  // Authentication
  async login(credentials) {
    try {
      return await this.request('/auth/login', {
        method: 'POST',
        body: credentials
      });
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  async verifyAuth(token) {
    try {
      return await this.request('/auth/verify', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (error) {
      throw new Error(`Authentication verification failed: ${error.message}`);
    }
  }

  // Doctors API
  async getDoctors() {
    try {
      return await this.request('/doctors', { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch doctors: ${error.message}`);
    }
  }

  async getDoctor(doctorId) {
    try {
      return await this.request(`/doctors/${doctorId}`, { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch doctor: ${error.message}`);
    }
  }

  async createDoctor(doctorData) {
    try {
      return await this.request('/doctors', {
        method: 'POST',
        body: doctorData
      });
    } catch (error) {
      throw new Error(`Failed to create doctor: ${error.message}`);
    }
  }

  async updateDoctor(doctorId, updates) {
    try {
      return await this.request(`/doctors/${doctorId}`, {
        method: 'PUT',
        body: updates
      });
    } catch (error) {
      throw new Error(`Failed to update doctor: ${error.message}`);
    }
  }

  async deleteDoctor(doctorId) {
    try {
      return await this.request(`/doctors/${doctorId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      throw new Error(`Failed to delete doctor: ${error.message}`);
    }
  }

  // Appointments API
  async getAppointments(doctorId = null) {
    try {
      const endpoint = doctorId ? `/appointments?doctorId=${doctorId}` : '/appointments';
      return await this.request(endpoint, { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch appointments: ${error.message}`);
    }
  }

  async getAppointment(appointmentId) {
    try {
      return await this.request(`/appointments/${appointmentId}`, { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch appointment: ${error.message}`);
    }
  }

  async createAppointment(appointmentData) {
    try {
      return await this.request('/appointments', {
        method: 'POST',
        body: appointmentData
      });
    } catch (error) {
      throw new Error(`Failed to create appointment: ${error.message}`);
    }
  }

  async updateAppointment(appointmentId, updates) {
    try {
      return await this.request(`/appointments/${appointmentId}`, {
        method: 'PUT',
        body: updates
      });
    } catch (error) {
      throw new Error(`Failed to update appointment: ${error.message}`);
    }
  }

  async deleteAppointment(appointmentId) {
    try {
      return await this.request(`/appointments/${appointmentId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      throw new Error(`Failed to delete appointment: ${error.message}`);
    }
  }

  async verifyAppointment(appointmentId, verificationData) {
    try {
      return await this.request(`/appointments/${appointmentId}/verify`, {
        method: 'POST',
        body: verificationData
      });
    } catch (error) {
      throw new Error(`Failed to verify appointment: ${error.message}`);
    }
  }

  // Appointment Types API
  async getAppointmentTypes() {
    try {
      return await this.request('/appointment-types', { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch appointment types: ${error.message}`);
    }
  }

  async createAppointmentType(typeData) {
    try {
      return await this.request('/appointment-types', {
        method: 'POST',
        body: typeData
      });
    } catch (error) {
      throw new Error(`Failed to create appointment type: ${error.message}`);
    }
  }

  async updateAppointmentType(typeId, updates) {
    try {
      return await this.request(`/appointment-types/${typeId}`, {
        method: 'PUT',
        body: updates
      });
    } catch (error) {
      throw new Error(`Failed to update appointment type: ${error.message}`);
    }
  }

  async deleteAppointmentType(typeId) {
    try {
      return await this.request(`/appointment-types/${typeId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      throw new Error(`Failed to delete appointment type: ${error.message}`);
    }
  }

  // Services API
  async getServices() {
    try {
      return await this.request('/services', { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch services: ${error.message}`);
    }
  }

  async createService(serviceData) {
    try {
      return await this.request('/services', {
        method: 'POST',
        body: serviceData
      });
    } catch (error) {
      throw new Error(`Failed to create service: ${error.message}`);
    }
  }

  async updateService(serviceId, updates) {
    try {
      return await this.request(`/services/${serviceId}`, {
        method: 'PUT',
        body: updates
      });
    } catch (error) {
      throw new Error(`Failed to update service: ${error.message}`);
    }
  }

  async deleteService(serviceId) {
    try {
      return await this.request(`/services/${serviceId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      throw new Error(`Failed to delete service: ${error.message}`);
    }
  }

  // News API
  async getNews() {
    try {
      return await this.request('/news', { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch news: ${error.message}`);
    }
  }

  async createNewsArticle(articleData) {
    try {
      return await this.request('/news', {
        method: 'POST',
        body: articleData
      });
    } catch (error) {
      throw new Error(`Failed to create news article: ${error.message}`);
    }
  }

  async updateNewsArticle(articleId, updates) {
    try {
      return await this.request(`/news/${articleId}`, {
        method: 'PUT',
        body: updates
      });
    } catch (error) {
      throw new Error(`Failed to update news article: ${error.message}`);
    }
  }

  async deleteNewsArticle(articleId) {
    try {
      return await this.request(`/news/${articleId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      throw new Error(`Failed to delete news article: ${error.message}`);
    }
  }

  // File upload
  async uploadFile(file, type = 'general') {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      return await this.request('/upload', {
        method: 'POST',
        body: formData,
        headers: {} // Let browser set Content-Type for FormData
      });
    } catch (error) {
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }

  // Email services
  async sendEmail(emailData) {
    try {
      return await this.request('/email/send', {
        method: 'POST',
        body: emailData
      });
    } catch (error) {
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }

  async sendNotification(notificationData) {
    try {
      return await this.request('/notifications/send', {
        method: 'POST',
        body: notificationData
      });
    } catch (error) {
      throw new Error(`Failed to send notification: ${error.message}`);
    }
  }

  // System utilities
  async getSystemInfo() {
    try {
      return await this.request('/system/info', { method: 'GET' });
    } catch (error) {
      throw new Error(`Failed to fetch system info: ${error.message}`);
    }
  }

  async clearCache(type = null) {
    try {
      const endpoint = type ? `/system/cache/clear?type=${type}` : '/system/cache/clear';
      return await this.request(endpoint, { method: 'POST' });
    } catch (error) {
      throw new Error(`Failed to clear cache: ${error.message}`);
    }
  }
}

// Create singleton instance
const apiService = new ApiService();

export default apiService;