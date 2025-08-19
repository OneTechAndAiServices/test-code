/**
 * API Service for Healthcare Plus
 * Handles all API communications between admin panel and main website
 */

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-domain.com/api' 
  : 'http://localhost:3000/api';

class ApiService {
  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      console.log(`🌐 API Request: ${options.method || 'GET'} ${url}`);
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      console.log(`✅ API Response: ${response.status}`, data.success ? 'Success' : 'Error');
      return data;
    } catch (error) {
      console.error(`❌ API Error:`, error);
      throw error;
    }
  }

  // Services API
  async getServices(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = queryString ? `/services?${queryString}` : '/services';
    return this.request(endpoint);
  }

  async getService(id) {
    return this.request(`/services/${id}`);
  }

  async createService(serviceData) {
    return this.request('/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
  }

  async updateService(id, serviceData) {
    return this.request(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(serviceData),
    });
  }

  async deleteService(id) {
    return this.request(`/services/${id}`, {
      method: 'DELETE',
    });
  }

  // News API
  async getNews(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = queryString ? `/news?${queryString}` : '/news';
    return this.request(endpoint);
  }

  async getNewsArticle(id) {
    return this.request(`/news/${id}`);
  }

  async createNewsArticle(articleData) {
    return this.request('/news', {
      method: 'POST',
      body: JSON.stringify(articleData),
    });
  }

  async updateNewsArticle(id, articleData) {
    return this.request(`/news/${id}`, {
      method: 'PUT',
      body: JSON.stringify(articleData),
    });
  }

  async deleteNewsArticle(id) {
    return this.request(`/news/${id}`, {
      method: 'DELETE',
    });
  }

  async publishNewsArticle(id) {
    return this.updateNewsArticle(id, { status: 'published' });
  }

  // Ticker API
  async getTickerMessages(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = queryString ? `/ticker?${queryString}` : '/ticker';
    return this.request(endpoint);
  }

  async getTickerSettings() {
    return this.request('/ticker?type=settings');
  }

  async getTickerMessage(id) {
    return this.request(`/ticker/${id}`);
  }

  async createTickerMessage(messageData) {
    return this.request('/ticker', {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  }

  async updateTickerMessage(id, messageData) {
    return this.request(`/ticker/${id}`, {
      method: 'PUT',
      body: JSON.stringify(messageData),
    });
  }

  async deleteTickerMessage(id) {
    return this.request(`/ticker/${id}`, {
      method: 'DELETE',
    });
  }

  async updateTickerSettings(settingsData) {
    return this.request('/ticker/settings', {
      method: 'PUT',
      body: JSON.stringify(settingsData),
    });
  }

  // Doctors API (existing)
  async getDoctors(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = queryString ? `/doctors?${queryString}` : '/doctors';
    return this.request(endpoint);
  }

  async getDoctor(id) {
    return this.request(`/doctors/${id}`);
  }

  // Appointments API (existing)
  async getAppointments(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = queryString ? `/appointments?${queryString}` : '/appointments';
    return this.request(endpoint);
  }

  // Content Management
  async getSiteContent() {
    return this.request('/content');
  }

  async updateSiteContent(contentData) {
    return this.request('/content', {
      method: 'PUT',
      body: JSON.stringify(contentData),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }

  // Batch operations for admin panel sync
  async syncDataToWebsite() {
    console.log('🔄 Syncing admin data to website...');
    try {
      const [services, news, ticker] = await Promise.all([
        this.getServices({ isActive: true }),
        this.getNews({ status: 'published' }),
        this.getTickerMessages({ isActive: true }),
      ]);

      console.log('✅ Data sync completed successfully');
      return {
        success: true,
        data: {
          services: services.data || [],
          news: news.data || [],
          ticker: ticker.data || [],
        },
      };
    } catch (error) {
      console.error('❌ Data sync failed:', error);
      throw error;
    }
  }

  // Integration testing
  async testIntegration() {
    console.log('🧪 Testing API integration...');
    const tests = [];

    try {
      // Test services endpoint
      const servicesTest = await this.getServices();
      tests.push({
        name: 'Services API',
        status: servicesTest.success ? 'pass' : 'fail',
        data: servicesTest.data?.length || 0,
      });

      // Test news endpoint
      const newsTest = await this.getNews();
      tests.push({
        name: 'News API',
        status: newsTest.success ? 'pass' : 'fail',
        data: newsTest.data?.length || 0,
      });

      // Test ticker endpoint
      const tickerTest = await this.getTickerMessages();
      tests.push({
        name: 'Ticker API',
        status: tickerTest.success ? 'pass' : 'fail',
        data: tickerTest.data?.length || 0,
      });

      console.log('✅ Integration tests completed');
      return {
        success: true,
        tests,
        summary: {
          total: tests.length,
          passed: tests.filter(t => t.status === 'pass').length,
          failed: tests.filter(t => t.status === 'fail').length,
        },
      };
    } catch (error) {
      console.error('❌ Integration tests failed:', error);
      return {
        success: false,
        error: error.message,
        tests,
      };
    }
  }
}

// Create singleton instance
const apiService = new ApiService();

export default apiService;

// Named exports for specific functionalities
export const {
  getServices,
  createService,
  updateService,
  deleteService,
  getNews,
  createNewsArticle,
  updateNewsArticle,
  deleteNewsArticle,
  publishNewsArticle,
  getTickerMessages,
  createTickerMessage,
  updateTickerMessage,
  deleteTickerMessage,
  syncDataToWebsite,
  testIntegration,
} = apiService;