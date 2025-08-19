import apiService from './api';
import { MOCK_DOCTORS, MOCK_PHARMACIES, MOCK_APPOINTMENT_TYPES, MOCK_APPOINTMENTS } from '../data/mockData';

class DataService {
  constructor() {
    this.cache = {
      doctors: null,
      appointments: null,
      appointmentTypes: null,
      services: null,
      news: null,
      pharmacies: null
    };
    this.cacheExpiry = {
      doctors: 0,
      appointments: 0,
      appointmentTypes: 0,
      services: 0,
      news: 0,
      pharmacies: 0
    };
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    this.apiAvailable = null; // null = unknown, true = available, false = unavailable
    this.lastApiCheck = 0;
    this.apiCheckInterval = 30 * 1000; // 30 seconds
  }

  async checkApiAvailability() {
    // Only check API availability every 30 seconds
    const now = Date.now();
    if (this.apiAvailable !== null && (now - this.lastApiCheck) < this.apiCheckInterval) {
      return this.apiAvailable;
    }

    try {
      console.log('🔍 Checking API availability...');
      const healthCheck = await apiService.checkHealth();
      this.apiAvailable = healthCheck.success;
      this.lastApiCheck = now;
      
      if (this.apiAvailable) {
        console.log('✅ API is available and responsive');
      } else {
        console.log('⚠️ API health check failed, using mock data');
      }
      
      return this.apiAvailable;
    } catch (error) {
      console.log('❌ API availability check failed:', error.message);
      this.apiAvailable = false;
      this.lastApiCheck = now;
      return false;
    }
  }

  async getDataSource() {
    const apiAvailable = await this.checkApiAvailability();
    
    return {
      usingMockData: !apiAvailable,
      apiAvailable: apiAvailable,
      message: apiAvailable 
        ? 'Connected to live API' 
        : 'Using mock data - API unavailable'
    };
  }

  isDataExpired(dataType) {
    return Date.now() > this.cacheExpiry[dataType];
  }

  setCache(dataType, data) {
    this.cache[dataType] = data;
    this.cacheExpiry[dataType] = Date.now() + this.cacheTimeout;
  }

  getCache(dataType) {
    if (!this.isDataExpired(dataType) && this.cache[dataType]) {
      return this.cache[dataType];
    }
    return null;
  }

  async loadAllData() {
    try {
      console.log('📊 Loading all application data...');
      
      // Check API availability first
      const apiAvailable = await this.checkApiAvailability();
      
      if (!apiAvailable) {
        console.log('📦 Loading all data from mock sources...');
        return this.loadAllMockData();
      }

      const [doctors, appointmentTypes, services, news, pharmacies] = await Promise.allSettled([
        this.loadDoctors(),
        this.loadAppointmentTypes(),
        this.loadServices(),
        this.loadNews(),
        this.loadPharmacies()
      ]);

      return {
        doctors: doctors.status === 'fulfilled' ? doctors.value : [],
        appointmentTypes: appointmentTypes.status === 'fulfilled' ? appointmentTypes.value : [],
        services: services.status === 'fulfilled' ? services.value : [],
        news: news.status === 'fulfilled' ? news.value : [],
        pharmacies: pharmacies.status === 'fulfilled' ? pharmacies.value : []
      };
    } catch (error) {
      console.error('Error loading all data:', error);
      console.log('🔄 Falling back to mock data...');
      return this.loadAllMockData();
    }
  }

  loadAllMockData() {
    console.log('📦 Using complete mock data set');
    
    // Convert mock data to expected format
    const doctors = MOCK_DOCTORS.map(doctor => ({
      ...doctor,
      totalAppointments: doctor.appointmentCount || 0,
      patientRating: doctor.rating || 0,
      // Ensure compatibility with existing code
      name: `${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() || doctor.name,
      title: doctor.specialization || doctor.title || 'General Practitioner',
      specializations: [doctor.specialization || 'General Practice'],
      qualifications: Array.isArray(doctor.qualifications) 
        ? doctor.qualifications 
        : doctor.qualifications?.split(', ') || [],
      status: doctor.status || 'Active',
      consultationFee: doctor.consultationFee || 65,
      joinDate: new Date().toISOString().split('T')[0]
    }));

    this.setCache('doctors', doctors);
    this.setCache('appointmentTypes', MOCK_APPOINTMENT_TYPES);
    this.setCache('appointments', MOCK_APPOINTMENTS);
    this.setCache('pharmacies', MOCK_PHARMACIES);
    this.setCache('services', []);
    this.setCache('news', []);

    return {
      doctors,
      appointmentTypes: MOCK_APPOINTMENT_TYPES,
      services: [],
      news: [],
      pharmacies: MOCK_PHARMACIES
    };
  }

  // Doctors management
  async loadDoctors() {
    try {
      const cached = this.getCache('doctors');
      if (cached) {
        console.log('📋 Using cached doctors data');
        return cached;
      }

      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        return this.loadMockDoctors();
      }

      console.log('👨‍⚕️ Loading doctors from API...');
      const response = await apiService.getDoctors();
      
      if (response.success && Array.isArray(response.data)) {
        // Transform API data to match expected format
        const doctors = response.data.map(doctor => ({
          ...doctor,
          name: `${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() || doctor.name,
          title: doctor.specialization || doctor.title,
          specializations: [doctor.specialization || 'General Practice'],
          totalAppointments: doctor.appointmentCount || 0,
          patientRating: doctor.rating || 0,
          qualifications: Array.isArray(doctor.qualifications) 
            ? doctor.qualifications 
            : doctor.qualifications?.split(', ') || [],
          joinDate: doctor.joinDate || new Date().toISOString().split('T')[0]
        }));
        
        this.setCache('doctors', doctors);
        return doctors;
      }
      
      throw new Error('Invalid doctors data received');
    } catch (error) {
      console.log('🔧 API request failed, falling back to mock doctors data');
      return this.loadMockDoctors();
    }
  }

  loadMockDoctors() {
    const mockData = MOCK_DOCTORS.map(doctor => ({
      ...doctor,
      name: `${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() || doctor.name,
      title: doctor.specialization || doctor.title || 'General Practitioner',
      specializations: [doctor.specialization || 'General Practice'],
      totalAppointments: doctor.appointmentCount || 0,
      patientRating: doctor.rating || 0,
      qualifications: Array.isArray(doctor.qualifications) 
        ? doctor.qualifications 
        : doctor.qualifications?.split(', ') || [],
      status: doctor.status || 'Active',
      joinDate: new Date().toISOString().split('T')[0]
    }));
    
    this.setCache('doctors', mockData);
    return mockData;
  }

  async createDoctor(doctorData) {
    try {
      console.log('➕ Creating new doctor...');
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.createDoctor(doctorData);
        if (response.success) {
          this.cache.doctors = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock creation
      return this.createMockDoctor(doctorData);
    } catch (error) {
      console.log('🔧 API creation failed, using mock mode');
      return this.createMockDoctor(doctorData);
    }
  }

  createMockDoctor(doctorData) {
    const newDoctor = {
      id: `doc-${Date.now()}`,
      firstName: doctorData.name?.split(' ')[0] || doctorData.firstName || '',
      lastName: doctorData.name?.split(' ').slice(1).join(' ') || doctorData.lastName || '',
      name: doctorData.name || `${doctorData.firstName || ''} ${doctorData.lastName || ''}`.trim(),
      ...doctorData,
      totalAppointments: 0,
      patientRating: 0,
      appointmentCount: 0,
      rating: 4.5,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    
    // Update cache if exists
    if (this.cache.doctors) {
      this.cache.doctors.push(newDoctor);
    }
    
    return newDoctor;
  }

  async updateDoctor(doctorId, updates) {
    try {
      console.log(`✏️ Updating doctor ${doctorId}...`);
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.updateDoctor(doctorId, updates);
        if (response.success) {
          this.cache.doctors = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock update
      if (this.cache.doctors) {
        const index = this.cache.doctors.findIndex(d => d.id === doctorId);
        if (index !== -1) {
          this.cache.doctors[index] = { ...this.cache.doctors[index], ...updates };
          return this.cache.doctors[index];
        }
      }
      
      return { id: doctorId, ...updates };
    } catch (error) {
      console.log('🔧 API update failed, using mock mode');
      return { id: doctorId, ...updates };
    }
  }

  async deleteDoctor(doctorId) {
    try {
      console.log(`🗑️ Deleting doctor ${doctorId}...`);
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.deleteDoctor(doctorId);
        if (response.success) {
          this.cache.doctors = null; // Invalidate cache
          return true;
        }
      }
      
      // Fallback to mock deletion
      if (this.cache.doctors) {
        this.cache.doctors = this.cache.doctors.filter(d => d.id !== doctorId);
      }
      
      return true;
    } catch (error) {
      console.log('🔧 API deletion failed, using mock mode');
      return true;
    }
  }

  // Appointments management
  async loadAppointments(doctorId = null) {
    try {
      const cacheKey = doctorId ? `appointments-${doctorId}` : 'appointments';
      const cached = this.getCache(cacheKey);
      if (cached) {
        console.log('📅 Using cached appointments data');
        return cached;
      }

      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        return this.loadMockAppointments(doctorId);
      }

      console.log('📅 Loading appointments from API...');
      const response = await apiService.getAppointments(doctorId);
      
      if (response.success && Array.isArray(response.data)) {
        this.setCache(cacheKey, response.data);
        return response.data;
      }
      
      throw new Error('Invalid appointments data received');
    } catch (error) {
      console.log('🔧 API request failed, falling back to mock appointments data');
      return this.loadMockAppointments(doctorId);
    }
  }

  loadMockAppointments(doctorId = null) {
    let mockData = [...MOCK_APPOINTMENTS];
    
    if (doctorId) {
      mockData = mockData.filter(apt => apt.doctorId === doctorId);
    }
    
    this.setCache('appointments', mockData);
    return mockData;
  }

  async createAppointment(appointmentData) {
    try {
      console.log('➕ Creating new appointment...');
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.createAppointment(appointmentData);
        if (response.success) {
          this.cache.appointments = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock creation
      const newAppointment = {
        id: `apt-${Date.now()}`,
        ...appointmentData,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        bookingSource: 'Online',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newAppointment;
    } catch (error) {
      console.log('🔧 API creation failed, using mock mode');
      const newAppointment = {
        id: `apt-${Date.now()}`,
        ...appointmentData,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        bookingSource: 'Online',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newAppointment;
    }
  }

  async updateAppointment(appointmentId, updates) {
    try {
      console.log(`✏️ Updating appointment ${appointmentId}...`);
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.updateAppointment(appointmentId, updates);
        if (response.success) {
          this.cache.appointments = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock update
      return { id: appointmentId, ...updates, updatedAt: new Date().toISOString() };
    } catch (error) {
      console.log('🔧 API update failed, using mock mode');
      return { id: appointmentId, ...updates, updatedAt: new Date().toISOString() };
    }
  }

  // Appointment Types management
  async loadAppointmentTypes() {
    try {
      const cached = this.getCache('appointmentTypes');
      if (cached) {
        console.log('📋 Using cached appointment types data');
        return cached;
      }

      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        this.setCache('appointmentTypes', MOCK_APPOINTMENT_TYPES);
        return MOCK_APPOINTMENT_TYPES;
      }

      console.log('🏥 Loading appointment types from API...');
      const response = await apiService.getAppointmentTypes();
      
      if (response.success && Array.isArray(response.data)) {
        this.setCache('appointmentTypes', response.data);
        return response.data;
      }
      
      throw new Error('Invalid appointment types data received');
    } catch (error) {
      console.log('🔧 API request failed, falling back to mock appointment types data');
      this.setCache('appointmentTypes', MOCK_APPOINTMENT_TYPES);
      return MOCK_APPOINTMENT_TYPES;
    }
  }

  async createAppointmentType(typeData) {
    try {
      console.log('➕ Creating new appointment type...');
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.createAppointmentType(typeData);
        if (response.success) {
          this.cache.appointmentTypes = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock creation
      const newType = {
        id: `type-${Date.now()}`,
        ...typeData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newType;
    } catch (error) {
      console.log('🔧 API creation failed, using mock mode');
      const newType = {
        id: `type-${Date.now()}`,
        ...typeData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newType;
    }
  }

  // Services management
  async loadServices() {
    try {
      const cached = this.getCache('services');
      if (cached) {
        console.log('🏥 Using cached services data');
        return cached;
      }

      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        this.setCache('services', []);
        return [];
      }

      console.log('🏥 Loading services from API...');
      const response = await apiService.getServices();
      
      if (response.success && Array.isArray(response.data)) {
        this.setCache('services', response.data);
        return response.data;
      }
      
      throw new Error('Invalid services data received');
    } catch (error) {
      console.log('🔧 API request failed, falling back to empty services data');
      this.setCache('services', []);
      return [];
    }
  }

  async createService(serviceData) {
    try {
      console.log('➕ Creating new service...');
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.createService(serviceData);
        if (response.success) {
          this.cache.services = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock creation
      const newService = {
        id: Date.now(),
        ...serviceData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newService;
    } catch (error) {
      console.log('🔧 API creation failed, using mock mode');
      const newService = {
        id: Date.now(),
        ...serviceData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newService;
    }
  }

  // News management
  async loadNews() {
    try {
      const cached = this.getCache('news');
      if (cached) {
        console.log('📰 Using cached news data');
        return cached;
      }

      const apiAvailable = await this.checkApiAvailability();
      if (!apiAvailable) {
        this.setCache('news', []);
        return [];
      }

      console.log('📰 Loading news from API...');
      const response = await apiService.getNews();
      
      if (response.success && Array.isArray(response.data)) {
        this.setCache('news', response.data);
        return response.data;
      }
      
      throw new Error('Invalid news data received');
    } catch (error) {
      console.log('🔧 API request failed, falling back to empty news data');
      this.setCache('news', []);
      return [];
    }
  }

  async createNewsArticle(articleData) {
    try {
      console.log('➕ Creating new news article...');
      
      const apiAvailable = await this.checkApiAvailability();
      if (apiAvailable) {
        const response = await apiService.createNewsArticle(articleData);
        if (response.success) {
          this.cache.news = null; // Invalidate cache
          return response.data;
        }
      }
      
      // Fallback to mock creation
      const newArticle = {
        id: Date.now(),
        ...articleData,
        views: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newArticle;
    } catch (error) {
      console.log('🔧 API creation failed, using mock mode');
      const newArticle = {
        id: Date.now(),
        ...articleData,
        views: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      return newArticle;
    }
  }

  // Pharmacies management
  async loadPharmacies() {
    try {
      const cached = this.getCache('pharmacies');
      if (cached) {
        console.log('💊 Using cached pharmacies data');
        return cached;
      }

      console.log('💊 Loading pharmacies...');
      // Pharmacies are typically static data, so use mock data
      this.setCache('pharmacies', MOCK_PHARMACIES);
      return MOCK_PHARMACIES;
    } catch (error) {
      console.log('🔧 Falling back to mock pharmacies data');
      this.setCache('pharmacies', MOCK_PHARMACIES);
      return MOCK_PHARMACIES;
    }
  }

  // Cache management
  clearCache(dataType = null) {
    if (dataType) {
      this.cache[dataType] = null;
      this.cacheExpiry[dataType] = 0;
    } else {
      this.cache = {
        doctors: null,
        appointments: null,
        appointmentTypes: null,
        services: null,
        news: null,
        pharmacies: null
      };
      this.cacheExpiry = {
        doctors: 0,
        appointments: 0,
        appointmentTypes: 0,
        services: 0,
        news: 0,
        pharmacies: 0
      };
    }
    
    // Also reset API availability check
    this.apiAvailable = null;
    this.lastApiCheck = 0;
  }

  // Real-time data validation
  validateAppointmentData(appointmentData) {
    const required = ['patientName', 'patientEmail', 'doctorId', 'date', 'time', 'appointmentType'];
    const missing = required.filter(field => !appointmentData[field]);
    
    if (missing.length > 0) {
      throw new Error(`Missing required fields: ${missing.join(', ')}`);
    }

    // Validate date is in the future
    const appointmentDate = new Date(`${appointmentData.date}T${appointmentData.time}`);
    if (appointmentDate <= new Date()) {
      throw new Error('Appointment date must be in the future');
    }

    return true;
  }

  validateDoctorData(doctorData) {
    const required = ['name', 'email', 'title', 'username', 'password'];
    const missing = required.filter(field => !doctorData[field]);
    
    if (missing.length > 0) {
      throw new Error(`Missing required fields: ${missing.join(', ')}`);
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(doctorData.email)) {
      throw new Error('Invalid email format');
    }

    return true;
  }

  // Debug utilities
  async getDebugInfo() {
    const apiAvailable = await this.checkApiAvailability();
    
    return {
      apiAvailable,
      lastApiCheck: new Date(this.lastApiCheck).toISOString(),
      cacheStatus: Object.keys(this.cache).reduce((acc, key) => {
        acc[key] = {
          cached: this.cache[key] !== null,
          expired: this.isDataExpired(key),
          items: Array.isArray(this.cache[key]) ? this.cache[key].length : 'N/A'
        };
        return acc;
      }, {}),
      apiService: {
        baseURL: apiService.baseURL,
        debugMode: apiService.debugMode
      }
    };
  }
}

export const dataService = new DataService();