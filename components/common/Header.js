'use client';

import React, { useState } from 'react';
import { Layout, Menu, Button, Dropdown, Space, Typography, Drawer } from 'antd';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

const Header = ({ currentPage, onNavigate, onLogin }) => {
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const navigationItems = [
    {
      key: 'home',
      label: '🏠 Home',
    },
    {
      key: 'services',
      label: '🏥 Services',
    },
    {
      key: 'news',
      label: '📰 News',
    },
    {
      key: 'about',
      label: '👥 About',
    },
    {
      key: 'contact',
      label: '📞 Contact',
    },
  ];

  const loginMenuItems = [
    {
      key: 'patient',
      label: '👤 Patient Portal',
      onClick: () => onLogin('patient')
    },
    {
      key: 'doctor',
      label: '👨‍⚕️ Doctor Portal',
      onClick: () => onLogin('doctor')
    },
    {
      key: 'admin',
      label: '🔐 Admin Portal',
      onClick: () => onLogin('admin')
    }
  ];

  const handleMenuClick = ({ key }) => {
    onNavigate(key);
    setMobileMenuVisible(false);
  };

  const handleLoginClick = (type) => {
    onLogin(type);
    setMobileMenuVisible(false);
  };

  return (
    <AntHeader className="bg-white shadow-sm px-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between h-full">
        {/* Logo */}
        <div 
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xl">🏥</span>
          </div>
          <div className="hidden md:block">
            <Text strong className="text-lg text-blue-900">Healthcare Plus</Text>
            <div className="text-xs text-gray-500">Complete Medical Care</div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          <Menu
            mode="horizontal"
            selectedKeys={[currentPage]}
            items={navigationItems}
            onClick={handleMenuClick}
            className="border-none bg-transparent"
            style={{ minWidth: 'auto' }}
          />
          
          <Dropdown
            menu={{ items: loginMenuItems }}
            trigger={['click']}
            placement="bottomRight"
          >
            <Button 
              type="primary" 
              className="bg-blue-600 hover:bg-blue-700"
            >
              🔐 Login
            </Button>
          </Dropdown>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <Button
            type="text"
            onClick={() => setMobileMenuVisible(true)}
            className="text-gray-600"
          >
            ☰
          </Button>
        </div>

        {/* Mobile Menu Drawer */}
        <Drawer
          title={
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white">🏥</span>
              </div>
              <span>Healthcare Plus</span>
            </div>
          }
          placement="right"
          closable={true}
          onClose={() => setMobileMenuVisible(false)}
          open={mobileMenuVisible}
          width={280}
        >
          <div className="space-y-4">
            {/* Navigation Links */}
            <div>
              <Text strong className="text-gray-800 block mb-3">Navigation</Text>
              <Menu
                mode="vertical"
                selectedKeys={[currentPage]}
                items={navigationItems}
                onClick={handleMenuClick}
                className="border-none"
              />
            </div>

            {/* Login Buttons */}
            <div className="pt-4 border-t">
              <Text strong className="text-gray-800 block mb-3">Access Portals</Text>
              <Space direction="vertical" className="w-full">
                <Button 
                  type="default" 
                  block
                  onClick={() => handleLoginClick('patient')}
                >
                  👤 Patient Portal
                </Button>
                <Button 
                  type="default" 
                  block
                  onClick={() => handleLoginClick('doctor')}
                >
                  👨‍⚕️ Doctor Portal
                </Button>
                <Button 
                  type="primary" 
                  block
                  onClick={() => handleLoginClick('admin')}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  🔐 Admin Portal
                </Button>
              </Space>
            </div>

            {/* Contact Info */}
            <div className="pt-4 border-t">
              <Text strong className="text-gray-800 block mb-2">Quick Contact</Text>
              <div className="space-y-1 text-sm text-gray-600">
                <div>📞 0203 123 4567</div>
                <div>✉️ info@healthcareplus.co.uk</div>
                <div>📍 123 Healthcare Street, London</div>
              </div>
            </div>
          </div>
        </Drawer>
      </div>
    </AntHeader>
  );
};

export default Header;