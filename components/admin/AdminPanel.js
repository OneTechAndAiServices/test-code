'use client';

import React, { useState, useEffect } from 'react';
import { 
  Layout, 
  Menu, 
  Avatar, 
  Dropdown, 
  Badge, 
  Typography, 
  Space,
  Button,
  Card,
  Row,
  Col,
  Statistic,
  Table,
  message
} from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  CalendarOutlined,
  MedicineBoxOutlined,
  FileTextOutlined,
  SoundOutlined,
  SettingOutlined,
  LogoutOutlined,
  BellOutlined,
  PlusOutlined
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import DashboardOverview from './DashboardOverview';
import UserManagement from './UserManagement';
import DoctorManagement from './DoctorManagement';
import AppointmentManagement from './AppointmentManagement';
import ServicesManagement from './ServicesManagement';
import NewsManagement from './NewsManagement';
import TickerManagement from './TickerManagement';
import SystemSettings from './SystemSettings';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

const AdminPanel = ({ onLogout }) => {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
    loadNotifications();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // Load dashboard statistics and data
      await Promise.all([
        loadUserStats(),
        loadAppointmentStats(),
        loadSystemStats()
      ]);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      message.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const loadUserStats = async () => {
    // Implementation for loading user statistics
  };

  const loadAppointmentStats = async () => {
    // Implementation for loading appointment statistics
  };

  const loadSystemStats = async () => {
    // Implementation for loading system statistics
  };

  const loadNotifications = async () => {
    try {
      const response = await fetch('/api/admin/notifications', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: 'users',
      icon: <UserOutlined />,
      label: 'Users',
    },
    {
      key: 'doctors',
      icon: <TeamOutlined />,
      label: 'Doctors',
    },
    {
      key: 'appointments',
      icon: <CalendarOutlined />,
      label: 'Appointments',
    },
    {
      key: 'services',
      icon: <MedicineBoxOutlined />,
      label: 'Services',
    },
    {
      key: 'news',
      icon: <FileTextOutlined />,
      label: 'News & Content',
    },
    {
      key: 'ticker',
      icon: <SoundOutlined />,
      label: 'News Ticker',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'System Settings',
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

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const renderContent = () => {
    switch (selectedMenuItem) {
      case 'dashboard':
        return <DashboardOverview loading={loading} />;
      case 'users':
        return <UserManagement />;
      case 'doctors':
        return <DoctorManagement />;
      case 'appointments':
        return <AppointmentManagement />;
      case 'services':
        return <ServicesManagement />;
      case 'news':
        return <NewsManagement />;
      case 'ticker':
        return <TickerManagement />;
      case 'settings':
        return <SystemSettings />;
      default:
        return <DashboardOverview loading={loading} />;
    }
  };

  return (
    <Layout className="min-h-screen">
      {/* Sidebar */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        theme="dark"
        width={250}
      >
        <div className="p-4 text-center">
          <Title 
            level={collapsed ? 5 : 4} 
            className="!text-white !mb-0"
          >
            {collapsed ? 'HP' : 'Healthcare Plus'}
          </Title>
          {!collapsed && (
            <Text className="text-gray-300 text-xs">Admin Panel</Text>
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

      {/* Main Layout */}
      <Layout>
        {/* Header */}
        <Header className="bg-white shadow-sm px-4 flex items-center justify-between">
          <div className="flex items-center">
            <Title level={4} className="!mb-0 !mr-4">
              {menuItems.find(item => item.key === selectedMenuItem)?.label || 'Dashboard'}
            </Title>
          </div>

          <Space size="middle">
            {/* Notifications */}
            <Dropdown
              menu={{
                items: notifications.map((notification, index) => ({
                  key: index,
                  label: notification.message,
                }))
              }}
              placement="bottomRight"
              trigger={['click']}
            >
              <Button 
                type="text" 
                icon={
                  <Badge count={notifications.length} size="small">
                    <BellOutlined />
                  </Badge>
                }
              />
            </Dropdown>

            {/* User Menu */}
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              trigger={['click']}
            >
              <Space className="cursor-pointer hover:bg-gray-50 px-2 py-1 rounded">
                <Avatar 
                  size="small" 
                  icon={<UserOutlined />}
                  src={user?.avatar}
                />
                <div className="hidden md:block">
                  <Text strong>{user?.fullName}</Text>
                  <br />
                  <Text type="secondary" className="text-xs">
                    {user?.role?.toUpperCase()}
                  </Text>
                </div>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* Content */}
        <Content className="p-6 bg-gray-50">
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminPanel;