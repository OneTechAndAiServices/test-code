'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { 
  Activity, AlertTriangle, CheckCircle, Clock, Download, Play, Pause, 
  RefreshCw, Shield, Zap, TrendingUp, Users, Database, FileText,
  AlertCircle, XCircle, BarChart3, LineChart, PieChart, Settings
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Progress } from '../ui/progress'
import { Alert, AlertDescription, AlertTitle } from '../ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { realTimeMonitor } from '../../lib/compliance/realtime-monitor.js'
import { reportGenerator } from '../../lib/compliance/report-generator.js'
import { automatedTestSuite } from '../../lib/compliance/automated-testing.js'

export function RealTimeComplianceDashboard() {
  const [realTimeData, setRealTimeData] = useState(null)
  const [connectionStatus, setConnectionStatus] = useState('disconnected')
  const [testResults, setTestResults] = useState([])
  const [activeAlerts, setActiveAlerts] = useState([])
  const [performanceMetrics, setPerformanceMetrics] = useState(null)
  const [reportHistory, setReportHistory] = useState([])
  const [isMonitoringActive, setIsMonitoringActive] = useState(true)
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h')
  const [autoRefresh, setAutoRefresh] = useState(true)

  // Real-time data subscription
  useEffect(() => {
    let unsubscribe = null

    const initializeRealTimeMonitoring = async () => {
      try {
        // Connect to real-time monitoring
        await realTimeMonitor.connect()
        
        // Subscribe to updates
        unsubscribe = realTimeMonitor.subscribe('dashboard', (type, payload) => {
          handleRealTimeUpdate(type, payload)
        })

        setConnectionStatus('connected')
      } catch (error) {
        console.error('Failed to initialize real-time monitoring:', error)
        setConnectionStatus('error')
      }
    }

    if (isMonitoringActive) {
      initializeRealTimeMonitoring()
    }

    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
      if (!isMonitoringActive) {
        realTimeMonitor.disconnect()
      }
    }
  }, [isMonitoringActive])

  // Handle real-time updates
  const handleRealTimeUpdate = useCallback((type, payload) => {
    const { data, timestamp } = payload

    switch (type) {
      case 'initial_status':
      case 'compliance_status_update':
        setRealTimeData(data)
        break
      
      case 'compliance_alert':
        setActiveAlerts(prev => [data, ...prev.slice(0, 9)]) // Keep last 10
        break
      
      case 'test_execution_completed':
        setTestResults(prev => [data.execution, ...prev.slice(0, 19)]) // Keep last 20
        break
      
      case 'critical_alert':
        // Handle critical alerts with immediate notification
        setActiveAlerts(prev => [{ ...data.alert, critical: true }, ...prev])
        if (Notification.permission === 'granted') {
          new Notification('Critical Compliance Alert', {
            body: data.alert.description,
            icon: '/favicon.ico'
          })
        }
        break
      
      case 'connection_failed':
        setConnectionStatus('error')
        break
      
      default:
        console.log('Unhandled real-time update:', type, data)
    }
  }, [])

  // Load initial data
  useEffect(() => {
    loadInitialData()
  }, [])

  // Auto-refresh data
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      refreshData()
    }, 30000) // Refresh every 30 seconds

    return () => clearInterval(interval)
  }, [autoRefresh])

  const loadInitialData = async () => {
    try {
      // Load test results
      const testData = automatedTestSuite.getTestResults(20)
      setTestResults(testData)

      // Load performance metrics
      const metrics = automatedTestSuite.getPerformanceMetrics()
      setPerformanceMetrics(metrics)

      // Load report history
      const reports = reportGenerator.getReportHistory()
      setReportHistory(reports)

      // Get current real-time status
      const currentStatus = realTimeMonitor.getCurrentStatus()
      if (currentStatus) {
        setRealTimeData(currentStatus)
        setActiveAlerts(currentStatus.alerts || [])
      }

    } catch (error) {
      console.error('Failed to load initial data:', error)
    }
  }

  const refreshData = async () => {
    await loadInitialData()
    
    // Trigger manual compliance check
    await realTimeMonitor.triggerManualCheck()
  }

  const toggleMonitoring = () => {
    setIsMonitoringActive(!isMonitoringActive)
  }

  const acknowledgeAlert = async (alertId) => {
    await realTimeMonitor.acknowledgeAlert(alertId, 'current_user')
    setActiveAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ))
  }

  const runManualTest = async (framework) => {
    try {
      const result = await automatedTestSuite.runManualTest(framework)
      setTestResults(prev => [result, ...prev.slice(0, 19)])
    } catch (error) {
      console.error('Manual test failed:', error)
    }
  }

  const generateReport = async (type, format) => {
    try {
      const result = await reportGenerator.generateReport({
        type: type,
        format: format,
        region: 'UK'
      })
      
      if (result.success) {
        setReportHistory(prev => [result.report, ...prev.slice(0, 9)])
        
        // Trigger download
        if (result.downloadUrl) {
          window.open(result.downloadUrl, '_blank')
        }
      }
    } catch (error) {
      console.error('Report generation failed:', error)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
      case 'compliant':
      case 'passed':
        return 'text-green-600 bg-green-100'
      case 'warning':
      case 'attention':
        return 'text-yellow-600 bg-yellow-100'
      case 'critical':
      case 'failed':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getConnectionStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'disconnected':
        return <XCircle className="h-4 w-4 text-red-600" />
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with Real-time Status */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="flex items-center gap-3 text-3xl mb-2">
              <Activity className="h-8 w-8 text-blue-600" />
              Real-Time Compliance Monitoring
            </h1>
            <p className="text-gray-600">
              Live compliance monitoring, automated testing, and real-time reporting
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-md border">
              {getConnectionStatusIcon()}
              <span className="text-sm font-medium">
                {connectionStatus.charAt(0).toUpperCase() + connectionStatus.slice(1)}
              </span>
            </div>
            
            <Button
              onClick={toggleMonitoring}
              variant={isMonitoringActive ? "default" : "outline"}
              size="sm"
            >
              {isMonitoringActive ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isMonitoringActive ? 'Pause' : 'Start'} Monitoring
            </Button>
            
            <Button onClick={refreshData} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Real-time Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <Shield className="h-8 w-8 text-blue-500" />
                <span className="text-2xl font-bold">
                  {realTimeData?.overallScore || 0}%
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Overall Compliance</p>
              <Progress value={realTimeData?.overallScore || 0} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
                <span className="text-2xl font-bold">{activeAlerts.length}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Active Alerts</p>
              <Badge variant="outline" className="mt-2">
                {activeAlerts.filter(a => a.severity === 'critical').length} Critical
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <Zap className="h-8 w-8 text-green-500" />
                <span className="text-2xl font-bold">
                  {performanceMetrics?.totalTests || 0}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Tests Executed</p>
              <Badge variant="outline" className="mt-2">
                {Math.round((performanceMetrics?.passedTests / performanceMetrics?.totalTests * 100) || 0)}% Pass Rate
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <TrendingUp className="h-8 w-8 text-purple-500" />
                <span className="text-2xl font-bold">
                  {realTimeData?.recentAudits?.length || 0}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Recent Audit Events</p>
              <Badge variant="outline" className="mt-2">
                Last: {realTimeData?.lastUpdate ? new Date(realTimeData.lastUpdate).toLocaleTimeString() : 'N/A'}
              </Badge>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="realtime" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="realtime">Real-time</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="testing">Testing</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Real-time Monitoring Tab */}
          <TabsContent value="realtime" className="space-y-6">
            {/* Framework Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {realTimeData?.frameworks && Object.entries(realTimeData.frameworks).map(([framework, data]) => (
                <Card key={framework}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm">
                      <Database className="h-4 w-4" />
                      {framework.toUpperCase()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getStatusColor(data.status)}>
                        {data.status}
                      </Badge>
                    </div>
                    {data.metrics && (
                      <div className="space-y-1 text-sm text-gray-600">
                        {data.metrics.score && (
                          <div>Score: {data.metrics.score}%</div>
                        )}
                        <div>Last Update: {new Date(data.lastUpdate).toLocaleTimeString()}</div>
                      </div>
                    )}
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="mt-2 w-full"
                      onClick={() => runManualTest(framework)}
                    >
                      Run Test
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Live Activity Feed */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Live Activity Feed
                </CardTitle>
                <CardDescription>
                  Real-time compliance events and system activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {realTimeData?.recentAudits?.slice(0, 10).map((event, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <p className="font-medium">{event.type || 'System Event'}</p>
                        <p className="text-sm text-gray-600">{event.description || 'Compliance activity detected'}</p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                  
                  {(!realTimeData?.recentAudits || realTimeData.recentAudits.length === 0) && (
                    <div className="text-center py-8 text-gray-500">
                      <Activity className="h-12 w-12 mx-auto mb-2 opacity-30" />
                      <p>No recent activity</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Active Alerts ({activeAlerts.length})
                  </span>
                  <Button size="sm" variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeAlerts.map((alert, index) => (
                    <Alert key={alert.id || index} className={`border-l-4 ${
                      alert.severity === 'critical' ? 'border-l-red-500' :
                      alert.severity === 'high' ? 'border-l-orange-500' :
                      alert.severity === 'medium' ? 'border-l-yellow-500' :
                      'border-l-blue-500'
                    }`}>
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle className="flex items-center justify-between">
                        <span>{alert.title || alert.type}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant={alert.severity === 'critical' ? 'destructive' : 'secondary'}>
                            {alert.severity}
                          </Badge>
                          {!alert.acknowledged && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => acknowledgeAlert(alert.id)}
                            >
                              Acknowledge
                            </Button>
                          )}
                        </div>
                      </AlertTitle>
                      <AlertDescription>
                        <p>{alert.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span>Framework: {alert.framework || 'System'}</span>
                          <span>Time: {new Date(alert.timestamp).toLocaleString()}</span>
                          {alert.acknowledged && (
                            <span className="text-green-600">✓ Acknowledged</span>
                          )}
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                  
                  {activeAlerts.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
                      <p>No active alerts</p>
                      <p className="text-sm">All systems operating normally</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Testing Tab */}
          <TabsContent value="testing" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Test Execution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Test Execution
                  </CardTitle>
                  <CardDescription>
                    Run manual compliance tests and view automated results
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {Object.keys(automatedTestSuite.getTestSuites()).map(framework => (
                      <Button 
                        key={framework}
                        variant="outline" 
                        onClick={() => runManualTest(framework)}
                        className="w-full"
                      >
                        Test {framework.toUpperCase()}
                      </Button>
                    ))}
                  </div>
                  
                  {performanceMetrics && (
                    <div className="pt-4 border-t space-y-2">
                      <h4 className="font-medium">Performance Metrics</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Total Tests:</span>
                          <span className="ml-2 font-medium">{performanceMetrics.totalTests}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Success Rate:</span>
                          <span className="ml-2 font-medium">
                            {Math.round((performanceMetrics.passedTests / performanceMetrics.totalTests * 100) || 0)}%
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Avg Duration:</span>
                          <span className="ml-2 font-medium">
                            {Math.round(performanceMetrics.averageExecutionTime / 1000) || 0}s
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Last Run:</span>
                          <span className="ml-2 font-medium">
                            {performanceMetrics.lastExecution ? 
                              new Date(performanceMetrics.lastExecution).toLocaleTimeString() : 
                              'Never'
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recent Test Results */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Test Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {testResults.slice(0, 10).map((result, index) => (
                      <div key={result.id || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div>
                          <div className="font-medium">{result.framework?.toUpperCase()} Test</div>
                          <div className="text-sm text-gray-600">
                            {new Date(result.startTime).toLocaleString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(result.overallResult?.status || result.status)}>
                            {result.overallResult?.status || result.status || 'Unknown'}
                          </Badge>
                          {result.overallResult && (
                            <div className="text-xs text-gray-500 mt-1">
                              {result.overallResult.passedTests}/{result.overallResult.totalTests} passed
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {testResults.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Zap className="h-12 w-12 mx-auto mb-2 opacity-30" />
                        <p>No test results yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Report Generation */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Generate Reports
                  </CardTitle>
                  <CardDescription>
                    Create compliance reports in various formats
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => generateReport('executive_summary', 'pdf')}
                      className="justify-start"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Executive Summary (PDF)
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => generateReport('detailed_audit', 'pdf')}
                      className="justify-start"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Detailed Audit Report (PDF)
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => generateReport('regulatory_filing', 'json')}
                      className="justify-start"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Regulatory Filing (JSON)
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => generateReport('framework_specific', 'csv')}
                      className="justify-start"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Framework Analysis (CSV)
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Report History */}
              <Card>
                <CardHeader>
                  <CardTitle>Report History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {reportHistory.slice(0, 10).map((report, index) => (
                      <div key={report.id || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div>
                          <div className="font-medium">{report.type?.replace(/_/g, ' ')}</div>
                          <div className="text-sm text-gray-600">
                            {new Date(report.generatedAt).toLocaleString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{report.format?.toUpperCase()}</Badge>
                          {report.downloadUrl && (
                            <Button size="sm" variant="outline" asChild>
                              <a href={report.downloadUrl} target="_blank" rel="noopener noreferrer">
                                <Download className="h-3 w-3" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {reportHistory.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <FileText className="h-12 w-12 mx-auto mb-2 opacity-30" />
                        <p>No reports generated yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Compliance Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-40 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                      <p>Trend analysis</p>
                      <p className="text-sm">Coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Framework Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-40 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <PieChart className="h-8 w-8 mx-auto mb-2" />
                      <p>Distribution chart</p>
                      <p className="text-sm">Coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChart className="h-5 w-5" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-40 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <LineChart className="h-8 w-8 mx-auto mb-2" />
                      <p>Performance chart</p>
                      <p className="text-sm">Coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Monitoring Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Auto Refresh</h4>
                    <p className="text-sm text-gray-600">Automatically refresh data every 30 seconds</p>
                  </div>
                  <Button
                    variant={autoRefresh ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAutoRefresh(!autoRefresh)}
                  >
                    {autoRefresh ? 'Enabled' : 'Disabled'}
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Real-time Monitoring</h4>
                    <p className="text-sm text-gray-600">Enable WebSocket connection for live updates</p>
                  </div>
                  <Button
                    variant={isMonitoringActive ? "default" : "outline"}
                    size="sm"
                    onClick={toggleMonitoring}
                  >
                    {isMonitoringActive ? 'Active' : 'Inactive'}
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Browser Notifications</h4>
                    <p className="text-sm text-gray-600">Show desktop notifications for critical alerts</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (Notification.permission === 'default') {
                        Notification.requestPermission()
                      }
                    }}
                  >
                    {Notification.permission === 'granted' ? 'Enabled' : 'Enable'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}