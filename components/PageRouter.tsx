import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { HomePage } from './HomePage';
import { ServicesPage } from './ServicesPage';
import { AboutPage } from './AboutPage';
import { ContactPage } from './ContactPage';
import { AdminPanel } from './AdminPanel';
import { AdminLogin } from './AdminLogin';
import { DoctorPanel } from './DoctorPanel';
import { DoctorLogin } from './DoctorLogin';
import { NewsPage } from './NewsPage';
import { NewsTicker } from './NewsTicker';
import { Chatbot } from './Chatbot';
import { PrivacyPolicy } from './legal/PrivacyPolicy';
import { TermsOfService } from './legal/TermsOfService';
import { CookiePolicy } from './legal/CookiePolicy';
import { GDPRNotice } from './legal/GDPRNotice';
import { CookieBanner } from './CookieBanner';
import { DevelopmentIndicator } from './ui/DevelopmentIndicator';
import { TestLauncher } from './TestLauncher';

interface PageRouterProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isAdminLoggedIn: boolean;
  isDoctorLoggedIn: boolean;
  currentDoctorId: string;
  cookiesAccepted: boolean | null;
  developmentMode?: {
    usingMockData: boolean;
    apiAvailable: boolean;
    message: string;
  };
  
  // Data props
  doctors: any[];
  appointments: any[];
  appointmentTypes: any[];
  services: any[];
  newsArticles: any[];
  pharmacies: any[];
  legalDocuments: any;
  brandingAssets: any;
  tickerSettings: any;
  tickerItems: any[];
  siteContent: any;
  
  // Setters
  setDoctors: (doctors: any[]) => void;
  setAppointments: (appointments: any[]) => void;
  setAppointmentTypes: (types: any[]) => void;
  setServices: (services: any[]) => void;
  setNewsArticles: (articles: any[]) => void;
  setPharmacies: (pharmacies: any[]) => void;
  setBrandingAssets: (assets: any) => void;
  setLegalDocuments: (docs: any) => void;
  setTickerSettings: (settings: any) => void;
  setTickerItems: (items: any[]) => void;
  setSiteContent: (content: any) => void;
  
  // Event handlers
  onAdminLogin: () => void;
  onDoctorLogin: (doctorId: string) => void;
  onLogout: () => void;
  onAppointmentBooked: (data: any) => Promise<any>;
  onChatbotBooking: () => void;
  onCookieAccept: (accepted: boolean) => void;
}

export function PageRouter({
  currentPage,
  setCurrentPage,
  isAdminLoggedIn,
  isDoctorLoggedIn,
  currentDoctorId,
  cookiesAccepted,
  developmentMode,
  doctors,
  appointments,
  appointmentTypes,
  services,
  newsArticles,
  pharmacies,
  legalDocuments,
  brandingAssets,
  tickerSettings,
  tickerItems,
  siteContent,
  setDoctors,
  setAppointments,
  setAppointmentTypes,
  setServices,
  setNewsArticles,
  setPharmacies,
  setBrandingAssets,
  setLegalDocuments,
  setTickerSettings,
  setTickerItems,
  setSiteContent,
  onAdminLogin,
  onDoctorLogin,
  onLogout,
  onAppointmentBooked,
  onChatbotBooking,
  onCookieAccept
}: PageRouterProps) {
  
  // Test Page - Accessible via URL parameter or development mode
  if (currentPage === 'test' || 
      (typeof window !== 'undefined' && window.location.search.includes('test=true'))) {
    return (
      <>
        {developmentMode && <DevelopmentIndicator developmentMode={developmentMode} />}
        <div className="min-h-screen bg-gray-50 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">Healthcare Plus - Integration Tests</h1>
              <p className="text-gray-600">
                Comprehensive testing suite for admin and doctor panels
              </p>
            </div>
            <TestLauncher
              doctors={doctors}
              appointments={appointments}
              services={services}
              isAdminLoggedIn={isAdminLoggedIn}
              isDoctorLoggedIn={isDoctorLoggedIn}
              currentDoctorId={currentDoctorId}
            />
          </div>
        </div>
      </>
    );
  }
  
  // Admin Panel
  if (currentPage === 'admin') {
    if (!isAdminLoggedIn) {
      return (
        <>
          {developmentMode && <DevelopmentIndicator developmentMode={developmentMode} />}
          <AdminLogin onLogin={onAdminLogin} />
        </>
      );
    }
    return (
      <>
        {developmentMode && <DevelopmentIndicator developmentMode={developmentMode} />}
        <AdminPanel 
          doctors={doctors}
          setDoctors={setDoctors}
          appointments={appointments}
          setAppointments={setAppointments}
          appointmentTypes={appointmentTypes}
          setAppointmentTypes={setAppointmentTypes}
          pharmacies={pharmacies}
          setPharmacies={setPharmacies}
          brandingAssets={brandingAssets}
          setBrandingAssets={setBrandingAssets}
          legalDocuments={legalDocuments}
          setLegalDocuments={setLegalDocuments}
          services={services}
          setServices={setServices}
          newsArticles={newsArticles}
          setNewsArticles={setNewsArticles}
          tickerItems={tickerItems}
          setTickerItems={setTickerItems}
          tickerSettings={tickerSettings}
          setTickerSettings={setTickerSettings}
          siteContent={siteContent}
          setSiteContent={setSiteContent}
          onLogout={onLogout}
        />
        
        {/* Floating Test Launcher for Admin */}
        {(developmentMode?.usingMockData || process.env.NODE_ENV === 'development') && (
          <div className="fixed bottom-4 right-4 z-40">
            <TestLauncher
              doctors={doctors}
              appointments={appointments}
              services={services}
              isAdminLoggedIn={isAdminLoggedIn}
              isDoctorLoggedIn={isDoctorLoggedIn}
              currentDoctorId={currentDoctorId}
              className="w-80"
            />
          </div>
        )}
      </>
    );
  }

  // Doctor Panel
  if (currentPage === 'doctor') {
    if (!isDoctorLoggedIn) {
      return (
        <>
          {developmentMode && <DevelopmentIndicator developmentMode={developmentMode} />}
          <DoctorLogin 
            onLogin={onDoctorLogin}
            onBackToHome={() => setCurrentPage('home')}
            doctors={doctors}
          />
        </>
      );
    }
    return (
      <>
        {developmentMode && <DevelopmentIndicator developmentMode={developmentMode} />}
        <DoctorPanel 
          doctorId={currentDoctorId}
          doctors={doctors}
          appointments={appointments}
          setAppointments={setAppointments}
          pharmacies={pharmacies}
          onLogout={onLogout}
        />
        
        {/* Floating Test Launcher for Doctor */}
        {(developmentMode?.usingMockData || process.env.NODE_ENV === 'development') && (
          <div className="fixed bottom-4 right-4 z-40">
            <TestLauncher
              doctors={doctors}
              appointments={appointments}
              services={services}
              isAdminLoggedIn={isAdminLoggedIn}
              isDoctorLoggedIn={isDoctorLoggedIn}
              currentDoctorId={currentDoctorId}
              className="w-80"
            />
          </div>
        )}
      </>
    );
  }

  // Public Website Layout
  const isLegalPage = ['privacy', 'terms', 'cookies', 'gdpr'].includes(currentPage);
  const isAdminOrDoctorPanel = isAdminLoggedIn || isDoctorLoggedIn;
  const hasDevIndicator = developmentMode?.usingMockData;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Development Indicator */}
      {developmentMode && <DevelopmentIndicator developmentMode={developmentMode} />}
      
      {/* Main Content - add top margin if dev indicator is showing */}
      <div className={hasDevIndicator ? 'mt-12' : ''}>
        <Header 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          brandingAssets={brandingAssets}
        />
        <NewsTicker 
          settings={tickerSettings} 
          items={tickerItems.filter(item => item.isActive)} 
        />
        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage 
              setCurrentPage={setCurrentPage}
              brandingAssets={brandingAssets}
              doctors={doctors}
              appointmentTypes={appointmentTypes}
              services={services}
              pharmacies={pharmacies}
              legalDocuments={legalDocuments}
              appointments={appointments} // Pass appointments to HomePage
              onAppointmentBooked={onAppointmentBooked}
            />
          )}
          {currentPage === 'services' && (
            <ServicesPage 
              brandingAssets={brandingAssets}
              services={services}
              doctors={doctors}
              appointmentTypes={appointmentTypes}
              pharmacies={pharmacies}
              legalDocuments={legalDocuments}
              appointments={appointments} // Pass appointments to ServicesPage
              onAppointmentBooked={onAppointmentBooked}
            />
          )}
          {currentPage === 'about' && (
            <AboutPage 
              doctors={doctors.filter(d => d.status === 'Active')}
              brandingAssets={brandingAssets}
              services={services}
              appointmentTypes={appointmentTypes}
              pharmacies={pharmacies}
              legalDocuments={legalDocuments}
              appointments={appointments} // Pass appointments to AboutPage
              onAppointmentBooked={onAppointmentBooked}
            />
          )}
          {currentPage === 'news' && (
            <NewsPage 
              articles={newsArticles.filter(article => article.status === 'published')}
            />
          )}
          {currentPage === 'contact' && (
            <ContactPage 
              brandingAssets={brandingAssets}
              doctors={doctors}
              appointmentTypes={appointmentTypes}
              services={services}
              pharmacies={pharmacies}
              legalDocuments={legalDocuments}
              appointments={appointments} // Pass appointments to ContactPage
              onAppointmentBooked={onAppointmentBooked}
            />
          )}
          {currentPage === 'privacy' && (
            <PrivacyPolicy legalDocument={legalDocuments.privacyPolicy} />
          )}
          {currentPage === 'terms' && (
            <TermsOfService legalDocument={legalDocuments.termsOfService} />
          )}
          {currentPage === 'cookies' && (
            <CookiePolicy legalDocument={legalDocuments.cookiePolicy} />
          )}
          {currentPage === 'gdpr' && (
            <GDPRNotice legalDocument={legalDocuments.gdprNotice} />
          )}
        </main>
        <Footer currentPage={currentPage} setCurrentPage={setCurrentPage} />
        
        {/* Chatbot - Only show on public pages, not in admin/doctor panels */}
        {!isAdminOrDoctorPanel && (
          <Chatbot
            doctors={doctors}
            appointmentTypes={appointmentTypes}
            onBookAppointment={onChatbotBooking}
          />
        )}
        
        {/* Cookie Banner */}
        {cookiesAccepted === null && !isLegalPage && (
          <CookieBanner 
            onAccept={() => onCookieAccept(true)}
            onDecline={() => onCookieAccept(false)}
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}