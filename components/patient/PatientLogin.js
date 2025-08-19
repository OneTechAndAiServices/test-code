'use client';

import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Tabs } from 'antd';
import { 
  UserOutlined, 
  LockOutlined, 
  LoginOutlined,
  UserAddOutlined,
  HeartOutlined
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text } = Typography;

const PatientLogin = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const { login, register } = useAuth();
  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();

  const onLoginFinish = async (values) => {
    try {
      setLoading(true);
      
      const result = await login(values.email, values.password);
      
      if (result.success && result.user.role === 'patient') {
        message.success('Login successful! Welcome to Patient Portal');
        if (onLogin) onLogin();
      } else if (result.user && result.user.role !== 'patient') {
        message.error('Please use the appropriate login portal for your role.');
      }
    } catch (error) {
      message.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const onRegisterFinish = async (values) => {
    try {
      setLoading(true);
      
      const result = await register({
        ...values,
        role: 'patient'
      });
      
      if (result.success) {
        message.success('Registration successful! Please verify your email.');
        setActiveTab('login');
      }
    } catch (error) {
      message.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const tabItems = [
    {
      key: 'login',
      label: 'Sign In',
      children: (
        <Form
          form={loginForm}
          name="patient-login"
          onFinish={onLoginFinish}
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
              placeholder="your.email@example.com"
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
              className="bg-purple-600 hover:bg-purple-700"
            >
              {loading ? 'Signing In...' : 'Sign In to Patient Portal'}
            </Button>
          </Form.Item>
        </Form>
      )
    },
    {
      key: 'register',
      label: 'Register',
      children: (
        <Form
          form={registerForm}
          name="patient-register"
          onFinish={onRegisterFinish}
          layout="vertical"
          size="large"
          requiredMark={false}
        >
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[
              { required: true, message: 'Please enter your first name' }
            ]}
          >
            <Input placeholder="First Name" />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[
              { required: true, message: 'Please enter your last name' }
            ]}
          >
            <Input placeholder="Last Name" />
          </Form.Item>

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
              placeholder="your.email@example.com"
              autoComplete="email"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: 'Please enter a password' },
              { min: 8, message: 'Password must be at least 8 characters' }
            ]}
          >
            <Input.Password 
              prefix={<LockOutlined />} 
              placeholder="Create a password"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password 
              prefix={<LockOutlined />} 
              placeholder="Confirm your password"
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<UserAddOutlined />}
              block
              className="bg-purple-600 hover:bg-purple-700"
            >
              {loading ? 'Creating Account...' : 'Create Patient Account'}
            </Button>
          </Form.Item>
        </Form>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full mb-4">
            <HeartOutlined className="text-2xl text-white" />
          </div>
          <Title level={2} className="!mb-2">Patient Portal</Title>
          <Text type="secondary">Healthcare Plus - Patient Access</Text>
        </div>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          centered
        />

        <div className="text-center space-y-2 mt-4">
          <div>
            <Button type="link" size="small">
              Need Help?
            </Button>
          </div>
          <Text type="secondary" className="text-xs">
            Your health information is protected and secure.
          </Text>
        </div>

        {/* Demo Credentials for Login Tab */}
        {activeTab === 'login' && (
          <div className="mt-6 p-3 bg-purple-50 border border-purple-200 rounded">
            <Text strong className="text-purple-800 text-xs">Demo Credentials:</Text>
            <div className="text-xs text-purple-700 mt-1">
              <div>Email: patient@example.com</div>
              <div>Password: patient123</div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default PatientLogin;