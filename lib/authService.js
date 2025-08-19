import apiService from './api';

class AuthService {
  constructor() {
    this.storageKey = 'healthcare_auth';
    this.cookieKey = 'healthcare_cookies';
    this.sessionTimeout = 8 * 60 * 60 * 1000; // 8 hours
    this.refreshInterval = 30 * 60 * 1000; // 30 minutes
    this.refreshTimer = null;
  }

  // Get stored authentication data
  getStoredAuth() {
    try {
      if (typeof window === 'undefined') return null;
      
      const stored = localStorage.getItem(this.storageKey);
      if (!stored) return null;

      const auth = JSON.parse(stored);
      
      // Check if session has expired
      if (Date.now() > auth.expiresAt) {
        this.clearAuth();
        return null;
      }

      return auth;
    } catch (error) {
      console.error('Error getting stored auth:', error);
      this.clearAuth();
      return null;
    }
  }

  // Store authentication data
  setStoredAuth(authData) {
    try {
      if (typeof window === 'undefined') return;

      const auth = {
        ...authData,
        createdAt: Date.now(),
        expiresAt: Date.now() + this.sessionTimeout
      };

      localStorage.setItem(this.storageKey, JSON.stringify(auth));
      this.startSessionRefresh();
      
      console.log('🔐 Authentication data stored');
    } catch (error) {
      console.error('Error storing auth:', error);
    }
  }

  // Clear authentication data
  clearAuth() {
    try {
      if (typeof window === 'undefined') return;
      
      localStorage.removeItem(this.storageKey);
      this.stopSessionRefresh();
      
      console.log('🔓 Authentication data cleared');
    } catch (error) {
      console.error('Error clearing auth:', error);
    }
  }

  // Check for existing authentication
  checkExistingAuth() {
    const auth = this.getStoredAuth();
    if (!auth) return null;

    console.log(`🔍 Found existing ${auth.userRole} session`);
    return auth;
  }

  // Admin login
  async handleAdminLogin(credentials = { username: 'admin', password: 'admin123' }) {
    try {
      console.log('🔐 Attempting admin login...');
      
      // Try API login first
      try {
        const response = await apiService.login({
          ...credentials,
          role: 'admin'
        });

        if (response.success) {
          this.setStoredAuth({
            userRole: 'admin',
            token: response.data.token,
            user: response.data.user
          });
          
          console.log('✅ Admin logged in via API');
          return response.data;
        }
      } catch (apiError) {
        console.log('⚠️ API login failed, using demo mode');
      }

      // Fallback to demo mode
      this.setStoredAuth({
        userRole: 'admin',
        token: 'demo-admin-token',
        user: { id: 'admin', username: 'admin', role: 'admin' }
      });

      console.log('✅ Admin logged in (demo mode)');
      return { success: true, mode: 'demo' };

    } catch (error) {
      console.error('❌ Admin login failed:', error);
      throw new Error(`Admin login failed: ${error.message}`);
    }
  }

  // Doctor login
  async handleDoctorLogin(loginData) {
    try {
      console.log(`🔐 Attempting doctor login for: ${loginData.username || loginData.doctorId}`);
      
      // Try API login first
      try {
        const response = await apiService.login({
          username: loginData.username,
          password: loginData.password,
          role: 'doctor'
        });

        if (response.success) {
          this.setStoredAuth({
            userRole: 'doctor',
            doctorId: response.data.doctor.id,
            token: response.data.token,
            user: response.data.doctor
          });
          
          console.log('✅ Doctor logged in via API');
          return response.data;
        }
      } catch (apiError) {
        console.log('⚠️ API login failed, checking demo credentials');
      }

      // Demo mode login validation
      const validCredentials = this.validateDemoCredentials(loginData);
      if (validCredentials.isValid) {
        this.setStoredAuth({
          userRole: 'doctor',
          doctorId: validCredentials.doctorId,
          token: 'demo-doctor-token',
          user: validCredentials.doctor
        });

        console.log('✅ Doctor logged in (demo mode)');
        return { success: true, mode: 'demo', doctor: validCredentials.doctor };
      }

      throw new Error('Invalid credentials');

    } catch (error) {
      console.error('❌ Doctor login failed:', error);
      throw new Error(`Doctor login failed: ${error.message}`);
    }
  }

  // Validate demo credentials against mock doctors data
  validateDemoCredentials(loginData) {
    // Import mock doctors for demo validation
    const mockDoctors = [
      { id: 'doc-1', username: 'dr_sarah_johnson', password: 'HealthCare2024!', name: 'Dr. Sarah Johnson' },
      { id: 'doc-2', username: 'dr_michael_chen', password: 'CardioSecure2024@', name: 'Dr. Michael Chen' },
      { id: 'doc-3', username: 'dr_emily_rodriguez', password: 'MentalHealth2024#', name: 'Dr. Emily Rodriguez' }
    ];

    const doctor = mockDoctors.find(doc => 
      (doc.username === loginData.username || doc.id === loginData.username) &&
      doc.password === loginData.password
    );

    if (doctor) {
      return {
        isValid: true,
        doctorId: doctor.id,
        doctor: doctor
      };
    }

    return { isValid: false };
  }

  // Patient authentication (for future use)
  async handlePatientLogin(credentials) {
    try {
      console.log('🔐 Attempting patient login...');
      
      const response = await apiService.login({
        ...credentials,
        role: 'patient'
      });

      if (response.success) {
        this.setStoredAuth({
          userRole: 'patient',
          patientId: response.data.patient.id,
          token: response.data.token,
          user: response.data.patient
        });
        
        console.log('✅ Patient logged in');
        return response.data;
      }

      throw new Error('Invalid patient credentials');

    } catch (error) {
      console.error('❌ Patient login failed:', error);
      throw new Error(`Patient login failed: ${error.message}`);
    }
  }

  // Logout
  logout() {
    try {
      console.log('👋 Logging out...');
      
      // Notify server about logout if API is available
      try {
        const auth = this.getStoredAuth();
        if (auth && auth.token !== 'demo-admin-token' && auth.token !== 'demo-doctor-token') {
          apiService.request('/auth/logout', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${auth.token}`
            }
          }).catch(error => {
            console.log('⚠️ Server logout notification failed:', error.message);
          });
        }
      } catch (error) {
        console.log('⚠️ Logout notification skipped');
      }

      this.clearAuth();
      console.log('✅ Logged out successfully');

    } catch (error) {
      console.error('❌ Logout error:', error);
      // Force clear auth even if there's an error
      this.clearAuth();
    }
  }

  // Session management
  startSessionRefresh() {
    this.stopSessionRefresh();
    
    this.refreshTimer = setInterval(async () => {
      try {
        const auth = this.getStoredAuth();
        if (!auth) {
          this.stopSessionRefresh();
          return;
        }

        // Don't refresh demo tokens
        if (auth.token === 'demo-admin-token' || auth.token === 'demo-doctor-token') {
          return;
        }

        // Try to refresh the token
        const response = await apiService.verifyAuth(auth.token);
        if (response.success) {
          // Update the expiration time
          this.setStoredAuth({
            ...auth,
            expiresAt: Date.now() + this.sessionTimeout
          });
          console.log('🔄 Session refreshed');
        } else {
          throw new Error('Token refresh failed');
        }

      } catch (error) {
        console.error('❌ Session refresh failed:', error);
        this.logout();
      }
    }, this.refreshInterval);
  }

  stopSessionRefresh() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  }

  // Cookie consent management
  getCookieConsent() {
    try {
      if (typeof window === 'undefined') return null;
      
      const consent = localStorage.getItem(this.cookieKey);
      return consent ? JSON.parse(consent) : null;
    } catch (error) {
      console.error('Error getting cookie consent:', error);
      return null;
    }
  }

  setCookieConsent(accepted) {
    try {
      if (typeof window === 'undefined') return;
      
      const consent = {
        accepted,
        timestamp: Date.now()
      };
      
      localStorage.setItem(this.cookieKey, JSON.stringify(consent));
      console.log(`🍪 Cookie consent: ${accepted ? 'accepted' : 'declined'}`);
    } catch (error) {
      console.error('Error setting cookie consent:', error);
    }
  }

  // Permission checking
  hasPermission(action, userRole = null) {
    const auth = this.getStoredAuth();
    const role = userRole || auth?.userRole;

    if (!role) return false;

    const permissions = {
      admin: ['*'], // Admin has all permissions
      doctor: [
        'view_appointments',
        'update_appointments',
        'view_patients',
        'create_prescriptions',
        'create_certificates',
        'create_referrals',
        'view_profile',
        'update_profile'
      ],
      patient: [
        'view_own_appointments',
        'book_appointments',
        'view_own_profile',
        'update_own_profile'
      ]
    };

    const userPermissions = permissions[role] || [];
    
    // Admin has all permissions
    if (userPermissions.includes('*')) return true;
    
    return userPermissions.includes(action);
  }

  // Get current user info
  getCurrentUser() {
    const auth = this.getStoredAuth();
    return auth ? auth.user : null;
  }

  // Get current user role
  getCurrentRole() {
    const auth = this.getStoredAuth();
    return auth ? auth.userRole : null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return this.getStoredAuth() !== null;
  }

  // Check specific role authentication
  isAdmin() {
    const auth = this.getStoredAuth();
    return auth && auth.userRole === 'admin';
  }

  isDoctor() {
    const auth = this.getStoredAuth();
    return auth && auth.userRole === 'doctor';
  }

  isPatient() {
    const auth = this.getStoredAuth();
    return auth && auth.userRole === 'patient';
  }

  // Generate secure headers for API requests
  getAuthHeaders() {
    const auth = this.getStoredAuth();
    if (!auth || !auth.token) return {};

    return {
      'Authorization': `Bearer ${auth.token}`,
      'X-User-Role': auth.userRole,
      'X-User-ID': auth.user?.id || ''
    };
  }

  // Password validation for demo mode
  validatePassword(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const validations = {
      minLength: password.length >= minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar
    };

    const isValid = Object.values(validations).every(Boolean);

    return {
      isValid,
      validations,
      score: Object.values(validations).filter(Boolean).length
    };
  }
}

export const authService = new AuthService();