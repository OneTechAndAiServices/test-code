// Real-time Compliance Monitoring Service
// WebSocket-based live monitoring for medical-grade compliance

import { complianceOrchestrator } from './orchestrator.js';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

export class RealTimeComplianceMonitor {
  constructor() {
    this.websocket = null;
    this.subscribers = new Map();
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 1000;
    this.heartbeatInterval = null;
    this.complianceStatus = {
      overall: 'healthy',
      frameworks: {},
      alerts: [],
      lastUpdate: null
    };
    this.alertThresholds = {
      critical: { score: 70, responseTime: 300 }, // 5 minutes
      high: { score: 80, responseTime: 900 }, // 15 minutes
      medium: { score: 90, responseTime: 3600 }, // 1 hour
      low: { score: 95, responseTime: 86400 } // 24 hours
    };
  }

  // Initialize WebSocket connection
  async connect() {
    try {
      const wsUrl = `wss://${projectId}.supabase.co/functions/v1/make-server-d5d2eeb8/compliance/websocket`;
      
      this.websocket = new WebSocket(wsUrl);
      
      this.websocket.onopen = () => {
        console.log('Compliance WebSocket connected');
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.startHeartbeat();
        this.authenticate();
        this.requestInitialStatus();
      };

      this.websocket.onmessage = (event) => {
        this.handleMessage(JSON.parse(event.data));
      };

      this.websocket.onclose = (event) => {
        console.log('Compliance WebSocket disconnected:', event.code);
        this.isConnected = false;
        this.stopHeartbeat();
        this.handleReconnect();
      };

      this.websocket.onerror = (error) => {
        console.error('Compliance WebSocket error:', error);
        this.notifySubscribers('error', { error: error.message });
      };

    } catch (error) {
      console.error('Failed to connect to compliance WebSocket:', error);
      this.handleReconnect();
    }
  }

  // Handle incoming WebSocket messages
  handleMessage(message) {
    const { type, data, timestamp } = message;

    switch (type) {
      case 'compliance_status_update':
        this.updateComplianceStatus(data);
        break;
      case 'compliance_alert':
        this.handleComplianceAlert(data);
        break;
      case 'framework_status_change':
        this.updateFrameworkStatus(data);
        break;
      case 'audit_event':
        this.handleAuditEvent(data);
        break;
      case 'breach_detected':
        this.handleBreachAlert(data);
        break;
      case 'heartbeat_response':
        // Keep connection alive
        break;
      default:
        console.log('Unknown message type:', type);
    }

    // Notify all subscribers of the update
    this.notifySubscribers(type, { data, timestamp });
  }

  // Update overall compliance status
  updateComplianceStatus(statusData) {
    this.complianceStatus = {
      ...this.complianceStatus,
      ...statusData,
      lastUpdate: new Date().toISOString()
    };

    // Check for compliance degradation
    this.checkComplianceThresholds(statusData);
  }

  // Handle compliance alerts
  handleComplianceAlert(alertData) {
    const alert = {
      id: `alert_${Date.now()}`,
      ...alertData,
      timestamp: new Date().toISOString(),
      acknowledged: false
    };

    this.complianceStatus.alerts.unshift(alert);
    
    // Keep only last 100 alerts
    if (this.complianceStatus.alerts.length > 100) {
      this.complianceStatus.alerts = this.complianceStatus.alerts.slice(0, 100);
    }

    // Trigger immediate notification for critical alerts
    if (alert.severity === 'critical') {
      this.triggerCriticalAlertNotification(alert);
    }
  }

  // Update framework-specific status
  updateFrameworkStatus(frameworkData) {
    const { framework, status, metrics } = frameworkData;
    
    this.complianceStatus.frameworks[framework] = {
      status,
      metrics,
      lastUpdate: new Date().toISOString()
    };

    // Check if framework status change affects overall compliance
    this.recalculateOverallStatus();
  }

  // Handle audit events
  handleAuditEvent(auditData) {
    // Store recent audit events for monitoring
    if (!this.complianceStatus.recentAudits) {
      this.complianceStatus.recentAudits = [];
    }

    this.complianceStatus.recentAudits.unshift({
      ...auditData,
      timestamp: new Date().toISOString()
    });

    // Keep only last 50 audit events
    if (this.complianceStatus.recentAudits.length > 50) {
      this.complianceStatus.recentAudits = this.complianceStatus.recentAudits.slice(0, 50);
    }
  }

  // Handle security breach alerts
  handleBreachAlert(breachData) {
    const criticalAlert = {
      id: `breach_${Date.now()}`,
      type: 'security_breach',
      severity: 'critical',
      title: 'Security Breach Detected',
      description: breachData.description,
      affectedSystems: breachData.systems || [],
      affectedRecords: breachData.recordCount || 0,
      detectionTime: new Date().toISOString(),
      status: 'active',
      requiresImmediate: true
    };

    this.handleComplianceAlert(criticalAlert);
    
    // Trigger emergency response procedures
    this.triggerEmergencyResponse(breachData);
  }

  // Check compliance score thresholds
  checkComplianceThresholds(statusData) {
    const currentScore = statusData.overallScore || 100;
    
    Object.entries(this.alertThresholds).forEach(([level, threshold]) => {
      if (currentScore <= threshold.score) {
        this.createThresholdAlert(level, currentScore, threshold);
      }
    });
  }

  // Create threshold-based alert
  createThresholdAlert(level, score, threshold) {
    const alert = {
      type: 'compliance_threshold',
      severity: level,
      title: `Compliance Score Below ${level.toUpperCase()} Threshold`,
      description: `Current compliance score (${score}%) has fallen below the ${level} threshold (${threshold.score}%)`,
      score: score,
      threshold: threshold.score,
      responseTimeRequired: threshold.responseTime
    };

    this.handleComplianceAlert(alert);
  }

  // Trigger critical alert notifications
  triggerCriticalAlertNotification(alert) {
    // Send immediate notifications to compliance team
    const notification = {
      type: 'critical_compliance_alert',
      alert: alert,
      timestamp: new Date().toISOString(),
      requiresImmediate: true
    };

    // Notify all subscribers immediately
    this.notifySubscribers('critical_alert', notification);

    // In production, also send email/SMS alerts
    this.sendEmergencyNotifications(alert);
  }

  // Trigger emergency response procedures
  triggerEmergencyResponse(breachData) {
    const emergencyResponse = {
      id: `emergency_${Date.now()}`,
      type: 'breach_response',
      severity: 'critical',
      activatedAt: new Date().toISOString(),
      procedures: [
        'Isolate affected systems',
        'Preserve evidence',
        'Notify security team',
        'Activate incident response plan',
        'Prepare regulatory notifications'
      ],
      timeline: {
        immediate: 'System isolation and evidence preservation',
        within_1_hour: 'Security team notification and assessment',
        within_24_hours: 'Incident response plan activation',
        within_72_hours: 'Regulatory notification preparation'
      }
    };

    this.notifySubscribers('emergency_response', emergencyResponse);
  }

  // Recalculate overall compliance status
  recalculateOverallStatus() {
    const frameworks = Object.values(this.complianceStatus.frameworks);
    
    if (frameworks.length === 0) return;

    const scores = frameworks
      .filter(f => f.metrics && f.metrics.score)
      .map(f => f.metrics.score);

    if (scores.length > 0) {
      const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      
      let overallStatus = 'healthy';
      if (averageScore < 70) overallStatus = 'critical';
      else if (averageScore < 80) overallStatus = 'warning';
      else if (averageScore < 90) overallStatus = 'attention';

      this.complianceStatus.overall = overallStatus;
      this.complianceStatus.overallScore = averageScore;
    }
  }

  // Authentication for WebSocket
  authenticate() {
    const token = localStorage.getItem('supabase_token') || publicAnonKey;
    
    this.send({
      type: 'authenticate',
      token: token,
      clientType: 'compliance_monitor'
    });
  }

  // Request initial status
  requestInitialStatus() {
    this.send({
      type: 'request_initial_status',
      timestamp: new Date().toISOString()
    });
  }

  // Send message via WebSocket
  send(message) {
    if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
      this.websocket.send(JSON.stringify(message));
    } else {
      console.warn('Cannot send message: WebSocket not connected');
    }
  }

  // Subscribe to real-time updates
  subscribe(subscriberId, callback) {
    this.subscribers.set(subscriberId, callback);
    
    // Send current status to new subscriber
    callback('initial_status', {
      data: this.complianceStatus,
      timestamp: new Date().toISOString()
    });

    // Return unsubscribe function
    return () => {
      this.subscribers.delete(subscriberId);
    };
  }

  // Notify all subscribers
  notifySubscribers(type, payload) {
    this.subscribers.forEach((callback, subscriberId) => {
      try {
        callback(type, payload);
      } catch (error) {
        console.error(`Error notifying subscriber ${subscriberId}:`, error);
      }
    });
  }

  // Start heartbeat to keep connection alive
  startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected) {
        this.send({ type: 'heartbeat', timestamp: new Date().toISOString() });
      }
    }, 30000); // Every 30 seconds
  }

  // Stop heartbeat
  stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  // Handle reconnection
  handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms`);
      
      setTimeout(() => {
        this.connect();
      }, delay);
    } else {
      console.error('Max reconnection attempts reached');
      this.notifySubscribers('connection_failed', {
        error: 'Maximum reconnection attempts exceeded'
      });
    }
  }

  // Send emergency notifications (mock implementation)
  async sendEmergencyNotifications(alert) {
    // In production, integrate with email/SMS services
    console.log('EMERGENCY NOTIFICATION:', alert);
    
    // Could integrate with services like:
    // - SendGrid for email
    // - Twilio for SMS
    // - Slack for team notifications
    // - PagerDuty for incident management
  }

  // Get current compliance status
  getCurrentStatus() {
    return this.complianceStatus;
  }

  // Acknowledge an alert
  acknowledgeAlert(alertId, userId) {
    const alert = this.complianceStatus.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.acknowledged = true;
      alert.acknowledgedBy = userId;
      alert.acknowledgedAt = new Date().toISOString();
      
      this.send({
        type: 'acknowledge_alert',
        alertId: alertId,
        userId: userId,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Manual compliance check
  async triggerManualCheck(framework = null) {
    this.send({
      type: 'manual_compliance_check',
      framework: framework,
      requestedBy: 'user',
      timestamp: new Date().toISOString()
    });
  }

  // Disconnect WebSocket
  disconnect() {
    if (this.websocket) {
      this.stopHeartbeat();
      this.websocket.close();
      this.websocket = null;
      this.isConnected = false;
      this.subscribers.clear();
    }
  }

  // Get connection status
  getConnectionStatus() {
    return {
      connected: this.isConnected,
      reconnectAttempts: this.reconnectAttempts,
      subscriberCount: this.subscribers.size,
      lastUpdate: this.complianceStatus.lastUpdate
    };
  }
}

// Singleton instance
export const realTimeMonitor = new RealTimeComplianceMonitor();

// Auto-connect when module loads (in browser environment)
if (typeof window !== 'undefined') {
  realTimeMonitor.connect();
}