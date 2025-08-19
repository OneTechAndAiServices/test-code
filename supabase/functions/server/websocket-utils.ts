// WebSocket Utility Functions
// Common utilities for WebSocket client and message handling

import { MESSAGE_TYPES, ERROR_CODES, LOG_LEVELS, WEBSOCKET_CONFIG } from './websocket-constants.ts';
import * as kv from './kv_store.tsx';

export interface WebSocketMessage {
  type: string;
  data?: any;
  timestamp: string;
  clientId?: string;
  error?: string;
}

export interface WebSocketClient {
  id: string;
  socket: WebSocket;
  userId?: string;
  subscriptions: string[];
  lastPing: number;
  isAuthenticated: boolean;
  clientType?: string;
  connectedAt: number;
}

export class WebSocketLogger {
  static log(level: string, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      data: data ? JSON.stringify(data) : undefined
    };

    console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`, data || '');
    
    // In production, you might want to store logs in a database
    // this.storeLog(logEntry);
  }

  static debug(message: string, data?: any) {
    this.log(LOG_LEVELS.DEBUG, message, data);
  }

  static info(message: string, data?: any) {
    this.log(LOG_LEVELS.INFO, message, data);
  }

  static warn(message: string, data?: any) {
    this.log(LOG_LEVELS.WARN, message, data);
  }

  static error(message: string, data?: any) {
    this.log(LOG_LEVELS.ERROR, message, data);
  }
}

export class MessageFormatter {
  static createMessage(type: string, data?: any, error?: string): WebSocketMessage {
    return {
      type,
      data,
      error,
      timestamp: new Date().toISOString()
    };
  }

  static createErrorMessage(errorCode: string, message: string, details?: any): WebSocketMessage {
    return this.createMessage(MESSAGE_TYPES.ERROR, details, `${errorCode}: ${message}`);
  }

  static createSuccessMessage(type: string, data: any): WebSocketMessage {
    return this.createMessage(type, data);
  }

  static validateMessage(message: any): { isValid: boolean; error?: string } {
    if (!message || typeof message !== 'object') {
      return { isValid: false, error: 'Invalid message format' };
    }

    if (!message.type || typeof message.type !== 'string') {
      return { isValid: false, error: 'Message type is required' };
    }

    return { isValid: true };
  }
}

export class ClientManager {
  private static instance: ClientManager;
  private clients = new Map<string, WebSocketClient>();

  static getInstance(): ClientManager {
    if (!ClientManager.instance) {
      ClientManager.instance = new ClientManager();
    }
    return ClientManager.instance;
  }

  addClient(client: WebSocketClient): boolean {
    if (this.clients.size >= WEBSOCKET_CONFIG.MAX_CLIENTS) {
      WebSocketLogger.warn(`Maximum clients exceeded: ${WEBSOCKET_CONFIG.MAX_CLIENTS}`);
      return false;
    }

    this.clients.set(client.id, client);
    WebSocketLogger.info(`Client connected: ${client.id}`, { 
      clientType: client.clientType,
      totalClients: this.clients.size 
    });
    
    return true;
  }

  removeClient(clientId: string): boolean {
    const removed = this.clients.delete(clientId);
    if (removed) {
      WebSocketLogger.info(`Client disconnected: ${clientId}`, { 
        totalClients: this.clients.size 
      });
    }
    return removed;
  }

  getClient(clientId: string): WebSocketClient | undefined {
    return this.clients.get(clientId);
  }

  getAllClients(): WebSocketClient[] {
    return Array.from(this.clients.values());
  }

  getClientCount(): number {
    return this.clients.size;
  }

  getAuthenticatedClients(): WebSocketClient[] {
    return this.getAllClients().filter(client => client.isAuthenticated);
  }

  getClientsBySubscription(subscription: string): WebSocketClient[] {
    return this.getAllClients().filter(client => 
      client.subscriptions.includes(subscription) || 
      client.subscriptions.includes('all')
    );
  }

  updateClientSubscriptions(clientId: string, subscriptions: string[]): boolean {
    const client = this.getClient(clientId);
    if (client) {
      client.subscriptions = [...new Set(subscriptions)];
      return true;
    }
    return false;
  }

  updateClientPing(clientId: string): boolean {
    const client = this.getClient(clientId);
    if (client) {
      client.lastPing = Date.now();
      return true;
    }
    return false;
  }

  getStaleClients(): WebSocketClient[] {
    const now = Date.now();
    const threshold = WEBSOCKET_CONFIG.STALE_CONNECTION_THRESHOLD;
    
    return this.getAllClients().filter(client => 
      now - client.lastPing > threshold
    );
  }

  cleanupStaleClients(): number {
    const staleClients = this.getStaleClients();
    let cleanedCount = 0;

    for (const client of staleClients) {
      try {
        client.socket.close();
        this.removeClient(client.id);
        cleanedCount++;
      } catch (error) {
        WebSocketLogger.error(`Error closing stale client connection: ${client.id}`, error);
      }
    }

    if (cleanedCount > 0) {
      WebSocketLogger.info(`Cleaned up ${cleanedCount} stale connections`);
    }

    return cleanedCount;
  }
}

export class MessageSender {
  static sendToClient(client: WebSocketClient, message: WebSocketMessage): boolean {
    if (client.socket.readyState !== WebSocket.OPEN) {
      WebSocketLogger.warn(`Cannot send message to client ${client.id}: connection not open`);
      return false;
    }

    try {
      client.socket.send(JSON.stringify(message));
      return true;
    } catch (error) {
      WebSocketLogger.error(`Error sending message to client ${client.id}`, error);
      return false;
    }
  }

  static broadcastToAll(message: WebSocketMessage, filter?: (client: WebSocketClient) => boolean): number {
    const clientManager = ClientManager.getInstance();
    const clients = clientManager.getAllClients();
    let sentCount = 0;

    for (const client of clients) {
      if (!filter || filter(client)) {
        if (this.sendToClient(client, message)) {
          sentCount++;
        }
      }
    }

    return sentCount;
  }

  static broadcastToSubscribers(subscription: string, message: WebSocketMessage): number {
    const clientManager = ClientManager.getInstance();
    const subscribers = clientManager.getClientsBySubscription(subscription);
    let sentCount = 0;

    for (const client of subscribers) {
      if (this.sendToClient(client, message)) {
        sentCount++;
      }
    }

    return sentCount;
  }

  static broadcastToAuthenticated(message: WebSocketMessage): number {
    return this.broadcastToAll(message, (client) => client.isAuthenticated);
  }
}

export class ComplianceEventLogger {
  static async logEvent(eventType: string, data: any, userId?: string): Promise<string> {
    const eventId = `ws_event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const event = {
      id: eventId,
      type: eventType,
      timestamp: new Date().toISOString(),
      userId,
      data: await this.sanitizeEventData(data),
      source: 'websocket_service'
    };

    try {
      // Store in key-value store
      await kv.set(`ws_event:${eventId}`, event);
      
      // Index by event type
      const typeIndex = await kv.get(`ws_event_index:${eventType}`) || [];
      typeIndex.unshift(eventId);
      
      // Keep only last 1000 events per type
      if (typeIndex.length > 1000) {
        const removedEvents = typeIndex.splice(1000);
        // Clean up old events
        for (const oldEventId of removedEvents) {
          await kv.del(`ws_event:${oldEventId}`);
        }
      }
      
      await kv.set(`ws_event_index:${eventType}`, typeIndex);
      
      WebSocketLogger.debug(`Event logged: ${eventType}`, { eventId });
      return eventId;
    } catch (error) {
      WebSocketLogger.error(`Failed to log event: ${eventType}`, error);
      throw error;
    }
  }

  static async sanitizeEventData(data: any): Promise<any> {
    // Remove sensitive information from event data
    const sensitiveFields = ['password', 'token', 'apiKey', 'secret'];
    
    if (typeof data !== 'object' || data === null) {
      return data;
    }

    const sanitized = { ...data };
    
    for (const field of sensitiveFields) {
      if (field in sanitized) {
        sanitized[field] = '[REDACTED]';
      }
    }

    return sanitized;
  }

  static async getRecentEvents(eventType?: string, limit = 50): Promise<any[]> {
    try {
      if (eventType) {
        const eventIds = await kv.get(`ws_event_index:${eventType}`) || [];
        const events = [];
        
        for (const eventId of eventIds.slice(0, limit)) {
          const event = await kv.get(`ws_event:${eventId}`);
          if (event) events.push(event);
        }
        
        return events;
      } else {
        // Get all recent events (simplified implementation)
        const allEvents = await kv.getByPrefix('ws_event:');
        return allEvents
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
          .slice(0, limit);
      }
    } catch (error) {
      WebSocketLogger.error('Failed to get recent events', error);
      return [];
    }
  }
}

export class PerformanceMonitor {
  private static metrics = {
    messagesProcessed: 0,
    messagesSent: 0,
    errorsCount: 0,
    connectionCount: 0,
    averageResponseTime: 0,
    lastReset: Date.now()
  };

  static incrementMessagesProcessed() {
    this.metrics.messagesProcessed++;
  }

  static incrementMessagesSent() {
    this.metrics.messagesSent++;
  }

  static incrementErrors() {
    this.metrics.errorsCount++;
  }

  static updateConnectionCount(count: number) {
    this.metrics.connectionCount = count;
  }

  static recordResponseTime(responseTime: number) {
    // Simple moving average calculation
    const weight = 0.1;
    this.metrics.averageResponseTime = 
      (this.metrics.averageResponseTime * (1 - weight)) + (responseTime * weight);
  }

  static getMetrics() {
    const uptimeMs = Date.now() - this.metrics.lastReset;
    
    return {
      ...this.metrics,
      uptimeMs,
      messagesPerSecond: this.metrics.messagesProcessed / (uptimeMs / 1000),
      errorRate: this.metrics.errorsCount / Math.max(this.metrics.messagesProcessed, 1),
      timestamp: new Date().toISOString()
    };
  }

  static resetMetrics() {
    this.metrics = {
      messagesProcessed: 0,
      messagesSent: 0,
      errorsCount: 0,
      connectionCount: 0,
      averageResponseTime: 0,
      lastReset: Date.now()
    };
  }
}

export function generateClientId(): string {
  return `ws_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

export function createHealthCheckResponse() {
  const clientManager = ClientManager.getInstance();
  const performanceMetrics = PerformanceMonitor.getMetrics();
  
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    connections: {
      total: clientManager.getClientCount(),
      authenticated: clientManager.getAuthenticatedClients().length
    },
    performance: performanceMetrics,
    uptime: process.uptime ? process.uptime() : 'unknown'
  };
}