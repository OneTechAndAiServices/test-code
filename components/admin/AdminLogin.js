'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Space } from 'antd';
import { 
  UserOutlined, 
  LockOutlined, 
  LoginOutlined,
  MedicineBoxOutlined
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text } = Typography;

const AdminLogin = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      setLoading(true);
      
      const result = await login(values.email, values.password);
      
      if (result.success && result.user.role === 'admin') {
        message.success('Login successful! Welcome to Admin Panel');
        if (onLogin) onLogin();
      } else if (result.user && result.user.role !== 'admin') {
        message.error('Access denied. Admin privileges required.');
      }
    } catch (error) {
      message.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <MedicineBoxOutlined className="text-2xl text-white" />
          </div>
          <Title level={2} className="!mb-2">Admin Portal</Title>
          <Text type="secondary">Healthcare Plus Management System</Text>
        </div>

        <Form
          form={form}
          name="admin-login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          requiredMark={false}
        >
          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: 'Please enter your email address' },
              { type: 'email', message: 'Please enter a valid email address' }
            ]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="admin@healthcareplus.co.uk"
              autoComplete="email"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: 'Please enter your password' },
              { min: 6, message: 'Password must be at least 6 characters' }
            ]}
          >
            <Input.Password 
              prefix={<LockOutlined />} 
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<LoginOutlined />}
              block
            >
              {loading ? 'Signing In...' : 'Sign In to Admin Panel'}
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center space-y-2">
          <div>
            <Button type="link" size="small">
              Forgot Password?
            </Button>
          </div>
          <Text type="secondary" className="text-xs">
            For security reasons, admin access is restricted and monitored.
          </Text>
        </div>

        {/* Demo Credentials - Remove in production */}
        <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <Text strong className="text-yellow-800 text-xs">Demo Credentials:</Text>
          <div className="text-xs text-yellow-700 mt-1">
            <div>Email: admin@healthcareplus.co.uk</div>
            <div>Password: admin123</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminLogin;