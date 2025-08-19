'use client'

import React, { useState, useEffect } from 'react'
import { Shield, AlertTriangle, Activity, MonitorSpeaker } from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Progress } from '../ui/progress'
import { Alert, AlertDescription, AlertTitle } from '../ui/alert'
import { projectId, publicAnonKey } from '../../utils/supabase/info'
import { DashboardTab } from './DashboardTab'
import { FHIRTab } from './FHIRTab'
import { GDPRTab } from './GDPRTab'
import { HIPAATab } from './HIPAATab'
import { SOC2Tab } from './SOC2Tab'
import { RealTimeComplianceDashboard } from './RealTimeComplianceDashboard'
import { fetchComplianceData, formatDate } from './utils'
import { COMPLIANCE_REGIONS, COMPLIANCE_TABS, MOCK_COMPLIANCE_DATA } from './constants'
import { realTimeMonitor } from '../../lib/compliance/realtime-monitor.js'
import { reportGenerator } from '../../lib/compliance/report-generator.js'
import { automatedTestSuite } from '../../lib/compliance/automated-testing.js'

export function ComplianceManagement() {
  const [complianceData, setComplianceData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedRegion, setSelectedRegion] = useState('UK')
  const [activeTab, setActiveTab] = useState('realtime')
  const [isRealTimeActive, setIsRealTimeActive] = useState(false)

  useEffect(() => {
    handleFetchComplianceData()
    initializeComplianceServices()
  }, [selectedRegion])

  const initializeComplianceServices = async () => {
    try {
      // Initialize automated testing
      await automatedTestSuite.initialize()
      
      // Connect to real-time monitoring
      await realTimeMonitor.connect()
      setIsRealTimeActive(true)
      
      console.log('Compliance services initialized successfully')
    } catch (error) {
      console.error('Failed to initialize compliance services:', error)
    }
  }

  const handleFetchComplianceData = async () => {
    try {
      setLoading(true)
      
      const token = localStorage.getItem('supabase_token') || publicAnonKey
      const data = await fetchComplianceData(selectedRegion, projectId, token)
      
      setComplianceData(data)
      setError(null)
    } catch (err) {
      console.error('Compliance data error:', err)
      setError(err.message)
      
      // Fallback to mock data for demo
      const mockData = {
        ...MOCK_COMPLIANCE_DATA,
        region: selectedRegion
      }
      
      // Adjust frameworks based on region
      if (selectedRegion === 'US') {
        delete mockData.frameworks.gdpr
        mockData.frameworks.hipaa = {
          status: 'compliant',
          breachIncidents: 0,
          safeguardsImplemented: ['administrative', 'physical', 'technical'],
          lastRiskAssessment: new Date().toISOString()
        }
      } else if (!['UK', 'EU', 'IRELAND'].includes(selectedRegion)) {
        delete mockData.frameworks.gdpr
      }
      
      setComplianceData(mockData)
    } finally {
      setLoading(false)
    }
  }

  const generateQuickReport = async () => {
    try {
      const result = await reportGenerator.generateReport({
        type: 'executive_summary',
        format: 'pdf',
        region: selectedRegion,
        frameworks: Object.keys(complianceData?.frameworks || {})
      })
      
      if (result.success && result.downloadUrl) {
        window.open(result.downloadUrl, '_blank')
      }
    } catch (error) {
      console.error('Quick report generation failed:', error)
    }
  }

  const runComplianceTest = async () => {
    try {
      // Run tests for all applicable frameworks
      const frameworks = Object.keys(complianceData?.frameworks || {})
      
      for (const framework of frameworks) {
        await automatedTestSuite.runManualTest(framework)
      }
    } catch (error) {
      console.error('Compliance test failed:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-blue-600 animate-pulse" />
          <h2>Loading Compliance Dashboard</h2>
          <p className="text-gray-600">Initializing medical-grade compliance systems...</p>
        </div>
      </div>
    )
  }

  if (error && !complianceData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Compliance System Error</AlertTitle>
          <AlertDescription>
            {error}
            <Button 
              onClick={handleFetchComplianceData} 
              variant="outline" 
              size="sm" 
              className="mt-2"
            >
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  // Enhanced tabs including real-time monitoring
  const ENHANCED_COMPLIANCE_TABS = [
    { value: 'realtime', label: 'Real-time' },
    { value: 'dashboard', label: 'Dashboard' },
    { value: 'fhir', label: 'FHIR R4' },
    { value: 'gdpr', label: 'GDPR' },
    { value: 'hipaa', label: 'HIPAA' },
    { value: 'soc2', label: 'SOC2' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="flex items-center gap-3 text-3xl mb-2">
                <Shield className="h-8 w-8 text-blue-600" />
                Medical-Grade Compliance Management
                {isRealTimeActive && (
                  <Badge variant="outline" className="ml-2 bg-green-50 text-green-700 border-green-200">
                    <Activity className="h-3 w-3 mr-1" />
                    Live
                  </Badge>
                )}
              </h1>
              <p className="text-gray-600">
                Real-time FHIR, GDPR, HIPAA & SOC2 compliance monitoring with automated testing and reporting
              </p>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {COMPLIANCE_REGIONS.map((region) => (
                  <option key={region.value} value={region.value}>
                    {region.label}
                  </option>
                ))}
              </select>
              
              <Button onClick={generateQuickReport} variant="outline" size="sm">
                Quick Report
              </Button>
              
              <Button onClick={runComplianceTest} variant="outline" size="sm">
                Run Tests
              </Button>
              
              <Badge variant="outline" className="px-3 py-1">
                Last Updated: {complianceData ? formatDate(complianceData.generated) : 'N/A'}
              </Badge>
            </div>
          </div>

          {/* Enhanced Compliance Score with Real-time Indicators */}
          <Card className="mt-6 border-l-4 border-l-blue-600">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Overall Compliance Score</h3>
                  <p className="text-3xl font-bold text-blue-600">
                    {complianceData?.overallCompliance || 0}%
                  </p>
                </div>
                <div className="text-right">
                  <Progress 
                    value={complianceData?.overallCompliance || 0} 
                    className="w-32 h-3 mb-2"
                  />
                  <div className="flex items-center gap-2">
                    {isRealTimeActive && (
                      <div className="flex items-center gap-1 text-green-600 text-sm">
                        <MonitorSpeaker className="h-3 w-3" />
                        Real-time Active
                      </div>
                    )}
                    <Badge variant={
                      (complianceData?.overallCompliance || 0) >= 95 ? 'default' :
                      (complianceData?.overallCompliance || 0) >= 85 ? 'secondary' :
                      'destructive'
                    }>
                      {(complianceData?.overallCompliance || 0) >= 95 ? 'Excellent' :
                       (complianceData?.overallCompliance || 0) >= 85 ? 'Good' :
                       'Needs Attention'}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6 mb-6">
            {ENHANCED_COMPLIANCE_TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
                {tab.value === 'realtime' && isRealTimeActive && (
                  <div className="ml-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="realtime">
            <RealTimeComplianceDashboard />
          </TabsContent>

          <TabsContent value="dashboard">
            <DashboardTab complianceData={complianceData} />
          </TabsContent>

          <TabsContent value="fhir">
            <FHIRTab complianceData={complianceData} />
          </TabsContent>

          <TabsContent value="gdpr">
            <GDPRTab complianceData={complianceData} selectedRegion={selectedRegion} />
          </TabsContent>

          <TabsContent value="hipaa">
            <HIPAATab complianceData={complianceData} selectedRegion={selectedRegion} />
          </TabsContent>

          <TabsContent value="soc2">
            <SOC2Tab complianceData={complianceData} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}