'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { message } from 'antd';

// Initial auth state
const initialAuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  userRole: null,
  permissions: [],
  sessionId: null,
  lastActivity: null
};

// Auth action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
  SET_USER: 'SET_USER',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  UPDATE_LAST_ACTIVITY: 'UPDATE_LAST_ACTIVITY',
  SESSION_EXPIRED: 'SESSION_EXPIRED'
};

// Auth reducer
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
      return {
        ...state,
        isLoading: true,
        error: null
      };

    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        userRole: action.payload.user.role,
        permissions: action.payload.permissions || [],
        sessionId: action.payload.sessionId,
        lastActivity: new Date(),
        error: null
      };

    case AUTH_ACTIONS.LOGIN_FAILURE:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        userRole: null,
        permissions: [],
        sessionId: null,
        error: action.payload
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...initialAuthState,
        isLoading: false
      };

    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      };

    case AUTH_ACTIONS.SET_USER:
      return {
        ...state,
        user: action.payload,
        userRole: action.payload?.role || null
      };

    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };

    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    case AUTH_ACTIONS.UPDATE_LAST_ACTIVITY:
      return {
        ...state,
        lastActivity: new Date()
      };

    case AUTH_ACTIONS.SESSION_EXPIRED:
      return {
        ...initialAuthState,
        isLoading: false,
        error: 'Session expired. Please login again.'
      };

    default:
      return state;
  }
}

// Create Auth Context
const AuthContext = createContext();

// Mock users for demonstration
const mockUsers = [
  {
    id: 1,
    email: 'admin@healthcareplus.co.uk',
    password: 'admin123',
    role: 'admin',
    firstName: 'System',
    lastName: 'Administrator',
    fullName: 'System Administrator',
    permissions: ['all'],
    avatar: null,
    department: 'Administration',
    status: 'active'
  },
  {
    id: 2,
    email: 'doctor@healthcareplus.co.uk',
    password: 'doctor123',
    role: 'doctor',
    firstName: 'Dr. Sarah',
    lastName: 'Johnson',
    fullName: 'Dr. Sarah Johnson',
    permissions: ['view_patients', 'manage_appointments', 'write_prescriptions'],
    avatar: null,
    department: 'General Practice',
    specialization: 'Family Medicine',
    status: 'active'
  },
  {
    id: 3,
    email: 'patient@example.com',
    password: 'patient123',
    role: 'patient',
    firstName: 'John',
    lastName: 'Smith',
    fullName: 'John Smith',
    permissions: ['view_own_records', 'book_appointments'],
    avatar: null,
    dateOfBirth: '1985-06-15',
    nhsNumber: 'NHS123456789',
    status: 'active'
  }
];

// Auth Provider Component
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  // Check for existing session on mount
  useEffect(() => {
    checkExistingSession();
  }, []);

  // Auto-logout on session expiry
  useEffect(() => {
    if (state.isAuthenticated && state.lastActivity) {
      const timeout = setTimeout(() => {
        const timeSinceActivity = Date.now() - state.lastActivity.getTime();
        if (timeSinceActivity > 30 * 60 * 1000) { // 30 minutes
          dispatch({ type: AUTH_ACTIONS.SESSION_EXPIRED });
          message.warning('Session expired due to inactivity');
        }
      }, 31 * 60 * 1000); // Check after 31 minutes

      return () => clearTimeout(timeout);
    }
  }, [state.isAuthenticated, state.lastActivity]);

  const checkExistingSession = async () => {
    try {
      const stored = localStorage.getItem('healthcare_auth_session');
      if (stored) {
        const session = JSON.parse(stored);
        const user = mockUsers.find(u => u.id === session.userId);
        
        if (user && session.expiresAt > Date.now()) {
          dispatch({
            type: AUTH_ACTIONS.LOGIN_SUCCESS,
            payload: {
              user,
              permissions: user.permissions,
              sessionId: session.sessionId
            }
          });
        } else {
          localStorage.removeItem('healthcare_auth_session');
        }
      }
    } catch (error) {
      console.error('Error checking session:', error);
    } finally {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
    }
  };

  const login = async (email, password) => {
    try {
      dispatch({ type: AUTH_ACTIONS.LOGIN_START });

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const user = mockUsers.find(u => u.email === email && u.password === password);

      if (!user) {
        throw new Error('Invalid email or password');
      }

      if (user.status !== 'active') {
        throw new Error('Account is not active. Please contact support.');
      }

      // Create session
      const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const session = {
        userId: user.id,
        sessionId,
        expiresAt: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
        createdAt: Date.now()
      };

      localStorage.setItem('healthcare_auth_session', JSON.stringify(session));

      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: {
          user,
          permissions: user.permissions,
          sessionId
        }
      });

      return { success: true, user };
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: error.message
      });
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: AUTH_ACTIONS.LOGIN_START });

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Check if user already exists
      if (mockUsers.find(u => u.email === userData.email)) {
        throw new Error('User with this email already exists');
      }

      // Create new user
      const newUser = {
        id: mockUsers.length + 1,
        email: userData.email,
        password: userData.password,
        role: userData.role || 'patient',
        firstName: userData.firstName,
        lastName: userData.lastName,
        fullName: `${userData.firstName} ${userData.lastName}`,
        permissions: userData.role === 'patient' ? ['view_own_records', 'book_appointments'] : [],
        avatar: null,
        status: 'active',
        createdAt: new Date()
      };

      mockUsers.push(newUser);

      return { success: true, user: newUser };
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: error.message
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem('healthcare_auth_session');
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
      message.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      message.error('Error during logout');
    }
  };

  const updateLastActivity = () => {
    if (state.isAuthenticated) {
      dispatch({ type: AUTH_ACTIONS.UPDATE_LAST_ACTIVITY });
    }
  };

  const hasPermission = (permission) => {
    if (!state.isAuthenticated) return false;
    if (state.permissions.includes('all')) return true;
    return state.permissions.includes(permission);
  };

  const isRole = (role) => {
    return state.userRole === role;
  };

  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  const contextValue = {
    ...state,
    login,
    register,
    logout,
    updateLastActivity,
    hasPermission,
    isRole,
    clearError,
    // Helper functions
    isAdmin: () => isRole('admin'),
    isDoctor: () => isRole('doctor'),
    isPatient: () => isRole('patient'),
    canManageUsers: () => hasPermission('manage_users') || hasPermission('all'),
    canViewAllAppointments: () => hasPermission('view_all_appointments') || hasPermission('all'),
    canManageContent: () => hasPermission('manage_content') || hasPermission('all')
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}

export default AuthContext;