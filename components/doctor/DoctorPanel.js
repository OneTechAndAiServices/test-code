'use client';

import React, { useState } from 'react';
import { Layout, Menu, Typography, Card, Row, Col, Button, Avatar, Space } from 'antd';
import { 
  DashboardOutlined,
  CalendarOutlined,
  TeamOutlined,
  FileTextOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const DoctorPanel = ({ onLogout }) => {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('dashboard');

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: 'appointments',
      icon: <CalendarOutlined />,
      label: 'Appointments',
    },
    {
      key: 'patients',
      icon: <TeamOutlined />,
      label: 'Patients',
    },
    {
      key: 'records',
      icon: <FileTextOutlined />,
      label: 'Medical Records',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      if (onLogout) onLogout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const renderContent = () => {
    switch (selectedMenuItem) {
      case 'dashboard':
        return (
          <div>
            <Title level={2}>Welcome, Dr. {user?.lastName}</Title>
            <Row gutter={[24, 24]}>
              <Col xs={24} md={8}>
                <Card>
                  <div className="text-center">
                    <Title level={3} className="text-blue-600">12</Title>
                    <Text>Today's Appointments</Text>
                  </div>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card>
                  <div className="text-center">
                    <Title level={3} className="text-green-600">145</Title>
                    <Text>Active Patients</Text>
                  </div>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card>
                  <div className="text-center">
                    <Title level={3} className="text-orange-600">3</Title>
                    <Text>Pending Reviews</Text>
                  </div>
                </Card>
              </Col>
            </Row>
          </div>
        );
      case 'appointments':
        return (
          <div>
            <Title level={2}>Appointments</Title>
            <Card>
              <Text>Appointment management system coming soon...</Text>
            </Card>
          </div>
        );
      case 'patients':
        return (
          <div>
            <Title level={2}>Patients</Title>
            <Card>
              <Text>Patient management system coming soon...</Text>
            </Card>
          </div>
        );
      default:
        return (
          <div>
            <Title level={2}>Coming Soon</Title>
            <Card>
              <Text>This feature is under development.</Text>
            </Card>
          </div>
        );
    }
  };

  return (
    <Layout className="min-h-screen">
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        theme="dark"
        width={250}
        className="bg-green-800"
      >
        <div className="p-4 text-center">
          <Title 
            level={collapsed ? 5 : 4} 
            className="!text-white !mb-0"
          >
            {collapsed ? 'HP' : 'Healthcare Plus'}
          </Title>
          {!collapsed && (
            <Text className="text-gray-300 text-xs">Doctor Portal</Text>
          )}
        </div>
        
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedMenuItem]}
          items={menuItems}
          onClick={({ key }) => setSelectedMenuItem(key)}
        />
      </Sider>

      <Layout>
        <Header className="bg-white shadow-sm px-4 flex items-center justify-between">
          <Title level={4} className="!mb-0">
            Doctor Portal
          </Title>

          <Space>
            <Avatar 
              size="small" 
              icon={<UserOutlined />}
              src={user?.avatar}
            />
            <Text strong>{user?.fullName}</Text>
            <Button 
              type="text" 
              icon={<LogoutOutlined />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Space>
        </Header>

        <Content className="p-6 bg-gray-50">
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
};

export default DoctorPanel;