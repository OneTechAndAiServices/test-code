'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useAppState } from '../../hooks/useAppState';

interface DataContextType {
  // Core state
  isLoading: boolean;
  error: string | null;
  lastRefresh: number;
  
  // Authentication
  isAdminLoggedIn: boolean;
  isDoctorLoggedIn: boolean;
  currentDoctorId: string;
  currentPage: string;
  
  // Data
  doctors: any[];
  appointments: any[];
  appointmentTypes: any[];
  services: any[];
  newsArticles: any[];
  pharmacies: any[];
  tickerItems: any[];
  
  // Configuration
  brandingAssets: any;
  legalDocuments: any;
  siteContent: any;
  tickerSettings: any;
  
  // Actions
  refreshData: (dataType?: string) => Promise<void>;
  setCurrentPage: (page: string) => void;
  handleAppointmentBooked: (data: any) => Promise<any>;
  
  // CRUD operations
  createDoctor: (doctorData: any) => Promise<any>;
  updateDoctor: (doctorId: string, updates: any) => Promise<any>;
  deleteDoctor: (doctorId: string) => Promise<boolean>;
  
  createAppointment: (appointmentData: any) => Promise<any>;
  updateAppointment: (appointmentId: string, updates: any) => Promise<any>;
  deleteAppointment: (appointmentId: string) => Promise<boolean>;
  
  createService: (serviceData: any) => Promise<any>;
  updateService: (serviceId: string, updates: any) => Promise<any>;
  deleteService: (serviceId: string) => Promise<boolean>;
  
  createNewsArticle: (articleData: any) => Promise<any>;
  updateNewsArticle: (articleId: string, updates: any) => Promise<any>;
  deleteNewsArticle: (articleId: string) => Promise<boolean>;
  
  createTickerMessage: (messageData: any) => Promise<any>;
  updateTickerMessage: (messageId: string, updates: any) => Promise<any>;
  deleteTickerMessage: (messageId: string) => Promise<boolean>;
  
  // Real-time updates
  subscribeToUpdates: (callback: (dataType: string) => void) => () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function useDataContext() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useDataContext must be used within a DataProvider');
  }
  return context;
}

interface DataProviderProps {
  children: ReactNode;
}

export function DataProvider({ children }: DataProviderProps) {
  const appState = useAppState();
  const [updateSubscribers, setUpdateSubscribers] = useState<Set<(dataType: string) => void>>(new Set());

  // CRUD Operations with real-time updates
  const createDoctor = useCallback(async (doctorData: any) => {
    try {
      console.log('➕ Creating doctor...');
      
      // Generate new doctor with proper structure
      const newDoctor = {
        id: `doc-${Date.now()}`,
        name: doctorData.name,
        title: doctorData.title,
        email: doctorData.email,
        phone: doctorData.phone || '',
        specialization: doctorData.specializations?.[0] || doctorData.title,
        qualifications: doctorData.qualifications?.join(', ') || '',
        experience: doctorData.experience || '',
        bio: doctorData.bio || '',
        status: doctorData.status || 'Active',
        profileImage: doctorData.profileImage || '',
        joinDate: doctorData.joinDate || new Date().toISOString().split('T')[0],
        room: doctorData.room || '',
        consultationFee: doctorData.consultationFee || 65,
        emergencyContact: doctorData.emergencyContact || '',
        languages: doctorData.languages || ['English'],
        totalAppointments: 0,
        patientRating: 0,
        // Login credentials
        username: doctorData.username,
        password: doctorData.password,
        // Additional fields for compatibility
        firstName: doctorData.name.split(' ')[0] || '',
        lastName: doctorData.name.split(' ').slice(1).join(' ') || '',
        consultationHours: 'Mon-Fri: 9:00 AM - 5:00 PM',
        appointmentCount: 0,
        patientSatisfaction: 0,
        nextAvailable: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        availability: doctorData.availability || {
          monday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
          tuesday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
          wednesday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
          thursday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
          friday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
          saturday: { isAvailable: false, startTime: '', endTime: '' },
          sunday: { isAvailable: false, startTime: '', endTime: '' }
        }
      };

      // Update local state
      const updatedDoctors = [...appState.doctors, newDoctor];
      appState.setDoctors(updatedDoctors);

      // Notify subscribers
      updateSubscribers.forEach(callback => callback('doctors'));

      console.log('✅ Doctor created successfully');
      return newDoctor;
    } catch (error) {
      console.error('❌ Failed to create doctor:', error);
      throw error;
    }
  }, [appState.doctors, appState.setDoctors, updateSubscribers]);

  const updateDoctor = useCallback(async (doctorId: string, updates: any) => {
    try {
      console.log(`✏️ Updating doctor ${doctorId}...`);
      
      const updatedDoctors = appState.doctors.map(doctor => 
        doctor.id === doctorId 
          ? { ...doctor, ...updates, updatedAt: new Date().toISOString() }
          : doctor
      );
      
      appState.setDoctors(updatedDoctors);
      updateSubscribers.forEach(callback => callback('doctors'));

      console.log('✅ Doctor updated successfully');
      return updatedDoctors.find(d => d.id === doctorId);
    } catch (error) {
      console.error('❌ Failed to update doctor:', error);
      throw error;
    }
  }, [appState.doctors, appState.setDoctors, updateSubscribers]);

  const deleteDoctor = useCallback(async (doctorId: string) => {
    try {
      console.log(`🗑️ Deleting doctor ${doctorId}...`);
      
      const updatedDoctors = appState.doctors.filter(doctor => doctor.id !== doctorId);
      appState.setDoctors(updatedDoctors);
      updateSubscribers.forEach(callback => callback('doctors'));

      console.log('✅ Doctor deleted successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to delete doctor:', error);
      throw error;
    }
  }, [appState.doctors, appState.setDoctors, updateSubscribers]);

  const createAppointment = useCallback(async (appointmentData: any) => {
    try {
      console.log('➕ Creating appointment...');
      
      const newAppointment = {
        id: `apt-${Date.now()}`,
        ...appointmentData,
        status: 'Confirmed',
        paymentStatus: 'Paid',
        bookingSource: 'Online',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedAppointments = [...appState.appointments, newAppointment];
      appState.setAppointments(updatedAppointments);
      updateSubscribers.forEach(callback => callback('appointments'));

      console.log('✅ Appointment created successfully');
      return newAppointment;
    } catch (error) {
      console.error('❌ Failed to create appointment:', error);
      throw error;
    }
  }, [appState.appointments, appState.setAppointments, updateSubscribers]);

  const updateAppointment = useCallback(async (appointmentId: string, updates: any) => {
    try {
      console.log(`✏️ Updating appointment ${appointmentId}...`);
      
      const updatedAppointments = appState.appointments.map(appointment => 
        appointment.id === appointmentId 
          ? { ...appointment, ...updates, updatedAt: new Date().toISOString() }
          : appointment
      );
      
      appState.setAppointments(updatedAppointments);
      updateSubscribers.forEach(callback => callback('appointments'));

      console.log('✅ Appointment updated successfully');
      return updatedAppointments.find(a => a.id === appointmentId);
    } catch (error) {
      console.error('❌ Failed to update appointment:', error);
      throw error;
    }
  }, [appState.appointments, appState.setAppointments, updateSubscribers]);

  const deleteAppointment = useCallback(async (appointmentId: string) => {
    try {
      console.log(`🗑️ Deleting appointment ${appointmentId}...`);
      
      const updatedAppointments = appState.appointments.filter(appointment => appointment.id !== appointmentId);
      appState.setAppointments(updatedAppointments);
      updateSubscribers.forEach(callback => callback('appointments'));

      console.log('✅ Appointment deleted successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to delete appointment:', error);
      throw error;
    }
  }, [appState.appointments, appState.setAppointments, updateSubscribers]);

  const createService = useCallback(async (serviceData: any) => {
    try {
      console.log('➕ Creating service...');
      
      const newService = {
        id: Date.now(),
        ...serviceData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedServices = [...appState.services, newService];
      appState.setServices(updatedServices);
      updateSubscribers.forEach(callback => callback('services'));

      console.log('✅ Service created successfully');
      return newService;
    } catch (error) {
      console.error('❌ Failed to create service:', error);
      throw error;
    }
  }, [appState.services, appState.setServices, updateSubscribers]);

  const updateService = useCallback(async (serviceId: string, updates: any) => {
    try {
      console.log(`✏️ Updating service ${serviceId}...`);
      
      const updatedServices = appState.services.map(service => 
        service.id.toString() === serviceId.toString()
          ? { ...service, ...updates, updatedAt: new Date().toISOString() }
          : service
      );
      
      appState.setServices(updatedServices);
      updateSubscribers.forEach(callback => callback('services'));

      console.log('✅ Service updated successfully');
      return updatedServices.find(s => s.id.toString() === serviceId.toString());
    } catch (error) {
      console.error('❌ Failed to update service:', error);
      throw error;
    }
  }, [appState.services, appState.setServices, updateSubscribers]);

  const deleteService = useCallback(async (serviceId: string) => {
    try {
      console.log(`🗑️ Deleting service ${serviceId}...`);
      
      const updatedServices = appState.services.filter(service => service.id.toString() !== serviceId.toString());
      appState.setServices(updatedServices);
      updateSubscribers.forEach(callback => callback('services'));

      console.log('✅ Service deleted successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to delete service:', error);
      throw error;
    }
  }, [appState.services, appState.setServices, updateSubscribers]);

  const createNewsArticle = useCallback(async (articleData: any) => {
    try {
      console.log('➕ Creating news article...');
      
      const newArticle = {
        id: Date.now(),
        ...articleData,
        views: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedArticles = [...appState.newsArticles, newArticle];
      appState.setNewsArticles(updatedArticles);
      updateSubscribers.forEach(callback => callback('news'));

      console.log('✅ News article created successfully');
      return newArticle;
    } catch (error) {
      console.error('❌ Failed to create news article:', error);
      throw error;
    }
  }, [appState.newsArticles, appState.setNewsArticles, updateSubscribers]);

  const updateNewsArticle = useCallback(async (articleId: string, updates: any) => {
    try {
      console.log(`✏️ Updating news article ${articleId}...`);
      
      const updatedArticles = appState.newsArticles.map(article => 
        article.id.toString() === articleId.toString()
          ? { ...article, ...updates, updatedAt: new Date().toISOString() }
          : article
      );
      
      appState.setNewsArticles(updatedArticles);
      updateSubscribers.forEach(callback => callback('news'));

      console.log('✅ News article updated successfully');
      return updatedArticles.find(a => a.id.toString() === articleId.toString());
    } catch (error) {
      console.error('❌ Failed to update news article:', error);
      throw error;
    }
  }, [appState.newsArticles, appState.setNewsArticles, updateSubscribers]);

  const deleteNewsArticle = useCallback(async (articleId: string) => {
    try {
      console.log(`🗑️ Deleting news article ${articleId}...`);
      
      const updatedArticles = appState.newsArticles.filter(article => article.id.toString() !== articleId.toString());
      appState.setNewsArticles(updatedArticles);
      updateSubscribers.forEach(callback => callback('news'));

      console.log('✅ News article deleted successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to delete news article:', error);
      throw error;
    }
  }, [appState.newsArticles, appState.setNewsArticles, updateSubscribers]);

  const createTickerMessage = useCallback(async (messageData: any) => {
    try {
      console.log('➕ Creating ticker message...');
      
      const newMessage = {
        id: Date.now(),
        ...messageData,
        views: 0,
        createdDate: new Date().toISOString().split('T')[0]
      };

      const updatedMessages = [...appState.tickerItems, newMessage];
      appState.setTickerItems(updatedMessages);
      updateSubscribers.forEach(callback => callback('ticker'));

      console.log('✅ Ticker message created successfully');
      return newMessage;
    } catch (error) {
      console.error('❌ Failed to create ticker message:', error);
      throw error;
    }
  }, [appState.tickerItems, appState.setTickerItems, updateSubscribers]);

  const updateTickerMessage = useCallback(async (messageId: string, updates: any) => {
    try {
      console.log(`✏️ Updating ticker message ${messageId}...`);
      
      const updatedMessages = appState.tickerItems.map(message => 
        message.id.toString() === messageId.toString()
          ? { ...message, ...updates }
          : message
      );
      
      appState.setTickerItems(updatedMessages);
      updateSubscribers.forEach(callback => callback('ticker'));

      console.log('✅ Ticker message updated successfully');
      return updatedMessages.find(m => m.id.toString() === messageId.toString());
    } catch (error) {
      console.error('❌ Failed to update ticker message:', error);
      throw error;
    }
  }, [appState.tickerItems, appState.setTickerItems, updateSubscribers]);

  const deleteTickerMessage = useCallback(async (messageId: string) => {
    try {
      console.log(`🗑️ Deleting ticker message ${messageId}...`);
      
      const updatedMessages = appState.tickerItems.filter(message => message.id.toString() !== messageId.toString());
      appState.setTickerItems(updatedMessages);
      updateSubscribers.forEach(callback => callback('ticker'));

      console.log('✅ Ticker message deleted successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to delete ticker message:', error);
      throw error;
    }
  }, [appState.tickerItems, appState.setTickerItems, updateSubscribers]);

  const subscribeToUpdates = useCallback((callback: (dataType: string) => void) => {
    setUpdateSubscribers(prev => new Set([...prev, callback]));
    
    return () => {
      setUpdateSubscribers(prev => {
        const newSet = new Set(prev);
        newSet.delete(callback);
        return newSet;
      });
    };
  }, []);

  const contextValue: DataContextType = {
    // Core state
    isLoading: appState.isLoading,
    error: appState.error,
    lastRefresh: appState.lastRefresh,
    
    // Authentication
    isAdminLoggedIn: appState.isAdminLoggedIn,
    isDoctorLoggedIn: appState.isDoctorLoggedIn,
    currentDoctorId: appState.currentDoctorId,
    currentPage: appState.currentPage,
    
    // Data
    doctors: appState.doctors,
    appointments: appState.appointments,
    appointmentTypes: appState.appointmentTypes,
    services: appState.services,
    newsArticles: appState.newsArticles,
    pharmacies: appState.pharmacies,
    tickerItems: appState.tickerItems,
    
    // Configuration
    brandingAssets: appState.brandingAssets,
    legalDocuments: appState.legalDocuments,
    siteContent: appState.siteContent,
    tickerSettings: appState.tickerSettings,
    
    // Actions
    refreshData: appState.refreshData,
    setCurrentPage: appState.setCurrentPage,
    handleAppointmentBooked: appState.handleAppointmentBooked,
    
    // CRUD operations
    createDoctor,
    updateDoctor,
    deleteDoctor,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    createService,
    updateService,
    deleteService,
    createNewsArticle,
    updateNewsArticle,
    deleteNewsArticle,
    createTickerMessage,
    updateTickerMessage,
    deleteTickerMessage,
    
    // Real-time updates
    subscribeToUpdates
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
}