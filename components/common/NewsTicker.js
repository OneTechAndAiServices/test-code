'use client';

import React, { useState, useEffect } from 'react';
import { Alert, Typography } from 'antd';
import { 
  SoundOutlined, 
  InfoCircleOutlined,
  ExclamationCircleOutlined,
  WarningOutlined
} from '@ant-design/icons';

const { Text } = Typography;

const NewsTicker = ({ items = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Default ticker items if none provided
  const defaultItems = [
    {
      id: 1,
      message: 'Welcome to Healthcare Plus - Book your appointments online 24/7',
      type: 'info',
      priority: 'normal',
      isActive: true
    },
    {
      id: 2,
      message: 'Flu vaccinations now available - Protect yourself and your family this winter',
      type: 'success',
      priority: 'high',
      isActive: true
    },
    {
      id: 3,
      message: 'New telehealth services launched - Consult with doctors from home',
      type: 'info',
      priority: 'normal',
      isActive: true
    }
  ];

  const displayItems = items.length > 0 ? items.filter(item => item.isActive) : defaultItems;

  useEffect(() => {
    if (displayItems.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % displayItems.length);
    }, 5000); // Change message every 5 seconds

    return () => clearInterval(interval);
  }, [displayItems.length]);

  if (!displayItems.length || !isVisible) {
    return null;
  }

  const currentItem = displayItems[currentIndex];

  const getAlertType = (type) => {
    switch (type) {
      case 'emergency':
        return 'error';
      case 'warning':
        return 'warning';
      case 'success':
        return 'success';
      default:
        return 'info';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'emergency':
        return <ExclamationCircleOutlined />;
      case 'warning':
        return <WarningOutlined />;
      case 'success':
        return <InfoCircleOutlined />;
      default:
        return <SoundOutlined />;
    }
  };

  const getAnimationClass = (priority) => {
    switch (priority) {
      case 'emergency':
        return 'ticker-emergency-pulse';
      case 'high':
        return 'ticker-fast';
      case 'urgent':
        return 'ticker-very-fast';
      default:
        return 'ticker-normal';
    }
  };

  return (
    <div className="ticker-pausable bg-blue-600 text-white overflow-hidden relative">
      <Alert
        message={
          <div className="flex items-center justify-center py-1">
            <div className={`ticker-scroll ${getAnimationClass(currentItem.priority)} whitespace-nowrap`}>
              <div className="flex items-center space-x-2">
                {getIcon(currentItem.type)}
                <Text className="text-white font-medium">
                  {currentItem.message}
                </Text>
              </div>
            </div>
          </div>
        }
        type={getAlertType(currentItem.type)}
        banner
        closable
        onClose={() => setIsVisible(false)}
        className="border-0 rounded-none"
        style={{
          backgroundColor: currentItem.type === 'emergency' ? '#dc2626' : '#0066cc',
          border: 'none'
        }}
      />
      
      {/* Progress indicator for multiple items */}
      {displayItems.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20">
          <div 
            className="h-full bg-white transition-all duration-[5000ms] ease-linear"
            style={{ 
              width: `${((currentIndex + 1) / displayItems.length) * 100}%` 
            }}
          />
        </div>
      )}
    </div>
  );
};

export default NewsTicker;