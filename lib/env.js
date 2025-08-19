/**
 * Safe environment variable utilities for browser and server compatibility
 */

class EnvironmentHelper {
  constructor() {
    this.cache = new Map();
    this.isBrowser = typeof window !== 'undefined';
    this.isServer = typeof process !== 'undefined' && process.env;
  }

  /**
   * Safely get an environment variable
   * @param {string} name - Environment variable name
   * @param {string} defaultValue - Default value if not found
   * @returns {string|null}
   */
  get(name, defaultValue = null) {
    // Check cache first
    if (this.cache.has(name)) {
      return this.cache.get(name);
    }

    let value = null;

    try {
      if (this.isBrowser) {
        // In browser, only NEXT_PUBLIC_ variables are available
        // Check if the variable is exposed through window object
        if (window.ENV && window.ENV[name]) {
          value = window.ENV[name];
        }
        // For NEXT_PUBLIC_ variables, they might be in a global object
        else if (name.startsWith('NEXT_PUBLIC_') && window.__NEXT_DATA__) {
          // Try to get from Next.js runtime config
          const runtimeConfig = window.__NEXT_DATA__.runtimeConfig;
          if (runtimeConfig && runtimeConfig[name]) {
            value = runtimeConfig[name];
          }
        }
      }

      if (this.isServer && !value) {
        // In server environment
        value = process.env[name];
      }

      // Use default if no value found
      if (value === undefined || value === null) {
        value = defaultValue;
      }

      // Cache the result
      this.cache.set(name, value);

    } catch (error) {
      console.warn(`Failed to access environment variable ${name}:`, error);
      value = defaultValue;
    }

    return value;
  }

  /**
   * Check if we're in development mode
   * @returns {boolean}
   */
  isDevelopment() {
    try {
      const nodeEnv = this.get('NODE_ENV');
      
      if (nodeEnv) {
        return nodeEnv === 'development';
      }

      // In browser, check for development indicators
      if (this.isBrowser) {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.hostname.includes('dev') ||
               window.location.port === '3000';
      }

      return true; // Default to development for safety
    } catch (error) {
      return true;
    }
  }

  /**
   * Check if we're in production mode
   * @returns {boolean}
   */
  isProduction() {
    return !this.isDevelopment();
  }

  /**
   * Get API base URL
   * @returns {string}
   */
  getApiUrl() {
    return this.get('NEXT_PUBLIC_API_URL', '/api');
  }

  /**
   * Get app version
   * @returns {string}
   */
  getVersion() {
    return this.get('NEXT_PUBLIC_APP_VERSION', '1.0.0');
  }

  /**
   * Check if feature is enabled
   * @param {string} feature - Feature name
   * @returns {boolean}
   */
  isFeatureEnabled(feature) {
    const envVar = `NEXT_PUBLIC_FEATURE_${feature.toUpperCase()}`;
    const value = this.get(envVar, 'false');
    return value === 'true' || value === '1';
  }

  /**
   * Get all environment variables (only public ones in browser)
   * @returns {object}
   */
  getAll() {
    const env = {};

    try {
      if (this.isBrowser) {
        // In browser, only get NEXT_PUBLIC_ variables
        if (window.ENV) {
          Object.keys(window.ENV).forEach(key => {
            if (key.startsWith('NEXT_PUBLIC_')) {
              env[key] = window.ENV[key];
            }
          });
        }
      } else if (this.isServer) {
        // In server, get all environment variables
        Object.keys(process.env).forEach(key => {
          env[key] = process.env[key];
        });
      }
    } catch (error) {
      console.warn('Failed to get all environment variables:', error);
    }

    return env;
  }

  /**
   * Clear the cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Set a runtime environment variable (useful for testing)
   * @param {string} name - Variable name
   * @param {string} value - Variable value
   */
  set(name, value) {
    this.cache.set(name, value);
    
    // Also set on window object if in browser
    if (this.isBrowser) {
      if (!window.ENV) {
        window.ENV = {};
      }
      window.ENV[name] = value;
    }
  }

  /**
   * Get database configuration
   * @returns {object}
   */
  getDatabaseConfig() {
    return {
      url: this.get('DATABASE_URL'),
      host: this.get('DB_HOST', 'localhost'),
      port: this.get('DB_PORT', '5432'),
      user: this.get('DB_USER'),
      password: this.get('DB_PASSWORD'),
      name: this.get('DB_NAME')
    };
  }

  /**
   * Get Supabase configuration
   * @returns {object}
   */
  getSupabaseConfig() {
    return {
      url: this.get('NEXT_PUBLIC_SUPABASE_URL'),
      anonKey: this.get('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
      serviceRoleKey: this.get('SUPABASE_SERVICE_ROLE_KEY')
    };
  }

  /**
   * Get email configuration
   * @returns {object}
   */
  getEmailConfig() {
    return {
      provider: this.get('EMAIL_PROVIDER', 'smtp'),
      host: this.get('EMAIL_HOST'),
      port: this.get('EMAIL_PORT', '587'),
      user: this.get('EMAIL_USER'),
      password: this.get('EMAIL_PASSWORD'),
      from: this.get('EMAIL_FROM')
    };
  }

  /**
   * Validate required environment variables
   * @param {string[]} requiredVars - Array of required variable names
   * @throws {Error} If any required variables are missing
   */
  validateRequired(requiredVars) {
    const missing = [];

    requiredVars.forEach(varName => {
      const value = this.get(varName);
      if (!value || value.trim() === '') {
        missing.push(varName);
      }
    });

    if (missing.length > 0) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  }
}

// Create singleton instance
export const env = new EnvironmentHelper();

// Convenience exports
export const isDevelopment = () => env.isDevelopment();
export const isProduction = () => env.isProduction();
export const getApiUrl = () => env.getApiUrl();
export const isFeatureEnabled = (feature) => env.isFeatureEnabled(feature);

// Export the class for testing
export { EnvironmentHelper };

// Default export
export default env;