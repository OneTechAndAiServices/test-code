'use client';

import React from 'react';
import { LoadingState } from './ui/LoadingState';
import { ErrorState } from './ui/ErrorState';
import { ApiConnectionTest } from './ui/ApiConnectionTest';
import { PageRouter } from './PageRouter';
import { DataProvider } from './providers/DataProvider';
import { EnvironmentProvider } from './providers/EnvironmentProvider';
import { useAppState } from '../hooks/useAppState';

function AppContent() {
  const {
    // State
    currentPage,
    setCurrentPage,
    isAdminLoggedIn,
    isDoctorLoggedIn,
    currentDoctorId,
    cookiesAccepted,
    isLoading,
    error,
    developmentMode,
    appointments,
    setAppointments,
    appointmentTypes,
    setAppointmentTypes,
    doctors,
    setDoctors,
    pharmacies,
    setPharmacies,
    services,
    setServices,
    newsArticles,
    setNewsArticles,
    legalDocuments,
    setLegalDocuments,
    brandingAssets,
    setBrandingAssets,
    tickerSettings,
    setTickerSettings,
    tickerItems,
    setTickerItems,
    siteContent,
    setSiteContent,
    
    // Event handlers
    handleAdminLogin,
    handleDoctorLogin,
    handleLogout,
    handleAppointmentBooked,
    handleCookieAccept,
    
    // Utilities
    initializeApp
  } = useAppState();

  // Handle chatbot appointment booking request
  const handleChatbotBooking = async () => {
    console.log('🤖 Chatbot booking requested');
    // Set page to home and scroll to booking section
    setCurrentPage('home');
    
    // Trigger book appointment modal after page navigation
    setTimeout(() => {
      const bookButton = document.querySelector('[data-book-appointment]') as HTMLElement;
      if (bookButton) {
        bookButton.click();
      }
    }, 500);
  };

  // Show loading state during initialization
  if (isLoading) {
    return (
      <>
        <LoadingState />
        <ApiConnectionTest />
      </>
    );
  }

  // Show error state if initialization failed
  if (error) {
    return (
      <>
        <ErrorState error={error} onRetry={initializeApp} />
        <ApiConnectionTest />
      </>
    );
  }

  // Render the main application with page routing
  return (
    <>
      <PageRouter
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isAdminLoggedIn={isAdminLoggedIn}
        isDoctorLoggedIn={isDoctorLoggedIn}
        currentDoctorId={currentDoctorId}
        cookiesAccepted={cookiesAccepted}
        developmentMode={developmentMode}
        
        // Data props
        doctors={doctors}
        appointments={appointments}
        appointmentTypes={appointmentTypes}
        services={services}
        newsArticles={newsArticles}
        pharmacies={pharmacies}
        legalDocuments={legalDocuments}
        brandingAssets={brandingAssets}
        tickerSettings={tickerSettings}
        tickerItems={tickerItems}
        siteContent={siteContent}
        
        // Setters
        setDoctors={setDoctors}
        setAppointments={setAppointments}
        setAppointmentTypes={setAppointmentTypes}
        setServices={setServices}
        setNewsArticles={setNewsArticles}
        setPharmacies={setPharmacies}
        setBrandingAssets={setBrandingAssets}
        setLegalDocuments={setLegalDocuments}
        setTickerSettings={setTickerSettings}
        setTickerItems={setTickerItems}
        setSiteContent={setSiteContent}
        
        // Event handlers
        onAdminLogin={handleAdminLogin}
        onDoctorLogin={handleDoctorLogin}
        onLogout={handleLogout}
        onAppointmentBooked={handleAppointmentBooked}
        onChatbotBooking={handleChatbotBooking}
        onCookieAccept={handleCookieAccept}
      />
      
      {/* API Connection Test - Shows in development mode or when manually toggled */}
      <ApiConnectionTest />
    </>
  );
}

function App() {
  return (
    <EnvironmentProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </EnvironmentProvider>
  );
}

export default App;