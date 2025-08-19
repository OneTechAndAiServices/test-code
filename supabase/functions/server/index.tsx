import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { Hono } from 'https://esm.sh/hono'
import { cors } from 'https://esm.sh/hono/cors'
import { logger } from 'https://esm.sh/hono/logger'
import { handleWebSocketRequest, webSocketService } from './compliance-websocket.ts'

const app = new Hono()

// CORS configuration for medical-grade security
app.use('*', cors({
  origin: ['https://localhost:3000', 'https://*.gpsurgery.com'],
  allowHeaders: ['Content-Type', 'Authorization', 'Upgrade', 'Connection'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  exposeHeaders: ['X-Compliance-Status', 'X-Audit-ID'],
  maxAge: 86400,
  credentials: true
}))

app.use('*', logger(console.log))

// WebSocket endpoint for real-time compliance monitoring
app.get('/make-server-d5d2eeb8/compliance/websocket', async (c) => {
  const upgradeHeader = c.req.header('upgrade')
  
  if (upgradeHeader?.toLowerCase() === 'websocket') {
    // Handle WebSocket upgrade
    return handleWebSocketRequest(c.req.raw)
  } else {
    // Return WebSocket connection info
    return c.json({
      service: 'Real-time Compliance Monitoring WebSocket',
      endpoint: '/make-server-d5d2eeb8/compliance/websocket',
      protocol: 'WebSocket',
      status: 'available',
      connectionInfo: {
        upgradeRequired: true,
        supportedProtocols: ['websocket'],
        authenticationRequired: true
      },
      healthStatus: webSocketService.getHealthStatus()
    })
  }
})

// Health check endpoint for WebSocket service
app.get('/make-server-d5d2eeb8/compliance/websocket/health', (c) => {
  const healthStatus = webSocketService.getHealthStatus()
  return c.json(healthStatus)
})

// Import and mount existing compliance routes
import './compliance-service.ts'

// Health check endpoint
app.get('/make-server-d5d2eeb8/health', (c) => {
  return c.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      compliance: 'operational',
      websocket: 'operational',
      realtime_monitoring: 'operational'
    },
    version: '1.0.0'
  })
})

// Graceful shutdown handling
const shutdownHandler = () => {
  console.log('Shutting down compliance WebSocket service...')
  webSocketService.shutdown()
}

// Register shutdown handlers
if (typeof Deno !== 'undefined') {
  Deno.addSignalListener('SIGINT', shutdownHandler)
  Deno.addSignalListener('SIGTERM', shutdownHandler)
}

// Global error handler
app.onError((err, c) => {
  console.error('Server error:', err)
  return c.json({
    error: 'Internal server error',
    timestamp: new Date().toISOString(),
    service: 'compliance-monitoring'
  }, 500)
})

// 404 handler
app.notFound((c) => {
  return c.json({
    error: 'Endpoint not found',
    availableEndpoints: [
      '/make-server-d5d2eeb8/health',
      '/make-server-d5d2eeb8/compliance/websocket',
      '/make-server-d5d2eeb8/compliance/dashboard'
    ],
    timestamp: new Date().toISOString()
  }, 404)
})

// Start the server
Deno.serve(app.fetch)