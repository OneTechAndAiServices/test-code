import React from 'react';
import { Lock, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { GDPR_RIGHTS } from './constants';

interface GDPRTabProps {
  complianceData: any;
  selectedRegion: string;
}

export function GDPRTab({ complianceData, selectedRegion }: GDPRTabProps) {
  if (!complianceData?.frameworks?.gdpr) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>GDPR Not Applicable</AlertTitle>
        <AlertDescription>
          GDPR compliance is not required for {selectedRegion} operations. 
          Switch to UK, EU, or Ireland to view GDPR compliance status.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-green-600" />
            GDPR Compliance Status
          </CardTitle>
          <CardDescription>
            General Data Protection Regulation compliance for EU/UK operations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Active Consents</h4>
              <p className="text-2xl font-bold text-green-600">
                {complianceData.frameworks.gdpr.activeConsents}
              </p>
              <p className="text-sm text-gray-600">Valid patient consents</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">DSR Processed</h4>
              <p className="text-2xl font-bold text-blue-600">
                {complianceData.frameworks.gdpr.dsrProcessed}
              </p>
              <p className="text-sm text-gray-600">Data Subject Requests</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Response Time</h4>
              <p className="text-2xl font-bold text-purple-600">
                {complianceData.frameworks.gdpr.averageResponseTime}
              </p>
              <p className="text-sm text-gray-600">Average response time</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Data Subject Rights</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {GDPR_RIGHTS.map((right) => (
                <div key={right} className="flex items-center gap-2 p-2 bg-green-50 rounded-md">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">{right}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Compliance Measures</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h5 className="font-medium text-sm">Data Protection</h5>
                <ul className="text-sm space-y-1">
                  <li>• Lawful basis documentation</li>
                  <li>• Consent management system</li>
                  <li>• Data minimization practices</li>
                  <li>• Retention period enforcement</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="font-medium text-sm">Rights Management</h5>
                <ul className="text-sm space-y-1">
                  <li>• Automated DSR processing</li>
                  <li>• Data portability mechanisms</li>
                  <li>• Rectification procedures</li>
                  <li>• Erasure capabilities</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}