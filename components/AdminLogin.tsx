import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Eye, EyeOff, Shield, Lock, User, Settings, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface AdminLoginProps {
  onLogin: () => void;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [loginData, setLoginData] = useState({
    username: '',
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
    
    if (!loginData.username || !loginData.password) {
      setError('Please enter both username and password');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check credentials (in real app, this would call an API)
      if (loginData.username === 'admin' && loginData.password === 'admin123') {
        onLogin();
      } else {
        setError('Invalid username or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setLoginData({
      username: 'admin',
      password: 'admin123'
    });
  };

  return (
    <div className="min-h-screen healthcare-banner-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <Card className="w-full medical-shadow-lg border-0">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 healthcare-banner-gradient rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Admin Portal</CardTitle>
            <CardDescription className="text-gray-600">
              Access the administrative dashboard to manage your healthcare practice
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
                <Label htmlFor="username" className="text-gray-700">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="username"
                    type="text"
                    value={loginData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="Enter admin username"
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
                    placeholder="Enter admin password"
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
                    Authenticating...
                  </div>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Access Admin Panel
                  </>
                )}
              </Button>
            </form>

            {/* Security Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-amber-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-amber-800">Restricted Access</p>
                  <p className="text-amber-700">
                    This area contains sensitive practice data and patient information. 
                    Unauthorized access is strictly prohibited and monitored.
                  </p>
                </div>
              </div>
            </div>

            {/* Demo Login Section */}
            <div className="border-t pt-6">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Demo Login (Development)</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDemoLogin}
                className="w-full justify-start text-left p-3 h-auto border-gray-200 hover:bg-gray-50"
              >
                <div className="flex flex-col items-start w-full">
                  <div className="font-medium text-gray-900">Administrator Access</div>
                  <div className="text-xs text-gray-500 mt-0.5">Full system administration privileges</div>
                  <div className="text-xs text-gray-400 mt-1">
                    <strong>Username:</strong> admin | <strong>Password:</strong> admin123
                  </div>
                </div>
              </Button>
            </div>

            {/* Additional Information */}
            <div className="text-center pt-4 border-t">
              <p className="text-sm text-gray-600">
                System issues or access problems?{' '}
                <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                  Contact System Administrator
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer Text */}
        <div className="text-center mt-6 text-white/80 text-sm">
          <p>© 2024 HealthCare Plus - Administrative System</p>
          <p className="text-xs mt-1 opacity-75">Secure • Compliant • Professional</p>
        </div>
      </div>
    </div>
  );
}