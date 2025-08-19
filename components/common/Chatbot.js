'use client';

import React, { useState } from 'react';
import { FloatButton, Modal, Card, Input, Button, Typography, Space, Avatar } from 'antd';
import { 
  CustomerServiceOutlined,
  SendOutlined,
  RobotOutlined,
  UserOutlined
} from '@ant-design/icons';

const { Text } = Typography;

const Chatbot = () => {
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your Healthcare Plus assistant. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickReplies = [
    'Book an appointment',
    'Opening hours',
    'Services offered',
    'Contact information',
    'Emergency contacts'
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue);
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputValue('');
  };

  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('appointment') || input.includes('book')) {
      return 'To book an appointment, please call us at 0203 123 4567 or use our online booking system. Our staff will be happy to help you find a suitable time slot.';
    } else if (input.includes('hours') || input.includes('open')) {
      return 'Our opening hours are:\n• Monday-Friday: 8:00 AM - 6:00 PM\n• Saturday: 9:00 AM - 1:00 PM\n• Sunday: Closed\n\nFor emergencies, please call 111 or 999.';
    } else if (input.includes('service') || input.includes('what')) {
      return 'We offer a wide range of services including:\n• General consultations\n• Health screenings\n• Vaccinations\n• Minor procedures\n• Telehealth consultations\n• And much more!';
    } else if (input.includes('contact') || input.includes('phone') || input.includes('address')) {
      return 'You can reach us at:\n📞 Phone: 0203 123 4567\n✉️ Email: info@healthcareplus.co.uk\n📍 Address: 123 Healthcare Street, London SW1A 1AA';
    } else if (input.includes('emergency')) {
      return 'For medical emergencies:\n🚨 Life-threatening: Call 999\n🏥 Urgent care: Call 111\n📞 Non-urgent: Call us at 0203 123 4567';
    } else {
      return 'Thank you for your question. For specific medical inquiries, please contact our reception team at 0203 123 4567 or book an appointment to speak with one of our healthcare professionals.';
    }
  };

  const handleQuickReply = (reply) => {
    setInputValue(reply);
    handleSendMessage();
  };

  return (
    <>
      <FloatButton
        icon={<CustomerServiceOutlined />}
        type="primary"
        style={{
          right: 24,
          bottom: 24,
        }}
        onClick={() => setVisible(true)}
        tooltip="Chat with us"
      />

      <Modal
        title="Healthcare Plus Assistant"
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
        width={400}
        styles={{
          body: { padding: 0, height: '500px' }
        }}
      >
        <div className="flex flex-col h-full">
          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            <Space direction="vertical" className="w-full" size="middle">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%]`}>
                    {message.type === 'bot' && (
                      <Avatar 
                        size="small" 
                        icon={<RobotOutlined />} 
                        className="bg-blue-500 flex-shrink-0"
                      />
                    )}
                    <div
                      className={`px-3 py-2 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-blue-500 text-white'
                          : 'bg-white border'
                      }`}
                    >
                      <Text 
                        className={message.type === 'user' ? 'text-white' : 'text-gray-800'}
                        style={{ whiteSpace: 'pre-line' }}
                      >
                        {message.content}
                      </Text>
                    </div>
                    {message.type === 'user' && (
                      <Avatar 
                        size="small" 
                        icon={<UserOutlined />} 
                        className="bg-gray-500 flex-shrink-0"
                      />
                    )}
                  </div>
                </div>
              ))}
            </Space>
          </div>

          {/* Quick Replies */}
          <div className="p-3 border-t bg-white">
            <div className="mb-3">
              <Text className="text-xs text-gray-500 mb-2 block">Quick replies:</Text>
              <Space wrap size="small">
                {quickReplies.map((reply, index) => (
                  <Button
                    key={index}
                    size="small"
                    type="default"
                    onClick={() => handleQuickReply(reply)}
                  >
                    {reply}
                  </Button>
                ))}
              </Space>
            </div>
          </div>

          {/* Input */}
          <div className="p-3 border-t bg-white">
            <Space.Compact className="w-full">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onPressEnter={handleSendMessage}
                placeholder="Type your message..."
                size="large"
              />
              <Button 
                type="primary" 
                icon={<SendOutlined />}
                onClick={handleSendMessage}
                size="large"
              />
            </Space.Compact>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Chatbot;