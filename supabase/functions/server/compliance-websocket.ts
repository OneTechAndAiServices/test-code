import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { 
  WebSocketClient, 
  MessageFormatter, 
  MessageSender, 
  ClientManager, 
  WebSocketLogger,
  PerformanceMonitor,
  ComplianceEventLogger,
  generateClientId,
  createHealthCheckResponse
} from './websocket-utils.ts'
import { WebSocketAuthenticator } from './websocket-auth.ts'
import { 
  WEBSOCKET_CONFIG, 
  MESSAGE_TYPES, 
  ERROR_CODES, 
  DEFAULT_COMPLIANCE_METRICS 
} from './websocket-constants.ts'

// Main WebSocket Service for Real-time Compliance Monitoring
export class ComplianceWebSocketService {
  private clientManager: ClientManager
  private authenticator: WebSocketAuthenticator
  private complianceMetrics: any
  private intervals: number[]

  constructor() {
    this.clientManager = ClientManager.getInstance()
    this.authenticator = new WebSocketAuthenticator()
    this.complianceMetrics = { ...DEFAULT_COMPLIANCE_METRICS }
    this.intervals = []
    this.startBackgroundTasks()
  }

  async handleWebSocket(request: Request): Promise<Response> {
    const upgrade = request.headers.get("upgrade") || ""
    
    if (upgrade.toLowerCase() !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 })
    }

    const { socket, response } = Deno.upgradeWebSocket(request)
    const clientId = generateClientId()
    
    const client: WebSocketClient = {
      id: clientId,
      socket: socket,
      subscriptions: [],
      lastPing: Date.now(),
      isAuthenticated: false,
      connectedAt: Date.now()
    }

    socket.onopen = () => this.handleClientConnect(client)
    socket.onmessage = async (event) => await this.handleClientMessage(client, event)
    socket.onclose = () => this.handleClientDisconnect(client)
    socket.onerror = (error) => this.handleClientError(client, error)

    return response
  }

  private handleClientConnect(client: WebSocketClient): void {
    const added = this.clientManager.addClient(client)
    
    if (!added) {
      const errorMsg = MessageFormatter.createErrorMessage(
        ERROR_CODES.MAX_CLIENTS_EXCEEDED,
        'Maximum client limit reached'
      )
      MessageSender.sendToClient(client, errorMsg)
      client.socket.close()
      return
    }

    PerformanceMonitor.updateConnectionCount(this.clientManager.getClientCount())
    
    const welcomeMsg = MessageFormatter.createMessage(MESSAGE_TYPES.CONNECTION_ESTABLISHED, {
      clientId: client.id,
      serverTime: new Date().toISOString()
    })
    
    MessageSender.sendToClient(client, welcomeMsg)
  }

  private async handleClientMessage(client: WebSocketClient, event: MessageEvent): Promise<void> {
    const startTime = Date.now()
    
    try {
      PerformanceMonitor.incrementMessagesProcessed()
      
      const message = JSON.parse(event.data)
      const validation = MessageFormatter.validateMessage(message)
      
      if (!validation.isValid) {
        const errorMsg = MessageFormatter.createErrorMessage(
          ERROR_CODES.INVALID_MESSAGE_FORMAT,
          validation.error!
        )
        MessageSender.sendToClient(client, errorMsg)
        return
      }

      // Check authorization
      const authCheck = await this.authenticator.validateMessageAuthorization(client, message.type)
      if (!authCheck.authorized) {
        const errorMsg = MessageFormatter.createErrorMessage(
          ERROR_CODES.AUTHENTICATION_REQUIRED,
          authCheck.error!
        )
        MessageSender.sendToClient(client, errorMsg)
        return
      }

      await this.processClientMessage(client, message)
      
    } catch (error) {
      PerformanceMonitor.incrementErrors()
      WebSocketLogger.error(`Message handling error for client ${client.id}`, error)
      
      const errorMsg = MessageFormatter.createErrorMessage(
        ERROR_CODES.INVALID_MESSAGE_FORMAT,
        'Message processing failed'
      )
      MessageSender.sendToClient(client, errorMsg)
    } finally {
      const responseTime = Date.now() - startTime
      PerformanceMonitor.recordResponseTime(responseTime)
    }
  }

  private async processClientMessage(client: WebSocketClient, message: any): Promise<void> {
    const { type, ...data } = message

    switch (type) {
      case MESSAGE_TYPES.AUTHENTICATE:
        await this.handleAuthentication(client, data)
        break
        
      case MESSAGE_TYPES.SUBSCRIBE:
        this.handleSubscription(client, data)
        break
        
      case MESSAGE_TYPES.REQUEST_INITIAL_STATUS:
        this.sendInitialStatus(client)
        break
        
      case MESSAGE_TYPES.MANUAL_COMPLIANCE_CHECK:
        await this.handleComplianceCheck(client, data)
        break
        
      case MESSAGE_TYPES.ACKNOWLEDGE_ALERT:
        await this.handleAlertAcknowledgment(client, data)
        break
        
      case MESSAGE_TYPES.HEARTBEAT:
        this.handleHeartbeat(client)
        break
        
      default:
        const errorMsg = MessageFormatter.createErrorMessage(
          ERROR_CODES.UNKNOWN_MESSAGE_TYPE,
          `Unknown message type: ${type}`
        )
        MessageSender.sendToClient(client, errorMsg)
    }
  }

  private async handleAuthentication(client: WebSocketClient, data: any): Promise<void> {
    const result = await this.authenticator.authenticateClient(client, data)
    
    if (result.success) {
      const successMsg = this.authenticator.createAuthenticationSuccessMessage(result)
      MessageSender.sendToClient(client, successMsg)
    } else {
      const failureMsg = this.authenticator.createAuthenticationFailureMessage(result.error!)
      MessageSender.sendToClient(client, failureMsg)
    }
  }

  private handleSubscription(client: WebSocketClient, data: any): void {
    const { subscriptions = [] } = data
    this.clientManager.updateClientSubscriptions(client.id, subscriptions)
    
    const updateMsg = MessageFormatter.createMessage(MESSAGE_TYPES.SUBSCRIPTION_UPDATED, {
      subscriptions: client.subscriptions
    })
    MessageSender.sendToClient(client, updateMsg)
  }

  private sendInitialStatus(client: WebSocketClient): void {
    const statusMsg = MessageFormatter.createMessage(MESSAGE_TYPES.COMPLIANCE_STATUS_UPDATE, {
      ...this.complianceMetrics,
      clientId: client.id
    })
    MessageSender.sendToClient(client, statusMsg)
  }

  private async handleComplianceCheck(client: WebSocketClient, data: any): Promise<void> {
    try {
      const { framework } = data
      const result = await this.performComplianceCheck(framework)
      
      if (framework && this.complianceMetrics.frameworks[framework]) {
        this.complianceMetrics.frameworks[framework] = {
          ...this.complianceMetrics.frameworks[framework],
          ...result,
          lastCheck: new Date().toISOString()
        }
      }
      
      this.broadcastComplianceUpdate()
      
      await ComplianceEventLogger.logEvent('manual_compliance_check', {
        framework,
        clientId: client.id,
        result
      }, client.userId)
      
    } catch (error) {
      const errorMsg = MessageFormatter.createErrorMessage(
        ERROR_CODES.COMPLIANCE_CHECK_FAILED,
        'Compliance check failed'
      )
      MessageSender.sendToClient(client, errorMsg)
    }
  }

  private async handleAlertAcknowledgment(client: WebSocketClient, data: any): Promise<void> {
    const { alertId } = data
    
    // Find and update alert
    const alertIndex = this.complianceMetrics.activeAlerts.findIndex(
      (alert: any) => alert.id === alertId
    )
    
    if (alertIndex !== -1) {
      this.complianceMetrics.activeAlerts[alertIndex] = {
        ...this.complianceMetrics.activeAlerts[alertIndex],
        acknowledged: true,
        acknowledgedBy: client.userId,
        acknowledgedAt: new Date().toISOString()
      }

      const ackMsg = MessageFormatter.createMessage(MESSAGE_TYPES.ALERT_ACKNOWLEDGED, {
        alertId,
        acknowledgedBy: client.userId
      })
      
      MessageSender.broadcastToAuthenticated(ackMsg)
      
      await ComplianceEventLogger.logEvent('alert_acknowledged', {
        alertId,
        clientId: client.id
      }, client.userId)
    }
  }

  private handleHeartbeat(client: WebSocketClient): void {
    this.clientManager.updateClientPing(client.id)
    
    const heartbeatMsg = MessageFormatter.createMessage(MESSAGE_TYPES.HEARTBEAT_RESPONSE, {
      serverTime: new Date().toISOString()
    })
    MessageSender.sendToClient(client, heartbeatMsg)
  }

  private handleClientDisconnect(client: WebSocketClient): void {
    this.clientManager.removeClient(client.id)
    PerformanceMonitor.updateConnectionCount(this.clientManager.getClientCount())
  }

  private handleClientError(client: WebSocketClient, error: any): void {
    WebSocketLogger.error(`WebSocket error for client ${client.id}`, error)
    this.clientManager.removeClient(client.id)
  }

  private startBackgroundTasks(): void {
    // Periodic status updates
    const statusInterval = setInterval(() => {
      this.updateComplianceMetrics()
      this.broadcastComplianceUpdate()
    }, WEBSOCKET_CONFIG.STATUS_UPDATE_INTERVAL)

    // Client cleanup
    const cleanupInterval = setInterval(() => {
      this.clientManager.cleanupStaleClients()
    }, WEBSOCKET_CONFIG.CLIENT_CLEANUP_INTERVAL)

    // Server heartbeat
    const heartbeatInterval = setInterval(() => {
      this.broadcastServerHeartbeat()
    }, WEBSOCKET_CONFIG.HEARTBEAT_INTERVAL)

    this.intervals.push(statusInterval, cleanupInterval, heartbeatInterval)
  }

  private updateComplianceMetrics(): void {
    const now = new Date().toISOString()
    
    // Simulate metric updates
    Object.keys(this.complianceMetrics.frameworks).forEach(framework => {
      const current = this.complianceMetrics.frameworks[framework]
      const adjustment = (Math.random() - 0.5) * 1 // Small random adjustment
      
      this.complianceMetrics.frameworks[framework] = {
        ...current,
        score: Math.max(85, Math.min(100, current.score + adjustment)),
        lastUpdate: now
      }
    })

    // Update overall score
    const scores = Object.values(this.complianceMetrics.frameworks).map((f: any) => f.score)
    this.complianceMetrics.overallScore = scores.reduce((sum, score) => sum + score, 0) / scores.length
    this.complianceMetrics.lastUpdate = now
  }

  private broadcastComplianceUpdate(): void {
    const updateMsg = MessageFormatter.createMessage(MESSAGE_TYPES.COMPLIANCE_STATUS_UPDATE, 
      this.complianceMetrics
    )
    MessageSender.broadcastToAuthenticated(updateMsg)
  }

  private broadcastServerHeartbeat(): void {
    const heartbeatMsg = MessageFormatter.createMessage(MESSAGE_TYPES.SERVER_HEARTBEAT, {
      serverTime: new Date().toISOString(),
      connectedClients: this.clientManager.getClientCount(),
      authenticatedClients: this.clientManager.getAuthenticatedClients().length
    })
    MessageSender.broadcastToAll(heartbeatMsg)
  }

  private async performComplianceCheck(framework?: string): Promise<any> {
    // Mock compliance check
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 400))
    
    return {
      score: Math.floor(Math.random() * 15) + 85, // 85-100
      status: 'compliant',
      lastCheck: new Date().toISOString()
    }
  }

  getHealthStatus() {
    return createHealthCheckResponse()
  }

  shutdown(): void {
    this.intervals.forEach(interval => clearInterval(interval))
    
    const shutdownMsg = MessageFormatter.createMessage('server_shutdown', {
      message: 'Server is shutting down',
      timestamp: new Date().toISOString()
    })
    MessageSender.broadcastToAll(shutdownMsg)
    
    // Close all client connections
    for (const client of this.clientManager.getAllClients()) {
      try {
        client.socket.close()
      } catch (error) {
        // Ignore close errors during shutdown
      }
    }
  }
}

// Export the service for use in the main server
export const webSocketService = new ComplianceWebSocketService()

// Handler function for Deno serve
export async function handleWebSocketRequest(request: Request): Promise<Response> {
  return webSocketService.handleWebSocket(request)
}