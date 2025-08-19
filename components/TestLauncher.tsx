'use client';

import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { IntegrationTestSuite } from './IntegrationTestSuite';
import { 
  TestTube, 
  Monitor, 
  Zap, 
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

interface TestLauncherProps {
  doctors?: any[];
  appointments?: any[];
  services?: any[];
  isAdminLoggedIn?: boolean;
  isDoctorLoggedIn?: boolean;
  currentDoctorId?: string;
  className?: string;
}

export function TestLauncher({
  doctors = [],
  appointments = [],
  services = [],
  isAdminLoggedIn = false,
  isDoctorLoggedIn = false,
  currentDoctorId = '',
  className = ''
}: TestLauncherProps) {
  const [showTestSuite, setShowTestSuite] = useState(false);
  const [quickTestResults, setQuickTestResults] = useState<{
    api: boolean | null;
    admin: boolean | null;
    doctor: boolean | null;
  }>({
    api: null,
    admin: null,
    doctor: null
  });
  const [isRunningQuickTest, setIsRunningQuickTest] = useState(false);

  // Quick connectivity test
  const runQuickTest = async () => {
    setIsRunningQuickTest(true);
    setQuickTestResults({ api: null, admin: null, doctor: null });

    try {
      // Test API connectivity
      try {
        const response = await fetch('/api/ping');
        setQuickTestResults(prev => ({ ...prev, api: response.ok }));
      } catch {
        setQuickTestResults(prev => ({ ...prev, api: false }));
      }

      // Test Admin panel readiness
      const adminReady = isAdminLoggedIn && Array.isArray(doctors) && Array.isArray(appointments);
      setQuickTestResults(prev => ({ ...prev, admin: adminReady }));

      // Test Doctor panel readiness
      const doctorReady = isDoctorLoggedIn && currentDoctorId && doctors.length > 0;
      setQuickTestResults(prev => ({ ...prev, doctor: doctorReady }));

    } finally {
      setIsRunningQuickTest(false);
    }
  };

  const getStatusIcon = (status: boolean | null) => {
    if (status === null) return <div className="w-4 h-4 rounded-full bg-gray-300 animate-pulse" />;
    return status ? 
      <CheckCircle className="w-4 h-4 text-green-500" /> : 
      <AlertTriangle className="w-4 h-4 text-red-500" />;
  };

  const getStatusText = (status: boolean | null) => {
    if (status === null) return 'Testing...';
    return status ? 'Ready' : 'Issues';
  };

  const getStatusColor = (status: boolean | null) => {
    if (status === null) return 'bg-gray-100 text-gray-600';
    return status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
  };

  return (
    <>
      <div className={`space-y-4 ${className}`}>
        {/* Main Test Launcher Card */}
        <Card className="border-2 border-dashed border-blue-200 hover:border-blue-300 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TestTube className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Integration Test Suite</h3>
                  <p className="text-gray-600 text-sm">
                    Test admin and doctor panels, API connectivity, and data integrity
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={runQuickTest}
                  disabled={isRunningQuickTest}
                  size="sm"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Quick Test
                </Button>
                
                <Button 
                  onClick={() => setShowTestSuite(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Monitor className="w-4 h-4 mr-2" />
                  Full Test Suite
                </Button>
              </div>
            </div>

            {/* Quick Test Results */}
            {(quickTestResults.api !== null || quickTestResults.admin !== null || quickTestResults.doctor !== null) && (
              <div className="mt-4 pt-4 border-t">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Quick Test Results
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(quickTestResults.api)}
                    <span className="text-sm font-medium">API Connectivity:</span>
                    <Badge className={getStatusColor(quickTestResults.api)}>
                      {getStatusText(quickTestResults.api)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {getStatusIcon(quickTestResults.admin)}
                    <span className="text-sm font-medium">Admin Panel:</span>
                    <Badge className={getStatusColor(quickTestResults.admin)}>
                      {getStatusText(quickTestResults.admin)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {getStatusIcon(quickTestResults.doctor)}
                    <span className="text-sm font-medium">Doctor Panel:</span>
                    <Badge className={getStatusColor(quickTestResults.doctor)}>
                      {getStatusText(quickTestResults.doctor)}
                    </Badge>
                  </div>
                </div>
              </div>
            )}

            {/* System Status Summary */}
            <div className="mt-4 pt-4 border-t">
              <h4 className="font-medium mb-3">System Status Summary</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Doctors:</span>
                  <span className="ml-2 font-medium">{doctors.length} loaded</span>
                </div>
                <div>
                  <span className="text-gray-600">Appointments:</span>
                  <span className="ml-2 font-medium">{appointments.length} loaded</span>
                </div>
                <div>
                  <span className="text-gray-600">Services:</span>
                  <span className="ml-2 font-medium">{services.length} loaded</span>
                </div>
                <div>
                  <span className="text-gray-600">Auth Status:</span>
                  <span className="ml-2 font-medium">
                    {isAdminLoggedIn ? 'Admin' : isDoctorLoggedIn ? 'Doctor' : 'None'}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Environment Information */}
        <Card className="bg-gray-50">
          <CardContent className="p-4">
            <h4 className="font-medium mb-2 text-sm">Environment Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-600">
              <div>
                <span className="font-medium">Mode:</span> {process.env.NODE_ENV || 'development'}
              </div>
              <div>
                <span className="font-medium">Build:</span> {process.env.NEXT_PUBLIC_VERSION || 'latest'}
              </div>
              <div>
                <span className="font-medium">Timestamp:</span> {new Date().toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Full Test Suite Modal */}
      {showTestSuite && (
        <IntegrationTestSuite
          onClose={() => setShowTestSuite(false)}
          doctors={doctors}
          appointments={appointments}
          services={services}
          isAdminLoggedIn={isAdminLoggedIn}
          isDoctorLoggedIn={isDoctorLoggedIn}
        />
      )}
    </>
  );
}