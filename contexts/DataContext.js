'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialDataState = {
  // Public Data
  services: [],
  news: [],
  ticker: [],
  doctors: [],
  
  // User-specific Data
  appointments: [],
  patients: [],
  users: [],
  
  // System Data
  stats: {
    totalUsers: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    totalServices: 0
  },
  
  // Loading States
  loading: {
    services: false,
    news: false,
    ticker: false,
    doctors: false,
    appointments: false,
    users: false
  },
  
  // Error States
  errors: {},
  
  // Last Updated
  lastUpdated: {
    services: null,
    news: null,
    ticker: null,
    doctors: null,
    appointments: null,
    users: null
  }
};

// Action Types
const DATA_ACTIONS = {
  // Loading Actions
  SET_LOADING: 'SET_LOADING',
  
  // Data Actions
  SET_SERVICES: 'SET_SERVICES',
  ADD_SERVICE: 'ADD_SERVICE',
  UPDATE_SERVICE: 'UPDATE_SERVICE',
  DELETE_SERVICE: 'DELETE_SERVICE',
  
  SET_NEWS: 'SET_NEWS',
  ADD_NEWS: 'ADD_NEWS',
  UPDATE_NEWS: 'UPDATE_NEWS',
  DELETE_NEWS: 'DELETE_NEWS',
  
  SET_TICKER: 'SET_TICKER',
  ADD_TICKER: 'ADD_TICKER',
  UPDATE_TICKER: 'UPDATE_TICKER',
  DELETE_TICKER: 'DELETE_TICKER',
  
  SET_DOCTORS: 'SET_DOCTORS',
  ADD_DOCTOR: 'ADD_DOCTOR',
  UPDATE_DOCTOR: 'UPDATE_DOCTOR',
  DELETE_DOCTOR: 'DELETE_DOCTOR',
  
  SET_APPOINTMENTS: 'SET_APPOINTMENTS',
  ADD_APPOINTMENT: 'ADD_APPOINTMENT',
  UPDATE_APPOINTMENT: 'UPDATE_APPOINTMENT',
  DELETE_APPOINTMENT: 'DELETE_APPOINTMENT',
  
  SET_USERS: 'SET_USERS',
  ADD_USER: 'ADD_USER',
  UPDATE_USER: 'UPDATE_USER',
  DELETE_USER: 'DELETE_USER',
  
  // Stats Actions
  SET_STATS: 'SET_STATS',
  UPDATE_STATS: 'UPDATE_STATS',
  
  // Error Actions
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  CLEAR_ALL_ERRORS: 'CLEAR_ALL_ERRORS',
  
  // Refresh Actions
  REFRESH_DATA: 'REFRESH_DATA'
};

// Reducer
function dataReducer(state, action) {
  switch (action.type) {
    case DATA_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: {
          ...state.loading,
          [action.payload.type]: action.payload.isLoading
        }
      };

    // Services
    case DATA_ACTIONS.SET_SERVICES:
      return {
        ...state,
        services: action.payload,
        loading: { ...state.loading, services: false },
        lastUpdated: { ...state.lastUpdated, services: new Date() }
      };
      
    case DATA_ACTIONS.ADD_SERVICE:
      return {
        ...state,
        services: [...state.services, action.payload]
      };
      
    case DATA_ACTIONS.UPDATE_SERVICE:
      return {
        ...state,
        services: state.services.map(service =>
          service.id === action.payload.id ? action.payload : service
        )
      };
      
    case DATA_ACTIONS.DELETE_SERVICE:
      return {
        ...state,
        services: state.services.filter(service => service.id !== action.payload)
      };

    // News
    case DATA_ACTIONS.SET_NEWS:
      return {
        ...state,
        news: action.payload,
        loading: { ...state.loading, news: false },
        lastUpdated: { ...state.lastUpdated, news: new Date() }
      };
      
    case DATA_ACTIONS.ADD_NEWS:
      return {
        ...state,
        news: [action.payload, ...state.news]
      };
      
    case DATA_ACTIONS.UPDATE_NEWS:
      return {
        ...state,
        news: state.news.map(article =>
          article.id === action.payload.id ? action.payload : article
        )
      };
      
    case DATA_ACTIONS.DELETE_NEWS:
      return {
        ...state,
        news: state.news.filter(article => article.id !== action.payload)
      };

    // Ticker
    case DATA_ACTIONS.SET_TICKER:
      return {
        ...state,
        ticker: action.payload,
        loading: { ...state.loading, ticker: false },
        lastUpdated: { ...state.lastUpdated, ticker: new Date() }
      };
      
    case DATA_ACTIONS.ADD_TICKER:
      return {
        ...state,
        ticker: [...state.ticker, action.payload]
      };
      
    case DATA_ACTIONS.UPDATE_TICKER:
      return {
        ...state,
        ticker: state.ticker.map(message =>
          message.id === action.payload.id ? action.payload : message
        )
      };
      
    case DATA_ACTIONS.DELETE_TICKER:
      return {
        ...state,
        ticker: state.ticker.filter(message => message.id !== action.payload)
      };

    // Doctors
    case DATA_ACTIONS.SET_DOCTORS:
      return {
        ...state,
        doctors: action.payload,
        loading: { ...state.loading, doctors: false },
        lastUpdated: { ...state.lastUpdated, doctors: new Date() }
      };

    // Appointments
    case DATA_ACTIONS.SET_APPOINTMENTS:
      return {
        ...state,
        appointments: action.payload,
        loading: { ...state.loading, appointments: false },
        lastUpdated: { ...state.lastUpdated, appointments: new Date() }
      };

    // Users
    case DATA_ACTIONS.SET_USERS:
      return {
        ...state,
        users: action.payload,
        loading: { ...state.loading, users: false },
        lastUpdated: { ...state.lastUpdated, users: new Date() }
      };

    // Stats
    case DATA_ACTIONS.SET_STATS:
      return {
        ...state,
        stats: action.payload
      };

    // Errors
    case DATA_ACTIONS.SET_ERROR:
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.type]: action.payload.error
        }
      };
      
    case DATA_ACTIONS.CLEAR_ERROR:
      const newErrors = { ...state.errors };
      delete newErrors[action.payload];
      return {
        ...state,
        errors: newErrors
      };
      
    case DATA_ACTIONS.CLEAR_ALL_ERRORS:
      return {
        ...state,
        errors: {}
      };

    default:
      return state;
  }
}

// Create Context
const DataContext = createContext();

// Mock data for demo
const mockServices = [
  {
    id: 1,
    name: 'General Consultation',
    description: 'Comprehensive health check and consultation',
    duration: 30,
    price: 50
  },
  {
    id: 2,
    name: 'Blood Tests',
    description: 'Complete blood panel and analysis',
    duration: 15,
    price: 25
  }
];

const mockNews = [
  {
    id: 1,
    title: 'New Telehealth Services Available',
    excerpt: 'We are excited to announce the launch of our new telehealth platform.',
    content: 'Our new telehealth services provide convenient access to healthcare...',
    author: 'Dr. Sarah Johnson',
    publishedAt: new Date('2024-01-15'),
    category: 'Service Update',
    featured: true
  }
];

const mockTicker = [
  {
    id: 1,
    message: 'Flu vaccination appointments now available - Book online or call 0203 123 4567',
    isActive: true,
    priority: 'normal',
    type: 'info'
  },
  {
    id: 2,
    message: 'New online booking system now live! Book your appointments 24/7',
    isActive: true,
    priority: 'normal',
    type: 'announcement'
  }
];

// Data Provider Component
export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(dataReducer, initialDataState);

  // Load initial mock data
  useEffect(() => {
    const loadInitialData = () => {
      dispatch({ type: DATA_ACTIONS.SET_SERVICES, payload: mockServices });
      dispatch({ type: DATA_ACTIONS.SET_NEWS, payload: mockNews });
      dispatch({ type: DATA_ACTIONS.SET_TICKER, payload: mockTicker });
      dispatch({ type: DATA_ACTIONS.SET_DOCTORS, payload: [] });
    };

    loadInitialData();
  }, []);

  // Simple API simulation
  const simulateApiCall = (data, delay = 500) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data }), delay);
    });
  };

  // Data Actions
  const loadServices = async () => {
    try {
      dispatch({ type: DATA_ACTIONS.SET_LOADING, payload: { type: 'services', isLoading: true } });
      const response = await simulateApiCall(mockServices);
      dispatch({ type: DATA_ACTIONS.SET_SERVICES, payload: response.data });
    } catch (error) {
      dispatch({ type: DATA_ACTIONS.SET_ERROR, payload: { type: 'services', error: error.message } });
    }
  };

  const loadNews = async () => {
    try {
      dispatch({ type: DATA_ACTIONS.SET_LOADING, payload: { type: 'news', isLoading: true } });
      const response = await simulateApiCall(mockNews);
      dispatch({ type: DATA_ACTIONS.SET_NEWS, payload: response.data });
    } catch (error) {
      dispatch({ type: DATA_ACTIONS.SET_ERROR, payload: { type: 'news', error: error.message } });
    }
  };

  const loadTicker = async () => {
    try {
      dispatch({ type: DATA_ACTIONS.SET_LOADING, payload: { type: 'ticker', isLoading: true } });
      const response = await simulateApiCall(mockTicker);
      dispatch({ type: DATA_ACTIONS.SET_TICKER, payload: response.data });
    } catch (error) {
      dispatch({ type: DATA_ACTIONS.SET_ERROR, payload: { type: 'ticker', error: error.message } });
    }
  };

  const loadDoctors = async () => {
    try {
      dispatch({ type: DATA_ACTIONS.SET_LOADING, payload: { type: 'doctors', isLoading: true } });
      const response = await simulateApiCall([]);
      dispatch({ type: DATA_ACTIONS.SET_DOCTORS, payload: response.data });
    } catch (error) {
      dispatch({ type: DATA_ACTIONS.SET_ERROR, payload: { type: 'doctors', error: error.message } });
    }
  };

  const clearError = (type) => {
    dispatch({ type: DATA_ACTIONS.CLEAR_ERROR, payload: type });
  };

  const clearAllErrors = () => {
    dispatch({ type: DATA_ACTIONS.CLEAR_ALL_ERRORS });
  };

  const contextValue = {
    ...state,
    loadServices,
    loadNews,
    loadTicker,
    loadDoctors,
    clearError,
    clearAllErrors
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
}

// Custom hook to use data context
export function useData() {
  const context = useContext(DataContext);
  
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  
  return context;
}

export default DataContext;