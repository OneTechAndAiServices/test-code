'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message } from 'antd';
import { 
  UserOutlined, 
  LockOutlined, 
  LoginOutlined,
  MedicineBoxOutlined
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text } = Typography;

const DoctorLogin = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      setLoading(true);
      
      const result = await login(values.email, values.password);
      
      if (result.success && result.user.role === 'doctor') {
        message.success('Login successful! Welcome to Doctor Portal');
        if (onLogin) onLogin();
      } else if (result.user && result.user.role !== 'doctor') {
        message.error('Access denied. Doctor privileges required.');
      }
    } catch (error) {
      message.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
            <MedicineBoxOutlined className="text-2xl text-white" />
          </div>
          <Title level={2} className="!mb-2">Doctor Portal</Title>
          <Text type="secondary">Healthcare Plus - Medical Professional Access</Text>
        </div>

        <Form
          form={form}
          name="doctor-login"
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
              placeholder="doctor@healthcareplus.co.uk"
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
              className="bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Signing In...' : 'Sign In to Doctor Portal'}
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
            Medical professional access is monitored and secured.
          </Text>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded">
          <Text strong className="text-green-800 text-xs">Demo Credentials:</Text>
          <div className="text-xs text-green-700 mt-1">
            <div>Email: doctor@healthcareplus.co.uk</div>
            <div>Password: doctor123</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DoctorLogin;