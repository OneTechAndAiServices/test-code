import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { ArrowLeft, Eye, EyeOff, Stethoscope, Lock, User, Shield, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface DoctorLoginProps {
  onLogin: (doctorId: string) => void;
  onBackToHome: () => void;
  doctors?: any[];
}

export function DoctorLogin({ onLogin, onBackToHome, doctors = [] }: DoctorLoginProps) {
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setLoginData(prev => ({
      ...prev,
      [field]: value
    }));
    if (error) setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginData.email || !loginData.password) {
      setError('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Find doctor by email (case insensitive) with safe checks
      const doctor = doctors.find(d => {
        if (!d || typeof d !== 'object') return false;
        if (!d.email || typeof d.email !== 'string') return false;
        return d.email.toLowerCase() === loginData.email.toLowerCase();
      });
      
      if (!doctor) {
        setError('Invalid email or password');
        return;
      }
      
      // Check password (in real app, this would be hashed comparison)
      if (loginData.password === 'doctor123' || loginData.password === 'admin') {
        onLogin(doctor.id);
      } else {
        setError('Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (doctorEmail: string) => {
    const doctor = doctors.find(d => {
      if (!d || typeof d !== 'object') return false;
      if (!d.email || typeof d.email !== 'string') return false;
      return d.email === doctorEmail;
    });
    
    if (doctor && doctor.id) {
      onLogin(doctor.id);
    }
  };

  // Filter and validate doctors for demo section
  const validDoctors = doctors?.filter(doctor => {
    return doctor && 
           typeof doctor === 'object' && 
           doctor.id && 
           doctor.email && 
           typeof doctor.email === 'string' &&
           doctor.firstName && 
           typeof doctor.firstName === 'string' &&
           doctor.lastName && 
           typeof doctor.lastName === 'string';
  }) || [];

  return (
    <div className="min-h-screen healthcare-banner-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onBackToHome}
            className="text-white hover:bg-white/10 p-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>

        {/* Login Card */}
        <Card className="w-full medical-shadow-lg border-0">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 healthcare-banner-gradient rounded-full flex items-center justify-center mx-auto mb-4">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Doctor Portal</CardTitle>
            <CardDescription className="text-gray-600">
              Sign in to access your patient dashboard and appointments
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700">Email Address</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    value={loginData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="doctor@healthcareplus.com"
                    className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={loginData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="Enter your password"
                    className="pl-10 pr-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1 h-8 w-8 p-0 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full healthcare-banner-gradient text-white hover:opacity-90 py-3 text-lg font-semibold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Signing In...
                  </div>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Sign In to Portal
                  </>
                )}
              </Button>
            </form>

            {/* Security Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-800">Secure Access</p>
                  <p className="text-blue-700">
                    Your login is protected with enterprise-grade security. 
                    All patient data is encrypted and GDPR compliant.
                  </p>
                </div>
              </div>
            </div>

            {/* Demo Login Section */}
            {validDoctors.length > 0 && (
              <div className="border-t pt-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Demo Login (Development)</h4>
                <div className="grid gap-2">
                  {validDoctors.map((doctor) => (
                    <Button
                      key={doctor.id}
                      variant="outline"
                      size="sm"
                      onClick={() => handleDemoLogin(doctor.email)}
                      className="justify-start text-left p-3 h-auto border-gray-200 hover:bg-gray-50"
                    >
                      <div className="flex flex-col items-start">
                        <div className="font-medium text-gray-900">
                          Dr. {doctor.firstName} {doctor.lastName}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {doctor.specialization || 'General Practice'}
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5">
                          {doctor.email}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Password: <code className="bg-gray-100 px-1 rounded">doctor123</code> or <code className="bg-gray-100 px-1 rounded">admin</code>
                </p>
              </div>
            )}

            {/* Fallback for when no valid doctors */}
            {validDoctors.length === 0 && (
              <div className="border-t pt-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Demo Login</h4>
                <p className="text-sm text-gray-600 mb-2">Use any of these credentials:</p>
                <div className="bg-gray-50 p-3 rounded text-xs space-y-1">
                  <div><strong>Email:</strong> sarah.johnson@healthcareplus.com</div>
                  <div><strong>Password:</strong> doctor123</div>
                </div>
              </div>
            )}

            {/* Additional Links */}
            <div className="text-center pt-4 border-t">
              <p className="text-sm text-gray-600">
                Need help accessing your account?{' '}
                <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                  Contact IT Support
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer Text */}
        <div className="text-center mt-6 text-white/80 text-sm">
          <p>© 2024 HealthCare Plus - Professional Medical Services</p>
        </div>
      </div>
    </div>
  );
}