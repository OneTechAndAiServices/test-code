'use client'

import { createContext, useContext, useReducer, useEffect } from 'react'
import { ConfigProvider, theme, App } from 'antd'
import { getCookie, setCookie } from 'cookies-next'

// Application Context
const AppContext = createContext()

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  userRole: null, // 'admin' | 'doctor' | null
  currentDoctorId: null,
  cookiesAccepted: null,
  theme: 'light',
  loading: false,
  error: null,
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        loading: false,
        error: null,
      }
    case 'SET_USER_ROLE':
      return { ...state, userRole: action.payload }
    case 'SET_CURRENT_DOCTOR':
      return { ...state, currentDoctorId: action.payload }
    case 'SET_COOKIES_ACCEPTED':
      return { ...state, cookiesAccepted: action.payload }
    case 'SET_THEME':
      return { ...state, theme: action.payload }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        userRole: null,
        currentDoctorId: null,
        loading: false,
        error: null,
      }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

// Provider component
export function Providers({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Check for stored authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = getCookie('auth-token')
        if (token) {
          // Verify token with API
          const response = await fetch('/api/auth/verify', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          
          if (response.ok) {
            const userData = await response.json()
            dispatch({ type: 'SET_USER', payload: userData.user })
            dispatch({ type: 'SET_USER_ROLE', payload: userData.role })
            if (userData.role === 'doctor') {
              dispatch({ type: 'SET_CURRENT_DOCTOR', payload: userData.doctorId })
            }
          } else {
            // Invalid token, remove it
            setCookie('auth-token', '', { maxAge: -1 })
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      }
    }

    checkAuth()

    // Check cookie consent
    const cookieConsent = getCookie('cookie-consent')
    if (cookieConsent !== undefined) {
      dispatch({ type: 'SET_COOKIES_ACCEPTED', payload: cookieConsent === 'true' })
    }

    // Check theme preference
    const savedTheme = getCookie('theme') || 'light'
    dispatch({ type: 'SET_THEME', payload: savedTheme })
  }, [])

  // Auth functions
  const login = async (credentials, role = 'admin') => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...credentials, role }),
      })

      const data = await response.json()

      if (response.ok) {
        setCookie('auth-token', data.token, { maxAge: 60 * 60 * 24 * 7 }) // 7 days
        dispatch({ type: 'SET_USER', payload: data.user })
        dispatch({ type: 'SET_USER_ROLE', payload: role })
        
        if (role === 'doctor') {
          dispatch({ type: 'SET_CURRENT_DOCTOR', payload: data.doctorId })
        }
        
        return { success: true }
      } else {
        dispatch({ type: 'SET_ERROR', payload: data.message })
        return { success: false, error: data.message }
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Login failed' })
      return { success: false, error: 'Login failed' }
    }
  }

  const logout = () => {
    setCookie('auth-token', '', { maxAge: -1 })
    dispatch({ type: 'LOGOUT' })
  }

  const acceptCookies = (accepted) => {
    setCookie('cookie-consent', accepted.toString(), { maxAge: 60 * 60 * 24 * 365 }) // 1 year
    dispatch({ type: 'SET_COOKIES_ACCEPTED', payload: accepted })
  }

  const toggleTheme = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light'
    setCookie('theme', newTheme, { maxAge: 60 * 60 * 24 * 365 }) // 1 year
    dispatch({ type: 'SET_THEME', payload: newTheme })
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const contextValue = {
    ...state,
    login,
    logout,
    acceptCookies,
    toggleTheme,
    clearError,
  }

  // Ant Design theme configuration
  const antdTheme = {
    algorithm: state.theme === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: '#1890ff',
      borderRadius: 6,
      colorBgContainer: state.theme === 'dark' ? '#141414' : '#ffffff',
      colorText: state.theme === 'dark' ? '#ffffff' : '#000000',
      colorBgBase: state.theme === 'dark' ? '#141414' : '#ffffff',
    },
    components: {
      Layout: {
        bodyBg: state.theme === 'dark' ? '#141414' : '#ffffff',
        siderBg: state.theme === 'dark' ? '#1f1f1f' : '#f0f2f5',
      },
      Menu: {
        darkItemBg: state.theme === 'dark' ? '#1f1f1f' : '#001529',
        darkSubMenuItemBg: state.theme === 'dark' ? '#1f1f1f' : '#000c17',
      }
    }
  }

  return (
    <AppContext.Provider value={contextValue}>
      <ConfigProvider theme={antdTheme}>
        <App>
          <div className={state.theme === 'dark' ? 'dark' : ''}>
            {children}
          </div>
        </App>
      </ConfigProvider>
    </AppContext.Provider>
  )
}