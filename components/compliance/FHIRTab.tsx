import React from 'react';
import { Database } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { FHIR_RESOURCES } from './constants';

interface FHIRTabProps {
  complianceData: any;
}

export function FHIRTab({ complianceData }: FHIRTabProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-blue-600" />
            FHIR R4 Compliance Status
          </CardTitle>
          <CardDescription>
            Fast Healthcare Interoperability Resources implementation and monitoring
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Resources Managed</h4>
              <p className="text-2xl font-bold text-blue-600">
                {complianceData?.frameworks?.fhir?.resourcesManaged || 0}
              </p>
              <p className="text-sm text-gray-600">Patient, Practitioner, Appointment resources</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">FHIR Version</h4>
              <p className="text-2xl font-bold text-green-600">
                {complianceData?.frameworks?.fhir?.version || 'R4'}
              </p>
              <p className="text-sm text-gray-600">Latest stable release</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Interoperability</h4>
              <p className="text-2xl font-bold text-purple-600">100%</p>
              <p className="text-sm text-gray-600">HL7 FHIR compliant</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Supported Resource Types</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {FHIR_RESOURCES.map((resource) => (
                <Badge key={resource} variant="outline" className="justify-center">
                  {resource}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Implementation Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h5 className="font-medium text-sm">Core Features</h5>
                <ul className="text-sm space-y-1">
                  <li>• RESTful API implementation</li>
                  <li>• Resource validation and conformance</li>
                  <li>• Search parameter support</li>
                  <li>• Bundle operations</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="font-medium text-sm">Security & Compliance</h5>
                <ul className="text-sm space-y-1">
                  <li>• OAuth 2.0 authentication</li>
                  <li>• Audit logging (ATNA)</li>
                  <li>• Data encryption at rest</li>
                  <li>• Access control implementation</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}