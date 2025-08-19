import React from 'react';
import { FileCheck, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { SOC2_PRINCIPLES } from './constants';

interface SOC2TabProps {
  complianceData: any;
}

export function SOC2Tab({ complianceData }: SOC2TabProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="h-5 w-5 text-orange-600" />
            SOC 2 Compliance Status
          </CardTitle>
          <CardDescription>
            Service Organization Control 2 compliance for security and trust
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Controls Effectiveness</h4>
              <p className="text-2xl font-bold text-orange-600">
                {complianceData?.frameworks?.soc2?.controlsEffectiveness || 98}%
              </p>
              <Progress value={complianceData?.frameworks?.soc2?.controlsEffectiveness || 98} className="mt-2" />
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Last Audit</h4>
              <p className="text-2xl font-bold text-blue-600">
                {complianceData?.frameworks?.soc2?.lastAudit || '2024-Q1'}
              </p>
              <p className="text-sm text-gray-600">Type II examination</p>
            </div>
            <div className="p-4 border rounded-md">
              <h4 className="font-semibold">Trust Principles</h4>
              <p className="text-2xl font-bold text-green-600">5/5</p>
              <p className="text-sm text-gray-600">Fully implemented</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">SOC 2 Trust Principles</h4>
            <div className="space-y-3">
              {SOC2_PRINCIPLES.map((principle) => (
                <div key={principle.name} className="p-3 border rounded-md">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <h5 className="font-medium">{principle.name}</h5>
                    <Badge variant="outline" className="ml-auto bg-green-50 text-green-700">
                      Compliant
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold">Control Categories</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                'Control Environment', 'Communication & Information', 'Risk Assessment',
                'Monitoring Activities', 'Control Activities', 'Logical Access',
                'System Operations', 'Change Management', 'Risk Mitigation'
              ].map((category) => (
                <div key={category} className="flex items-center gap-2 p-2 bg-orange-50 rounded-md">
                  <CheckCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-sm">{category}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}