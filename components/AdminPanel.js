'use client';

import React, { useState } from 'react';
import { Layout, Menu, Typography, Card, Row, Col, Button, Avatar, Space, Table, Tag, Statistic } from 'antd';
import { useAuth } from '../contexts/AuthContext';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const AdminPanel = ({ onLogout }) => {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('dashboard');

  const menuItems = [
    {
      key: 'dashboard',
      icon: <span>📊</span>,
      label: 'Dashboard',
    },
    {
      key: 'appointments',
      icon: <span>📅</span>,
      label: 'Appointments',
    },
    {
      key: 'doctors',
      icon: <span>👨‍⚕️</span>,
      label: 'Doctors',
    },
    {
      key: 'services',
      icon: <span>🏥</span>,
      label: 'Services',
    },
    {
      key: 'news',
      icon: <span>📰</span>,
      label: 'News & Content',
    },
    {
      key: 'settings',
      icon: <span>⚙️</span>,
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

  // Mock data for demonstration
  const mockAppointments = [
    {
      id: 1,
      patient: 'John Smith',
      doctor: 'Dr. Sarah Johnson',
      date: '2024-01-20',
      time: '10:00 AM',
      type: 'General Consultation',
      status: 'Confirmed',
      patientPhone: '07123 456789',
      patientEmail: 'john.smith@email.com',
      duration: 30
    },
    {
      id: 2,
      patient: 'Emma Wilson',
      doctor: 'Dr. Michael Chen',
      date: '2024-01-20',
      time: '2:30 PM',
      type: 'Blood Test',
      status: 'Pending',
      patientPhone: '07987 654321',
      patientEmail: 'emma.wilson@email.com',
      duration: 15
    },
    {
      id: 3,
      patient: 'David Brown',
      doctor: 'Dr. Sarah Johnson',
      date: '2024-01-21',
      time: '9:00 AM',
      type: 'Follow-up',
      status: 'Confirmed',
      patientPhone: '07555 123456',
      patientEmail: 'david.brown@email.com',
      duration: 20
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'green';
      case 'Pending':
        return 'orange';
      case 'Cancelled':
        return 'red';
      case 'Completed':
        return 'blue';
      default:
        return 'default';
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div>
        <Title level={2}>Dashboard Overview</Title>
        <Text type="secondary">Welcome back, {user?.firstName}. Here's what's happening today.</Text>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Patients"
              value={1542}
              prefix={<span>👥</span>}
              suffix={
                <div className="text-xs text-green-500 flex items-center mt-1">
                  <span className="mr-1">📈</span>
                  +12%
                </div>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Today's Appointments"
              value={24}
              prefix={<span>📅</span>}
              suffix={
                <div className="text-xs text-gray-500 mt-1">
                  <span className="mr-1">⏰</span>
                  8 completed
                </div>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="This Week"
              value={156}
              prefix={<span>📊</span>}
              suffix={
                <div className="text-xs text-green-500 flex items-center mt-1">
                  <span className="mr-1">📈</span>
                  +8%
                </div>
              }
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Active Doctors"
              value={8}
              prefix={<span>👨‍⚕️</span>}
              suffix={
                <div className="text-xs text-gray-500 mt-1">
                  All available
                </div>
              }
            />
          </Card>
        </Col>
      </Row>

      {/* Recent Activity */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card title="Recent Appointments" extra={<Button type="link">View All</Button>}>
            <div className="space-y-3">
              {mockAppointments.slice(0, 4).map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <div>
                    <Text strong>{appointment.patient}</Text>
                    <div className="text-sm text-gray-500">{appointment.doctor}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">{appointment.date} at {appointment.time}</div>
                    <Tag color={getStatusColor(appointment.status)}>{appointment.status}</Tag>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card title="Quick Actions">
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Button 
                  type="default" 
                  block 
                  onClick={() => setSelectedMenuItem('doctors')}
                >
                  👨‍⚕️ Manage Doctors
                </Button>
              </Col>
              <Col span={12}>
                <Button 
                  type="default" 
                  block 
                  onClick={() => setSelectedMenuItem('appointments')}
                >
                  📅 View Appointments
                </Button>
              </Col>
              <Col span={12}>
                <Button 
                  type="default" 
                  block 
                  onClick={() => setSelectedMenuItem('services')}
                >
                  🏥 Edit Services
                </Button>
              </Col>
              <Col span={12}>
                <Button 
                  type="default" 
                  block 
                  onClick={() => setSelectedMenuItem('news')}
                >
                  📰 Manage News
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const renderAppointments = () => {
    const appointmentColumns = [
      {
        title: 'Patient',
        dataIndex: 'patient',
        key: 'patient',
        render: (text) => <Text strong>{text}</Text>
      },
      {
        title: 'Contact',
        key: 'contact',
        render: (_, record) => (
          <div>
            <div className="text-xs">{record.patientPhone}</div>
            <div className="text-xs text-gray-500">{record.patientEmail}</div>
          </div>
        )
      },
      {
        title: 'Doctor',
        dataIndex: 'doctor',
        key: 'doctor'
      },
      {
        title: 'Date & Time',
        key: 'datetime',
        render: (_, record) => (
          <div>
            <div>{record.date}</div>
            <div className="text-sm text-gray-500">{record.time} ({record.duration}min)</div>
          </div>
        )
      },
      {
        title: 'Type',
        dataIndex: 'type',
        key: 'type'
      },
      {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: (status) => <Tag color={getStatusColor(status)}>{status}</Tag>
      },
      {
        title: 'Actions',
        key: 'actions',
        render: (_, record) => (
          <Space>
            <Button size="small">✏️</Button>
            <Button size="small">👁️</Button>
          </Space>
        )
      }
    ];

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <Title level={2}>Appointment Management</Title>
            <Text type="secondary">View and manage patient appointments</Text>
          </div>
          <Button type="primary">
            ➕ New Appointment
          </Button>
        </div>

        <Row gutter={[16, 16]}>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic title="Total" value={mockAppointments.length} />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic 
                title="Confirmed" 
                value={mockAppointments.filter(apt => apt.status === 'Confirmed').length}
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic 
                title="Pending" 
                value={mockAppointments.filter(apt => apt.status === 'Pending').length}
                valueStyle={{ color: '#cf1322' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={6}>
            <Card>
              <Statistic title="Today" value={2} />
            </Card>
          </Col>
        </Row>
        
        <Card title="Recent Appointments">
          <Table 
            columns={appointmentColumns}
            dataSource={mockAppointments}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        </Card>
      </div>
    );
  };

  const renderContent = () => {
    switch (selectedMenuItem) {
      case 'dashboard':
        return renderDashboard();
      case 'appointments':
        return renderAppointments();
      case 'doctors':
        return (
          <div>
            <Title level={2}>Doctor Management</Title>
            <Card>
              <Text>Doctor management system coming soon...</Text>
            </Card>
          </div>
        );
      case 'services':
        return (
          <div>
            <Title level={2}>Services Management</Title>
            <Card>
              <Text>Services management system coming soon...</Text>
            </Card>
          </div>
        );
      case 'news':
        return (
          <div>
            <Title level={2}>News & Content Management</Title>
            <Card>
              <Text>Content management system coming soon...</Text>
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
        className="bg-blue-800"
      >
        <div className="p-4 text-center">
          <Title 
            level={collapsed ? 5 : 4} 
            className="!text-white !mb-0"
          >
            {collapsed ? '🏥' : '🏥 Healthcare Plus'}
          </Title>
          {!collapsed && (
            <Text className="text-gray-300 text-xs">Admin Portal</Text>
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
            Admin Portal
          </Title>

          <Space>
            <Avatar 
              size="small" 
              style={{ backgroundColor: '#0066cc' }}
            >
              {user?.firstName?.charAt(0) || 'A'}
            </Avatar>
            <Text strong>{user?.fullName}</Text>
            <Button 
              type="text" 
              onClick={handleLogout}
            >
              🚪 Logout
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

export default AdminPanel;