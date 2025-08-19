import { dataService } from './dataService';
import { authService } from './authService';
import apiService from './api';

class IntegrationHelper {
  constructor() {
    this.eventListeners = new Map();
    this.dataSubscribers = new Set();
    this.realTimeUpdateInterval = null;
    this.lastSyncTimestamp = null;
  }

  // Safe environment checking
  isDevelopment() {
    try {
      // Check if we're in a browser environment
      if (typeof window !== 'undefined') {
        // In browser, check for development indicators
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.hostname.includes('dev');
      }
      // Server-side check
      if (typeof process !== 'undefined' && process.env) {
        return process.env.NODE_ENV === 'development';
      }
      return true; // Default to development for safety
    } catch (error) {
      return true; // Default to development for safety
    }
  }

  // Initialize the integration system
  initialize() {
    console.log('🔗 Initializing system integration...');
    this.setupGlobalErrorHandling();
    this.setupRealTimeSync();
    this.setupDataValidation();
    console.log('✅ System integration initialized');
  }

  // Global error handling
  setupGlobalErrorHandling() {
    // Only set up in browser environment
    if (typeof window === 'undefined') return;

    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      console.error('🚨 Unhandled Promise Rejection:', event.reason);
      this.handleGlobalError(event.reason);
      event.preventDefault();
    });

    // Handle general errors
    window.addEventListener('error', (event) => {
      console.error('🚨 Global Error:', event.error);
      this.handleGlobalError(event.error);
    });
  }

  handleGlobalError(error) {
    // Don't show errors for demo mode or development
    if (error.message === 'API_NOT_AVAILABLE' || 
        error.message.includes('demo') ||
        this.isDevelopment()) {
      return;
    }

    // Show user-friendly error notifications
    const errorType = this.categorizeError(error);
    this.showUserNotification(errorType, error.message);
  }

  categorizeError(error) {
    if (error.message.includes('network') || error.message.includes('fetch')) {
      return 'network';
    }
    if (error.message.includes('auth') || error.message.includes('login')) {
      return 'auth';
    }
    if (error.message.includes('validation') || error.message.includes('required')) {
      return 'validation';
    }
    return 'general';
  }

  showUserNotification(type, message) {
    // Only show notifications in browser environment
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const notifications = {
      network: 'Connection issue detected. Please check your internet connection.',
      auth: 'Authentication expired. Please log in again.',
      validation: 'Please check your input and try again.',
      general: 'An unexpected error occurred. Please try again.'
    };

    const userMessage = notifications[type] || notifications.general;
    
    // Create a simple notification
    this.createNotification(userMessage, type);
  }

  createNotification(message, type = 'info') {
    // Only create notifications in browser environment
    if (typeof document === 'undefined') return;

    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white max-w-sm transition-all duration-300 ${
      type === 'error' ? 'bg-red-500' : 
      type === 'warning' ? 'bg-yellow-500' : 
      type === 'success' ? 'bg-green-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }

  // Real-time data synchronization
  setupRealTimeSync() {
    // Start periodic sync for authenticated users
    this.realTimeUpdateInterval = setInterval(() => {
      if (authService.isAuthenticated()) {
        this.syncDataIfNeeded();
      }
    }, 30000); // Every 30 seconds
  }

  async syncDataIfNeeded() {
    try {
      // Only sync in browser environment with localStorage
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;

      const lastUpdate = localStorage.getItem('lastDataUpdate');
      const now = Date.now();
      
      // Only sync if it's been more than 1 minute since last update
      if (!lastUpdate || (now - parseInt(lastUpdate)) > 60000) {
        await this.syncAllData();
        localStorage.setItem('lastDataUpdate', now.toString());
      }
    } catch (error) {
      console.log('Sync skipped:', error.message);
    }
  }

  async syncAllData() {
    try {
      console.log('🔄 Syncing data across system...');
      
      // Check if API is available
      const healthCheck = await apiService.checkHealth();
      if (!healthCheck.success) {
        return; // Skip sync if API is not available
      }

      // Sync each data type
      const syncPromises = [
        this.syncDoctors(),
        this.syncAppointments(),
        this.syncServices(),
        this.syncNews()
      ];

      await Promise.allSettled(syncPromises);
      this.notifyDataUpdate('all');
      
      console.log('✅ Data sync completed');
    } catch (error) {
      console.log('⚠️ Data sync failed:', error.message);
    }
  }

  async syncDoctors() {
    try {
      const doctors = await dataService.loadDoctors();
      this.notifyDataUpdate('doctors', doctors);
      return doctors;
    } catch (error) {
      console.log('Doctors sync skipped');
    }
  }

  async syncAppointments() {
    try {
      const auth = authService.getStoredAuth();
      const doctorId = auth?.userRole === 'doctor' ? auth.doctorId : null;
      const appointments = await dataService.loadAppointments(doctorId);
      this.notifyDataUpdate('appointments', appointments);
      return appointments;
    } catch (error) {
      console.log('Appointments sync skipped');
    }
  }

  async syncServices() {
    try {
      const services = await dataService.loadServices();
      this.notifyDataUpdate('services', services);
      return services;
    } catch (error) {
      console.log('Services sync skipped');
    }
  }

  async syncNews() {
    try {
      const news = await dataService.loadNews();
      this.notifyDataUpdate('news', news);
      return news;
    } catch (error) {
      console.log('News sync skipped');
    }
  }

  // Data validation setup
  setupDataValidation() {
    this.validationRules = {
      doctor: {
        required: ['name', 'email', 'title', 'username'],
        patterns: {
          email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          phone: /^[\+]?[1-9][\d]{0,15}$/
        }
      },
      appointment: {
        required: ['patientName', 'patientEmail', 'doctorId', 'date', 'time'],
        patterns: {
          email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          date: /^\d{4}-\d{2}-\d{2}$/,
          time: /^\d{2}:\d{2}$/
        }
      },
      service: {
        required: ['name', 'description', 'category', 'price'],
        patterns: {
          price: /^\d+(\.\d{2})?$/
        }
      }
    };
  }

  // Validate data against rules
  validateData(type, data) {
    const rules = this.validationRules[type];
    if (!rules) return { isValid: true, errors: [] };

    const errors = [];

    // Check required fields
    rules.required.forEach(field => {
      if (!data[field] || data[field].toString().trim() === '') {
        errors.push(`${field} is required`);
      }
    });

    // Check patterns
    Object.entries(rules.patterns).forEach(([field, pattern]) => {
      if (data[field] && !pattern.test(data[field])) {
        errors.push(`${field} format is invalid`);
      }
    });

    // Custom validations
    if (type === 'appointment') {
      const appointmentDate = new Date(`${data.date}T${data.time}`);
      if (appointmentDate <= new Date()) {
        errors.push('Appointment date must be in the future');
      }
    }

    if (type === 'doctor' && data.username) {
      if (data.username.length < 3) {
        errors.push('Username must be at least 3 characters long');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Event system for component communication
  addEventListener(event, callback) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event).add(callback);

    // Return unsubscribe function
    return () => {
      const listeners = this.eventListeners.get(event);
      if (listeners) {
        listeners.delete(callback);
      }
    };
  }

  removeEventListener(event, callback) {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.delete(callback);
    }
  }

  dispatchEvent(event, data) {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error('Event listener error:', error);
        }
      });
    }
  }

  // Data update notifications
  notifyDataUpdate(dataType, data = null) {
    this.dataSubscribers.forEach(subscriber => {
      try {
        subscriber(dataType, data);
      } catch (error) {
        console.error('Data subscriber error:', error);
      }
    });

    // Also dispatch as event
    this.dispatchEvent('dataUpdate', { type: dataType, data });
  }

  subscribeToDataUpdates(callback) {
    this.dataSubscribers.add(callback);
    
    return () => {
      this.dataSubscribers.delete(callback);
    };
  }

  // Cross-component data sharing
  shareData(componentId, data) {
    const shareEvent = `dataShare:${componentId}`;
    this.dispatchEvent(shareEvent, data);
  }

  requestData(componentId, callback) {
    const shareEvent = `dataShare:${componentId}`;
    return this.addEventListener(shareEvent, callback);
  }

  // Modal state management
  openModal(modalId, data = null) {
    this.dispatchEvent('modalOpen', { modalId, data });
  }

  closeModal(modalId) {
    this.dispatchEvent('modalClose', { modalId });
  }

  // Navigation helpers
  navigateToPage(page, data = null) {
    this.dispatchEvent('navigate', { page, data });
  }

  // Appointment booking flow integration
  async handleAppointmentBooking(appointmentData) {
    try {
      // Validate appointment data
      const validation = this.validateData('appointment', appointmentData);
      if (!validation.isValid) {
        throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
      }

      // Create appointment
      const newAppointment = await dataService.createAppointment(appointmentData);

      // Notify all components
      this.notifyDataUpdate('appointments', [newAppointment]);
      this.dispatchEvent('appointmentBooked', newAppointment);

      // Send notifications
      await this.sendAppointmentNotifications(newAppointment);

      return newAppointment;
    } catch (error) {
      this.handleGlobalError(error);
      throw error;
    }
  }

  async sendAppointmentNotifications(appointment) {
    try {
      // Send email to patient
      await apiService.sendEmail({
        to: appointment.patientEmail,
        subject: 'Appointment Confirmation',
        template: 'appointment-confirmation',
        data: appointment
      });

      // Send email to doctor
      const doctor = await dataService.loadDoctors().then(doctors => 
        doctors.find(d => d.id === appointment.doctorId)
      );

      if (doctor) {
        await apiService.sendEmail({
          to: doctor.email,
          subject: 'New Appointment Booked',
          template: 'doctor-appointment-notification',
          data: { appointment, doctor }
        });
      }

    } catch (error) {
      console.log('Notification sending failed:', error.message);
      // Don't throw error as this shouldn't fail the appointment booking
    }
  }

  // Cleanup
  destroy() {
    if (this.realTimeUpdateInterval) {
      clearInterval(this.realTimeUpdateInterval);
    }
    
    this.eventListeners.clear();
    this.dataSubscribers.clear();
    
    console.log('🧹 Integration helper destroyed');
  }
}

// Create singleton instance
export const integrationHelper = new IntegrationHelper();

// Auto-initialize only in browser environment
if (typeof window !== 'undefined') {
  integrationHelper.initialize();
}