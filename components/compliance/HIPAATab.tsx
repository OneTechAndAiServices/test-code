import React from 'react';
import { Shield, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Badge } from '../ui/badge';
import { HIPAA_SAFEGUARDS } from './constants';

interface HIPAATabProps {
  complianceData: any;
  selectedRegion: string;
}

export function HIPAATab({ complianceData, selectedRegion }: HIPAATabProps) {
  if (!complianceData?.frameworks?.hipaa) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>HIPAA Not Applicable</AlertTitle>
        <AlertDescription>
          HIPAA compliance is not required for {selectedRegion} operations. 
          Switch to US to view HIPAA compliance status.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-purple-600" />
            HIPAA Compliance Status
          </CardTitle>
          <CardDescription>
            Health Insurance Portability and Accountability Act compliance for US operations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Breach Incidents</h4>
              <p className="text-2xl font-bold text-green-600">
                {complianceData.frameworks.hipaa.breachIncidents}
              </p>
              <p className="text-sm text-gray-600">Year to date</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Risk Assessment</h4>
              <p className="text-2xl font-bold text-blue-600">Current</p>
              <p className="text-sm text-gray-600">Last conducted: Q1 2024</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Training Compliance</h4>
              <p className="text-2xl font-bold text-purple-600">100%</p>
              <p className="text-sm text-gray-600">Staff completion rate</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">HIPAA Safeguards</h4>
            <div className="space-y-4">
              {HIPAA_SAFEGUARDS.map((safeguard) => (
                <div key={safeguard.name}>
                  <h5 className="font-medium text-sm mb-2">{safeguard.name} Safeguards</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {safeguard.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 p-2 bg-purple-50 rounded-md">
                        <CheckCircle className="h-4 w-4 text-purple-600" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Implementation Status</h4>
            <div className="flex flex-wrap gap-2">
              {complianceData.frameworks.hipaa.safeguardsImplemented?.map((safeguard: string) => (
                <Badge key={safeguard} variant="outline" className="bg-green-50 text-green-700">
                  {safeguard.replace('_', ' ').toUpperCase()} ✓
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}