'use client';

import React, { useState } from 'react';
import { Layout, Menu, Typography, Card, Row, Col, Button, Avatar, Space, List } from 'antd';
import { 
  DashboardOutlined,
  CalendarOutlined,
  FileTextOutlined,
  MedicineBoxOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const PatientPanel = ({ onLogout }) => {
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
      key: 'records',
      icon: <FileTextOutlined />,
      label: 'Medical Records',
    },
    {
      key: 'prescriptions',
      icon: <MedicineBoxOutlined />,
      label: 'Prescriptions',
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

  const upcomingAppointments = [
    {
      id: 1,
      title: 'General Consultation',
      doctor: 'Dr. Sarah Johnson',
      date: '2024-01-20',
      time: '10:00 AM',
      type: 'In-person'
    },
    {
      id: 2,
      title: 'Blood Test Results',
      doctor: 'Dr. Michael Chen',
      date: '2024-01-25',
      time: '2:30 PM',
      type: 'Telehealth'
    }
  ];

  const renderContent = () => {
    switch (selectedMenuItem) {
      case 'dashboard':
        return (
          <div>
            <Title level={2}>Welcome, {user?.firstName}</Title>
            <Row gutter={[24, 24]}>
              <Col xs={24} md={8}>
                <Card>
                  <div className="text-center">
                    <Title level={3} className="text-blue-600">2</Title>
                    <Text>Upcoming Appointments</Text>
                  </div>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card>
                  <div className="text-center">
                    <Title level={3} className="text-green-600">3</Title>
                    <Text>Active Prescriptions</Text>
                  </div>
                </Card>
              </Col>
              <Col xs={24} md={8}>
                <Card>
                  <div className="text-center">
                    <Title level={3} className="text-orange-600">1</Title>
                    <Text>Pending Results</Text>
                  </div>
                </Card>
              </Col>
            </Row>
            
            <Row gutter={[24, 24]} className="mt-6">
              <Col xs={24} lg={12}>
                <Card title="Upcoming Appointments">
                  <List
                    dataSource={upcomingAppointments}
                    renderItem={(appointment) => (
                      <List.Item>
                        <div className="w-full">
                          <div className="flex justify-between items-start">
                            <div>
                              <Text strong>{appointment.title}</Text>
                              <br />
                              <Text type="secondary">{appointment.doctor}</Text>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center text-sm text-gray-600">
                                <ClockCircleOutlined className="mr-1" />
                                {appointment.date} at {appointment.time}
                              </div>
                              <Text className="text-xs text-blue-600">
                                {appointment.type}
                              </Text>
                            </div>
                          </div>
                        </div>
                      </List.Item>
                    )}
                  />
                  <div className="text-center mt-4">
                    <Button type="primary">Book New Appointment</Button>
                  </div>
                </Card>
              </Col>
              
              <Col xs={24} lg={12}>
                <Card title="Quick Actions">
                  <Space direction="vertical" className="w-full">
                    <Button type="default" block icon={<CalendarOutlined />}>
                      Book Appointment
                    </Button>
                    <Button type="default" block icon={<FileTextOutlined />}>
                      View Test Results
                    </Button>
                    <Button type="default" block icon={<MedicineBoxOutlined />}>
                      Request Prescription
                    </Button>
                    <Button type="default" block icon={<UserOutlined />}>
                      Update Profile
                    </Button>
                  </Space>
                </Card>
              </Col>
            </Row>
          </div>
        );
      case 'appointments':
        return (
          <div>
            <Title level={2}>My Appointments</Title>
            <Card>
              <Text>Appointment history and booking system coming soon...</Text>
            </Card>
          </div>
        );
      case 'records':
        return (
          <div>
            <Title level={2}>Medical Records</Title>
            <Card>
              <Text>Medical records viewer coming soon...</Text>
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
        className="bg-purple-800"
      >
        <div className="p-4 text-center">
          <Title 
            level={collapsed ? 5 : 4} 
            className="!text-white !mb-0"
          >
            {collapsed ? 'HP' : 'Healthcare Plus'}
          </Title>
          {!collapsed && (
            <Text className="text-gray-300 text-xs">Patient Portal</Text>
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
            Patient Portal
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

export default PatientPanel;