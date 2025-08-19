import React from 'react';
import { Shield, Users, Activity, AlertTriangle, CheckCircle, FileCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { getStatusIcon, getStatusColor } from './utils';
import { FRAMEWORK_COLORS, FRAMEWORK_ICONS } from './constants';

interface DashboardTabProps {
  complianceData: any;
}

export function DashboardTab({ complianceData }: DashboardTabProps) {
  const StatusIcon = getStatusIcon(complianceData?.frameworks?.fhir?.status);

  return (
    <div className="space-y-6">
      {/* Framework Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Activity className="h-4 w-4 text-blue-600" />
              FHIR R4
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <StatusIcon className="h-5 w-5 text-green-600" />
              <Badge className={getStatusColor(complianceData?.frameworks?.fhir?.status)}>
                {complianceData?.frameworks?.fhir?.status || 'Unknown'}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {complianceData?.frameworks?.fhir?.resourcesManaged || 0} Resources Managed
            </p>
          </CardContent>
        </Card>

        {complianceData?.frameworks?.gdpr && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-green-600" />
                GDPR
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <StatusIcon className="h-5 w-5 text-green-600" />
                <Badge className={getStatusColor(complianceData.frameworks.gdpr.status)}>
                  {complianceData.frameworks.gdpr.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {complianceData.frameworks.gdpr.activeConsents} Active Consents
              </p>
            </CardContent>
          </Card>
        )}

        {complianceData?.frameworks?.hipaa && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-purple-600" />
                HIPAA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <StatusIcon className="h-5 w-5 text-green-600" />
                <Badge className={getStatusColor(complianceData.frameworks.hipaa.status)}>
                  {complianceData.frameworks.hipaa.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {complianceData.frameworks.hipaa.breachIncidents} Incidents YTD
              </p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <FileCheck className="h-4 w-4 text-orange-600" />
              SOC2
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <StatusIcon className="h-5 w-5 text-green-600" />
              <Badge className={getStatusColor(complianceData?.frameworks?.soc2?.status)}>
                {complianceData?.frameworks?.soc2?.status || 'Unknown'}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {complianceData?.frameworks?.soc2?.controlsEffectiveness || 0}% Controls Effective
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <Users className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold">{complianceData?.metrics?.activePatients || 0}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">Active Patients</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <Activity className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold">{complianceData?.metrics?.totalAuditEvents || 0}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">Audit Events</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <span className="text-2xl font-bold">{complianceData?.metrics?.riskScore || 0}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">Risk Score (Low)</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <Shield className="h-8 w-8 text-purple-500" />
              <span className="text-2xl font-bold">{complianceData?.metrics?.incidentsThisMonth || 0}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">Incidents This Month</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {complianceData?.alerts?.length > 0 ? (
              <div className="space-y-3">
                {complianceData.alerts.map((alert: any, index: number) => (
                  <Alert key={index}>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>{alert.title}</AlertTitle>
                    <AlertDescription>{alert.description}</AlertDescription>
                  </Alert>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <CheckCircle className="h-12 w-12 mx-auto text-green-500 mb-2" />
                <p className="text-gray-600">No active compliance alerts</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-blue-600" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {complianceData?.recommendations?.map((rec: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-md">
                  <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{rec}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}