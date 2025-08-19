'use client';

import { useReducer, createContext, useContext } from 'react';

// Initial application state
const initialState = {
  // User and Authentication
  user: null,
  isAuthenticated: false,
  userRole: null,

  // Application Data
  services: [],
  news: [],
  ticker: [],
  doctors: [],
  appointments: [],
  users: [],
  
  // UI State
  currentPage: 'home',
  loading: false,
  error: null,
  
  // Admin State
  adminStats: {
    totalUsers: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    totalServices: 0,
    recentActivity: []
  },
  
  // Doctor State
  doctorSchedule: [],
  patientQueue: [],
  
  // Patient State
  patientAppointments: [],
  patientRecords: [],
  
  // System State
  notifications: [],
  systemSettings: {},
  
  // Filters and Search
  filters: {
    services: { category: 'all', search: '' },
    news: { category: 'all', search: '' },
    appointments: { status: 'all', date: null },
    users: { role: 'all', search: '' }
  }
};

// Action types
export const ACTION_TYPES = {
  // User Actions
  SET_USER: 'SET_USER',
  LOGOUT: 'LOGOUT',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  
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
  
  // UI Actions
  SET_CURRENT_PAGE: 'SET_CURRENT_PAGE',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  
  // Admin Actions
  SET_ADMIN_STATS: 'SET_ADMIN_STATS',
  UPDATE_ADMIN_STATS: 'UPDATE_ADMIN_STATS',
  
  // Doctor Actions
  SET_DOCTOR_SCHEDULE: 'SET_DOCTOR_SCHEDULE',
  SET_PATIENT_QUEUE: 'SET_PATIENT_QUEUE',
  
  // Patient Actions
  SET_PATIENT_APPOINTMENTS: 'SET_PATIENT_APPOINTMENTS',
  SET_PATIENT_RECORDS: 'SET_PATIENT_RECORDS',
  
  // System Actions
  SET_NOTIFICATIONS: 'SET_NOTIFICATIONS',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  SET_SYSTEM_SETTINGS: 'SET_SYSTEM_SETTINGS',
  UPDATE_SYSTEM_SETTINGS: 'UPDATE_SYSTEM_SETTINGS',
  
  // Filter Actions
  UPDATE_FILTERS: 'UPDATE_FILTERS',
  RESET_FILTERS: 'RESET_FILTERS'
};

// Reducer function
function appReducer(state, action) {
  switch (action.type) {
    // User Actions
    case ACTION_TYPES.SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        userRole: action.payload?.role || null
      };
      
    case ACTION_TYPES.LOGOUT:
      return {
        ...initialState,
        currentPage: 'home'
      };
      
    case ACTION_TYPES.UPDATE_PROFILE:
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };

    // Services Actions
    case ACTION_TYPES.SET_SERVICES:
      return {
        ...state,
        services: action.payload
      };
      
    case ACTION_TYPES.ADD_SERVICE:
      return {
        ...state,
        services: [...state.services, action.payload]
      };
      
    case ACTION_TYPES.UPDATE_SERVICE:
      return {
        ...state,
        services: state.services.map(service =>
          service.id === action.payload.id ? action.payload : service
        )
      };
      
    case ACTION_TYPES.DELETE_SERVICE:
      return {
        ...state,
        services: state.services.filter(service => service.id !== action.payload)
      };

    // News Actions
    case ACTION_TYPES.SET_NEWS:
      return {
        ...state,
        news: action.payload
      };
      
    case ACTION_TYPES.ADD_NEWS:
      return {
        ...state,
        news: [...state.news, action.payload]
      };
      
    case ACTION_TYPES.UPDATE_NEWS:
      return {
        ...state,
        news: state.news.map(article =>
          article.id === action.payload.id ? action.payload : article
        )
      };
      
    case ACTION_TYPES.DELETE_NEWS:
      return {
        ...state,
        news: state.news.filter(article => article.id !== action.payload)
      };

    // Ticker Actions
    case ACTION_TYPES.SET_TICKER:
      return {
        ...state,
        ticker: action.payload
      };
      
    case ACTION_TYPES.ADD_TICKER:
      return {
        ...state,
        ticker: [...state.ticker, action.payload]
      };
      
    case ACTION_TYPES.UPDATE_TICKER:
      return {
        ...state,
        ticker: state.ticker.map(message =>
          message.id === action.payload.id ? action.payload : message
        )
      };
      
    case ACTION_TYPES.DELETE_TICKER:
      return {
        ...state,
        ticker: state.ticker.filter(message => message.id !== action.payload)
      };

    // Doctors Actions
    case ACTION_TYPES.SET_DOCTORS:
      return {
        ...state,
        doctors: action.payload
      };
      
    case ACTION_TYPES.ADD_DOCTOR:
      return {
        ...state,
        doctors: [...state.doctors, action.payload]
      };
      
    case ACTION_TYPES.UPDATE_DOCTOR:
      return {
        ...state,
        doctors: state.doctors.map(doctor =>
          doctor.id === action.payload.id ? action.payload : doctor
        )
      };
      
    case ACTION_TYPES.DELETE_DOCTOR:
      return {
        ...state,
        doctors: state.doctors.filter(doctor => doctor.id !== action.payload)
      };

    // Appointments Actions
    case ACTION_TYPES.SET_APPOINTMENTS:
      return {
        ...state,
        appointments: action.payload
      };
      
    case ACTION_TYPES.ADD_APPOINTMENT:
      return {
        ...state,
        appointments: [...state.appointments, action.payload]
      };
      
    case ACTION_TYPES.UPDATE_APPOINTMENT:
      return {
        ...state,
        appointments: state.appointments.map(appointment =>
          appointment.id === action.payload.id ? action.payload : appointment
        )
      };
      
    case ACTION_TYPES.DELETE_APPOINTMENT:
      return {
        ...state,
        appointments: state.appointments.filter(appointment => appointment.id !== action.payload)
      };

    // UI Actions
    case ACTION_TYPES.SET_CURRENT_PAGE:
      return {
        ...state,
        currentPage: action.payload
      };
      
    case ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
      
    case ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };
      
    case ACTION_TYPES.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    // Admin Actions
    case ACTION_TYPES.SET_ADMIN_STATS:
      return {
        ...state,
        adminStats: action.payload
      };

    // Notifications Actions
    case ACTION_TYPES.SET_NOTIFICATIONS:
      return {
        ...state,
        notifications: action.payload
      };
      
    case ACTION_TYPES.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [...state.notifications, action.payload]
      };
      
    case ACTION_TYPES.REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter((_, index) => index !== action.payload)
      };

    // Filter Actions
    case ACTION_TYPES.UPDATE_FILTERS:
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.type]: {
            ...state.filters[action.payload.type],
            ...action.payload.filters
          }
        }
      };
      
    case ACTION_TYPES.RESET_FILTERS:
      return {
        ...state,
        filters: initialState.filters
      };

    default:
      return state;
  }
}

// Create App State Context
const AppStateContext = createContext();

// Custom hook to use app state
export function useAppState() {
  const context = useContext(AppStateContext);
  
  if (!context) {
    // Return a standalone useReducer if not in provider context
    return useReducer(appReducer, initialState);
  }
  
  return context;
}

// App State Provider Component
export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  // Action creators for common operations
  const actions = {
    // User actions
    setUser: (user) => dispatch({ type: ACTION_TYPES.SET_USER, payload: user }),
    logout: () => dispatch({ type: ACTION_TYPES.LOGOUT }),
    updateProfile: (updates) => dispatch({ type: ACTION_TYPES.UPDATE_PROFILE, payload: updates }),
    
    // Data actions
    setServices: (services) => dispatch({ type: ACTION_TYPES.SET_SERVICES, payload: services }),
    addService: (service) => dispatch({ type: ACTION_TYPES.ADD_SERVICE, payload: service }),
    updateService: (service) => dispatch({ type: ACTION_TYPES.UPDATE_SERVICE, payload: service }),
    deleteService: (serviceId) => dispatch({ type: ACTION_TYPES.DELETE_SERVICE, payload: serviceId }),
    
    setNews: (news) => dispatch({ type: ACTION_TYPES.SET_NEWS, payload: news }),
    addNews: (article) => dispatch({ type: ACTION_TYPES.ADD_NEWS, payload: article }),
    updateNews: (article) => dispatch({ type: ACTION_TYPES.UPDATE_NEWS, payload: article }),
    deleteNews: (articleId) => dispatch({ type: ACTION_TYPES.DELETE_NEWS, payload: articleId }),
    
    setTicker: (ticker) => dispatch({ type: ACTION_TYPES.SET_TICKER, payload: ticker }),
    addTicker: (message) => dispatch({ type: ACTION_TYPES.ADD_TICKER, payload: message }),
    updateTicker: (message) => dispatch({ type: ACTION_TYPES.UPDATE_TICKER, payload: message }),
    deleteTicker: (messageId) => dispatch({ type: ACTION_TYPES.DELETE_TICKER, payload: messageId }),
    
    // UI actions
    setCurrentPage: (page) => dispatch({ type: ACTION_TYPES.SET_CURRENT_PAGE, payload: page }),
    setLoading: (loading) => dispatch({ type: ACTION_TYPES.SET_LOADING, payload: loading }),
    setError: (error) => dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error }),
    clearError: () => dispatch({ type: ACTION_TYPES.CLEAR_ERROR }),
    
    // Filter actions
    updateFilters: (type, filters) => dispatch({ 
      type: ACTION_TYPES.UPDATE_FILTERS, 
      payload: { type, filters } 
    }),
    resetFilters: () => dispatch({ type: ACTION_TYPES.RESET_FILTERS }),
    
    // Notification actions
    addNotification: (notification) => dispatch({ 
      type: ACTION_TYPES.ADD_NOTIFICATION, 
      payload: notification 
    }),
    removeNotification: (index) => dispatch({ 
      type: ACTION_TYPES.REMOVE_NOTIFICATION, 
      payload: index 
    })
  };
  
  const contextValue = {
    state,
    dispatch,
    actions
  };
  
  return (
    <AppStateContext.Provider value={contextValue}>
      {children}
    </AppStateContext.Provider>
  );
}

export default AppStateContext;