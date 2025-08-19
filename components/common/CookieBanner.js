"use client";

import { CookieOutlined } from "@ant-design/icons";
import { Alert, Button, Space } from "antd";
import { useEffect, useState } from "react";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem("healthcare_cookie_consent");
    if (!cookieConsent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("healthcare_cookie_consent", "accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("healthcare_cookie_consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <Alert
        type="info"
        className="shadow-lg"
        message={
          <div className="flex items-center space-x-3">
            <strong>We use cookies</strong>
          </div>
        }
        description={
          <div className="flex justify-between flex-wrap gap-4 mt-2">
            <p className="text-sm text-gray-600 mb-0">
              We use cookies to enhance your experience and analyze site usage.
            </p>
            <Space>
              <Button size="small" onClick={handleDecline}>
                Decline
              </Button>
              <Button type="primary" size="small" onClick={handleAccept}>
                Accept
              </Button>
            </Space>
          </div>
        }
      />
    </div>
  );
};

export default CookieBanner;
