"use client";

import { Layout, Spin } from "antd";
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useData } from "../contexts/DataContext";

// Import all components
import Chatbot from "./common/Chatbot";
import CookieBanner from "./common/CookieBanner";
import Footer from "./common/Footer";
import Header from "./common/Header";
import NewsTicker from "./common/NewsTicker";

// Public pages
import AboutPage from "./public/AboutPage";
import ContactPage from "./public/ContactPage";
import HomePage from "./public/HomePage";
import NewsPage from "./public/NewsPage";
import ServicesPage from "./public/ServicesPage";

// Login components
import AdminLogin from "./admin/AdminLogin";
import DoctorLogin from "./doctor/DoctorLogin";
import PatientLogin from "./patient/PatientLogin";

// Panel components
import AdminPanel from "../components/AdminPanel";
import DoctorPanel from "./doctor/DoctorPanel";
import PatientPanel from "./patient/PatientPanel";

const { Content } = Layout;

const MainApp = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { ticker, loadTicker, services, loadServices, news, loadNews } =
    useData();

  const [currentPage, setCurrentPage] = useState("home");
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [loginType, setLoginType] = useState(null); // 'admin', 'doctor', 'patient'

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        await Promise.all([loadTicker?.(), loadServices?.(), loadNews?.()]);
      } catch (error) {
        console.error("Error loading initial data:", error);
      }
    };

    loadInitialData();
  }, []);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spin size="large" />
      </div>
    );
  }

  // Handle navigation
  const handleNavigation = (page) => {
    setCurrentPage(page);
    setIsLoginMode(false);
    setLoginType(null);
  };

  // Handle login mode
  const handleLoginRequest = (type) => {
    setIsLoginMode(true);
    setLoginType(type);
  };

  const handleLoginSuccess = () => {
    setIsLoginMode(false);
    setLoginType(null);
  };

  const handleLogout = () => {
    setCurrentPage("home");
    setIsLoginMode(false);
    setLoginType(null);
  };

  // If user is authenticated, show appropriate panel
  if (isAuthenticated && user) {
    switch (user.role) {
      case "admin":
        return <AdminPanel onLogout={handleLogout} />;
      case "doctor":
        return <DoctorPanel onLogout={handleLogout} />;
      case "patient":
        return <PatientPanel onLogout={handleLogout} />;
      default:
        // Fallback to public site
        break;
    }
  }

  // If in login mode, show appropriate login component
  if (isLoginMode && loginType) {
    switch (loginType) {
      case "admin":
        return <AdminLogin onLogin={handleLoginSuccess} />;
      case "doctor":
        return <DoctorLogin onLogin={handleLoginSuccess} />;
      case "patient":
        return <PatientLogin onLogin={handleLoginSuccess} />;
      default:
        setIsLoginMode(false);
        setLoginType(null);
    }
  }

  // Render public website content
  const renderPageContent = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "services":
        return <ServicesPage services={services} />;
      case "news":
        return <NewsPage articles={news} />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <Layout className="min-h-screen">
      {/* News Ticker */}
      <NewsTicker items={ticker} />

      {/* Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigation}
        onLogin={handleLoginRequest}
      />

      {/* Main Content */}
      <Content className="flex-1">{renderPageContent()}</Content>

      {/* Footer */}
      <Footer />

      {/* Additional Components */}
      <Chatbot />
      <CookieBanner />
    </Layout>
  );
};

export default MainApp;
