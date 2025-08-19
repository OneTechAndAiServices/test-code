'use client';

import React from 'react';
import { Layout, Row, Col, Typography, Space, Divider } from 'antd';

const { Footer: AntFooter } = Layout;
const { Title, Text, Link } = Typography;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <AntFooter className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <Row gutter={[32, 32]}>
          {/* Company Info */}
          <Col xs={24} md={8}>
            <div className="mb-6">
              <Title level={4} className="!text-white !mb-4">
                Healthcare Plus
              </Title>
              <Text className="text-gray-300">
                Your trusted partner in healthcare. Providing comprehensive medical 
                services with modern technology and compassionate care.
              </Text>
            </div>
            <Space>
              <span className="text-xl text-gray-400 hover:text-blue-500 cursor-pointer">📘</span>
              <span className="text-xl text-gray-400 hover:text-blue-400 cursor-pointer">🐦</span>
              <span className="text-xl text-gray-400 hover:text-blue-600 cursor-pointer">💼</span>
              <span className="text-xl text-gray-400 hover:text-pink-500 cursor-pointer">📸</span>
            </Space>
          </Col>

          {/* Quick Links */}
          <Col xs={24} md={8}>
            <Title level={5} className="!text-white !mb-4">
              Quick Links
            </Title>
            <div className="space-y-2">
              <div><Link className="text-gray-300 hover:text-white">🏠 Home</Link></div>
              <div><Link className="text-gray-300 hover:text-white">🏥 Services</Link></div>
              <div><Link className="text-gray-300 hover:text-white">👥 About Us</Link></div>
              <div><Link className="text-gray-300 hover:text-white">📰 News</Link></div>
              <div><Link className="text-gray-300 hover:text-white">📞 Contact</Link></div>
              <div><Link className="text-gray-300 hover:text-white">📅 Book Appointment</Link></div>
            </div>
          </Col>

          {/* Contact Info */}
          <Col xs={24} md={8}>
            <Title level={5} className="!text-white !mb-4">
              Contact Information
            </Title>
            <Space direction="vertical" size="middle" className="w-full">
              <div className="flex items-center">
                <span className="text-blue-400 mr-3">📞</span>
                <div>
                  <Text className="text-gray-300">0203 123 4567</Text>
                  <br />
                  <Text className="text-gray-400 text-sm">Mon-Fri: 8AM-6PM</Text>
                </div>
              </div>
              
              <div className="flex items-center">
                <span className="text-blue-400 mr-3">✉️</span>
                <Text className="text-gray-300">info@healthcareplus.co.uk</Text>
              </div>
              
              <div className="flex items-start">
                <span className="text-blue-400 mr-3 mt-1">📍</span>
                <div>
                  <Text className="text-gray-300">123 Healthcare Street</Text>
                  <br />
                  <Text className="text-gray-300">London, SW1A 1AA</Text>
                </div>
              </div>
            </Space>
          </Col>
        </Row>

        <Divider className="border-gray-700 my-8" />

        {/* Bottom Bar */}
        <Row justify="space-between" align="middle">
          <Col xs={24} md={12}>
            <Text className="text-gray-400">
              © {currentYear} Healthcare Plus. All rights reserved.
            </Text>
          </Col>
          <Col xs={24} md={12} className="text-right">
            <Space split={<Divider type="vertical" className="border-gray-600" />} size="middle">
              <Link className="text-gray-400 hover:text-white text-sm">Privacy Policy</Link>
              <Link className="text-gray-400 hover:text-white text-sm">Terms of Service</Link>
              <Link className="text-gray-400 hover:text-white text-sm">Cookie Policy</Link>
            </Space>
          </Col>
        </Row>
      </div>
    </AntFooter>
  );
};

export default Footer;