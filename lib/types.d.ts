// Global type definitions for the healthcare portal

// Environment variables available in browser
interface WindowEnv {
  NODE_ENV?: string;
  NEXT_PUBLIC_API_URL?: string;
  NEXT_PUBLIC_APP_VERSION?: string;
  NEXT_PUBLIC_FEATURE_DEMO_MODE?: string;
  [key: string]: string | undefined;
}

// Extend Window interface
declare global {
  interface Window {
    ENV: WindowEnv;
    __NEXT_DATA__?: {
      runtimeConfig?: Record<string, any>;
      [key: string]: any;
    };
  }
}

// Healthcare specific types
export interface HealthcareEnvironment {
  isDevelopment: boolean;
  isProduction: boolean;
  apiUrl: string;
  version: string;
  features: {
    demoMode: boolean;
    [key: string]: boolean;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface DataSubscriber {
  (dataType: string, data?: any): void;
}

export interface EventListener {
  (data: any): void;
}

// Integration helper types
export interface IntegrationEvent {
  type: string;
  data: any;
  timestamp: number;
}

export interface DataUpdateEvent {
  type: 'doctors' | 'appointments' | 'services' | 'news' | 'all';
  data?: any;
}

export interface ModalEvent {
  modalId: string;
  data?: any;
}

export interface NavigationEvent {
  page: string;
  data?: any;
}

// Error types
export interface AppError {
  message: string;
  type: 'network' | 'auth' | 'validation' | 'general';
  code?: string;
  details?: any;
}

// Export empty object to make this a module
export {};