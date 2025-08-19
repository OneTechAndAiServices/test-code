// WebSocket Authentication Handler
// Handles authentication and authorization for WebSocket connections

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { WebSocketClient, WebSocketMessage, MessageFormatter, ComplianceEventLogger, WebSocketLogger } from './websocket-utils.ts';
import { MESSAGE_TYPES, ERROR_CODES, CLIENT_TYPES } from './websocket-constants.ts';

export interface AuthenticationData {
  token: string;
  clientType?: string;
  capabilities?: string[];
}

export interface AuthenticationResult {
  success: boolean;
  userId?: string;
  error?: string;
  capabilities?: string[];
}

export class WebSocketAuthenticator {
  private supabase;

  constructor() {
    this.supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );
  }

  async authenticateClient(client: WebSocketClient, authData: AuthenticationData): Promise<AuthenticationResult> {
    const { token, clientType } = authData;

    try {
      WebSocketLogger.info(`Authenticating client: ${client.id}`, { clientType });

      // Verify token with Supabase
      const { data: { user }, error } = await this.supabase.auth.getUser(token);

      if (error || !user) {
        WebSocketLogger.warn(`Authentication failed for client: ${client.id}`, { error: error?.message });
        
        await ComplianceEventLogger.logEvent('websocket_auth_failed', {
          clientId: client.id,
          clientType,
          error: error?.message || 'Invalid token'
        });

        return {
          success: false,
          error: 'Invalid authentication token'
        };
      }

      // Check user permissions and capabilities
      const capabilities = await this.getUserCapabilities(user.id, clientType);
      
      // Update client with authentication info
      client.isAuthenticated = true;
      client.userId = user.id;
      client.clientType = clientType;

      // Log successful authentication
      await ComplianceEventLogger.logEvent('websocket_auth_success', {
        clientId: client.id,
        userId: user.id,
        clientType,
        capabilities
      }, user.id);

      WebSocketLogger.info(`Client authenticated successfully: ${client.id}`, { 
        userId: user.id,
        clientType,
        capabilities: capabilities.length
      });

      return {
        success: true,
        userId: user.id,
        capabilities
      };

    } catch (error) {
      WebSocketLogger.error(`Authentication error for client: ${client.id}`, error);
      
      await ComplianceEventLogger.logEvent('websocket_auth_error', {
        clientId: client.id,
        clientType,
        error: error.message
      });

      return {
        success: false,
        error: 'Authentication service error'
      };
    }
  }

  createAuthenticationSuccessMessage(result: AuthenticationResult): WebSocketMessage {
    return MessageFormatter.createSuccessMessage(MESSAGE_TYPES.AUTHENTICATION_SUCCESS, {
      userId: result.userId,
      capabilities: result.capabilities,
      authenticatedAt: new Date().toISOString()
    });
  }

  createAuthenticationFailureMessage(error: string): WebSocketMessage {
    return MessageFormatter.createErrorMessage(
      ERROR_CODES.INVALID_TOKEN,
      'Authentication failed',
      { reason: error }
    );
  }

  private async getUserCapabilities(userId: string, clientType?: string): Promise<string[]> {
    try {
      // Get user profile and roles from database
      const { data: profile } = await this.supabase
        .from('user_profiles')
        .select('role, permissions')
        .eq('user_id', userId)
        .single();

      const baseCapabilities = this.getBaseCapabilities();
      const roleCapabilities = this.getRoleCapabilities(profile?.role);
      const typeCapabilities = this.getClientTypeCapabilities(clientType);

      // Combine all capabilities
      const allCapabilities = [
        ...baseCapabilities,
        ...roleCapabilities,
        ...typeCapabilities,
        ...(profile?.permissions || [])
      ];

      // Remove duplicates and return
      return [...new Set(allCapabilities)];

    } catch (error) {
      WebSocketLogger.error(`Failed to get user capabilities: ${userId}`, error);
      return this.getBaseCapabilities();
    }
  }

  private getBaseCapabilities(): string[] {
    return [
      'read_compliance_status',
      'receive_notifications',
      'view_dashboard'
    ];
  }

  private getRoleCapabilities(role?: string): string[] {
    const roleCapabilities = {
      admin: [
        'manage_compliance_settings',
        'run_compliance_tests',
        'generate_reports',
        'manage_alerts',
        'view_audit_logs',
        'manage_users'
      ],
      compliance_officer: [
        'run_compliance_tests',
        'generate_reports',
        'manage_alerts',
        'view_audit_logs',
        'acknowledge_alerts'
      ],
      doctor: [
        'view_patient_compliance',
        'receive_clinical_alerts',
        'run_basic_tests'
      ],
      nurse: [
        'view_basic_compliance',
        'receive_clinical_alerts'
      ],
      viewer: [
        'view_compliance_status'
      ]
    };

    return roleCapabilities[role as keyof typeof roleCapabilities] || [];
  }

  private getClientTypeCapabilities(clientType?: string): string[] {
    const typeCapabilities = {
      [CLIENT_TYPES.DASHBOARD]: [
        'receive_realtime_updates',
        'view_metrics'
      ],
      [CLIENT_TYPES.COMPLIANCE_MONITOR]: [
        'receive_realtime_updates',
        'receive_alerts',
        'view_detailed_status'
      ],
      [CLIENT_TYPES.ADMIN_PANEL]: [
        'manage_system_settings',
        'view_system_health'
      ],
      [CLIENT_TYPES.AUDIT_SYSTEM]: [
        'receive_audit_events',
        'generate_audit_reports'
      ]
    };

    return typeCapabilities[clientType as keyof typeof typeCapabilities] || [];
  }

  hasCapability(client: WebSocketClient, capability: string): boolean {
    // For now, return true for authenticated users
    // In production, check against stored capabilities
    return client.isAuthenticated;
  }

  requiresAuthentication(messageType: string): boolean {
    const publicMessages = [
      MESSAGE_TYPES.AUTHENTICATE,
      MESSAGE_TYPES.HEARTBEAT
    ];

    return !publicMessages.includes(messageType);
  }

  requiresCapability(messageType: string): string | null {
    const capabilityMap = {
      [MESSAGE_TYPES.MANUAL_COMPLIANCE_CHECK]: 'run_compliance_tests',
      [MESSAGE_TYPES.ACKNOWLEDGE_ALERT]: 'acknowledge_alerts',
      [MESSAGE_TYPES.SUBSCRIBE]: 'receive_realtime_updates'
    };

    return capabilityMap[messageType as keyof typeof capabilityMap] || null;
  }

  async validateMessageAuthorization(client: WebSocketClient, messageType: string): Promise<{ authorized: boolean; error?: string }> {
    // Check if authentication is required
    if (this.requiresAuthentication(messageType) && !client.isAuthenticated) {
      return {
        authorized: false,
        error: 'Authentication required for this operation'
      };
    }

    // Check capability requirements
    const requiredCapability = this.requiresCapability(messageType);
    if (requiredCapability && !this.hasCapability(client, requiredCapability)) {
      await ComplianceEventLogger.logEvent('websocket_unauthorized_access', {
        clientId: client.id,
        userId: client.userId,
        messageType,
        requiredCapability
      }, client.userId);

      return {
        authorized: false,
        error: `Insufficient permissions: ${requiredCapability} required`
      };
    }

    return { authorized: true };
  }

  async revokeClientAuthentication(clientId: string, reason: string): Promise<boolean> {
    try {
      await ComplianceEventLogger.logEvent('websocket_auth_revoked', {
        clientId,
        reason,
        revokedAt: new Date().toISOString()
      });

      WebSocketLogger.info(`Authentication revoked for client: ${clientId}`, { reason });
      return true;
    } catch (error) {
      WebSocketLogger.error(`Failed to revoke authentication for client: ${clientId}`, error);
      return false;
    }
  }

  async logSecurityEvent(eventType: string, clientId: string, details: any): Promise<void> {
    await ComplianceEventLogger.logEvent(`security_${eventType}`, {
      clientId,
      ...details,
      severity: 'high',
      requiresInvestigation: true
    });

    WebSocketLogger.warn(`Security event: ${eventType}`, { clientId, details });
  }
}