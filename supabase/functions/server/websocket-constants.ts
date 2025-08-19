// WebSocket Constants and Configuration
// Shared constants for real-time compliance monitoring WebSocket service

export const WEBSOCKET_CONFIG = {
  HEARTBEAT_INTERVAL: 60000, // 1 minute
  STATUS_UPDATE_INTERVAL: 30000, // 30 seconds
  HEALTH_CHECK_INTERVAL: 300000, // 5 minutes
  CLIENT_CLEANUP_INTERVAL: 120000, // 2 minutes
  STALE_CONNECTION_THRESHOLD: 300000, // 5 minutes
  MAX_CLIENTS: 1000,
  MAX_RECONNECT_ATTEMPTS: 5,
  CONNECTION_TIMEOUT: 30000 // 30 seconds
};

export const MESSAGE_TYPES = {
  // Client to Server
  AUTHENTICATE: 'authenticate',
  SUBSCRIBE: 'subscribe',
  UNSUBSCRIBE: 'unsubscribe',
  REQUEST_INITIAL_STATUS: 'request_initial_status',
  MANUAL_COMPLIANCE_CHECK: 'manual_compliance_check',
  ACKNOWLEDGE_ALERT: 'acknowledge_alert',
  HEARTBEAT: 'heartbeat',

  // Server to Client
  CONNECTION_ESTABLISHED: 'connection_established',
  AUTHENTICATION_SUCCESS: 'authentication_success',
  AUTHENTICATION_FAILED: 'authentication_failed',
  SUBSCRIPTION_UPDATED: 'subscription_updated',
  COMPLIANCE_STATUS_UPDATE: 'compliance_status_update',
  COMPLIANCE_ALERT: 'compliance_alert',
  FRAMEWORK_STATUS_CHANGE: 'framework_status_change',
  AUDIT_EVENT: 'audit_event',
  BREACH_DETECTED: 'breach_detected',
  ALERT_ACKNOWLEDGED: 'alert_acknowledged',
  SYSTEM_HEALTH_ALERT: 'system_health_alert',
  SERVER_HEARTBEAT: 'server_heartbeat',
  HEARTBEAT_RESPONSE: 'heartbeat_response',
  ERROR: 'error'
};

export const SUBSCRIPTION_TYPES = {
  ALL: 'all',
  COMPLIANCE_UPDATES: 'compliance_updates',
  ALERTS: 'alerts',
  AUDIT_EVENTS: 'audit_events',
  FRAMEWORK_UPDATES: 'framework_updates',
  SYSTEM_HEALTH: 'system_health'
};

export const CLIENT_TYPES = {
  DASHBOARD: 'dashboard',
  COMPLIANCE_MONITOR: 'compliance_monitor',
  ADMIN_PANEL: 'admin_panel',
  AUDIT_SYSTEM: 'audit_system'
};

export const ALERT_SEVERITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

export const COMPLIANCE_FRAMEWORKS = {
  FHIR: 'fhir',
  GDPR: 'gdpr',
  HIPAA: 'hipaa',
  SOC2: 'soc2'
};

export const SYSTEM_STATUSES = {
  HEALTHY: 'healthy',
  WARNING: 'warning',
  CRITICAL: 'critical',
  ERROR: 'error'
};

export const DEFAULT_COMPLIANCE_METRICS = {
  lastUpdate: new Date().toISOString(),
  overallScore: 98.5,
  frameworks: {
    [COMPLIANCE_FRAMEWORKS.FHIR]: {
      status: 'compliant',
      score: 99,
      lastCheck: new Date().toISOString()
    },
    [COMPLIANCE_FRAMEWORKS.GDPR]: {
      status: 'compliant',
      score: 97,
      lastCheck: new Date().toISOString()
    },
    [COMPLIANCE_FRAMEWORKS.HIPAA]: {
      status: 'compliant',
      score: 99,
      lastCheck: new Date().toISOString()
    },
    [COMPLIANCE_FRAMEWORKS.SOC2]: {
      status: 'compliant',
      score: 98,
      lastCheck: new Date().toISOString()
    }
  },
  activeAlerts: [],
  recentEvents: []
};

export const ERROR_CODES = {
  INVALID_MESSAGE_FORMAT: 'INVALID_MESSAGE_FORMAT',
  AUTHENTICATION_REQUIRED: 'AUTHENTICATION_REQUIRED',
  INVALID_TOKEN: 'INVALID_TOKEN',
  UNKNOWN_MESSAGE_TYPE: 'UNKNOWN_MESSAGE_TYPE',
  COMPLIANCE_CHECK_FAILED: 'COMPLIANCE_CHECK_FAILED',
  SUBSCRIPTION_FAILED: 'SUBSCRIPTION_FAILED',
  MAX_CLIENTS_EXCEEDED: 'MAX_CLIENTS_EXCEEDED',
  CONNECTION_TIMEOUT: 'CONNECTION_TIMEOUT'
};

export const LOG_LEVELS = {
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error'
};