import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useSession } from '@/hooks/useSession';

// Actions pour le reducer
const SESSION_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_ERROR: 'LOGIN_ERROR',
  LOGOUT: 'LOGOUT',
  UPDATE_USER: 'UPDATE_USER',
  CLEAR_ERROR: 'CLEAR_ERROR',
  CHECK_SESSION: 'CHECK_SESSION',
};

// État initial
const initialState = {
  user: null,
  token: null,
  isLoading: true,
  isAuthenticated: false,
  error: null,
  lastActivity: null,
};

// Reducer pour gérer les états de session
const sessionReducer = (state, action) => {
  switch (action.type) {
    case SESSION_ACTIONS.LOGIN_START:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case SESSION_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        lastActivity: new Date().toISOString(),
      };

    case SESSION_ACTIONS.LOGIN_ERROR:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload.error,
        lastActivity: null,
      };

    case SESSION_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        lastActivity: null,
      };

    case SESSION_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: action.payload.user,
        lastActivity: new Date().toISOString(),
      };

    case SESSION_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case SESSION_ACTIONS.CHECK_SESSION:
      return {
        ...state,
        isLoading: false,
        ...action.payload,
      };

    default:
      return state;
  }
};

// Context
const SessionContext = createContext();

// Provider
export const SessionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(sessionReducer, initialState);
  const sessionHook = useSession();

  // Synchroniser avec le hook useSession
  useEffect(() => {
    if (!sessionHook.isLoading) {
      dispatch({
        type: SESSION_ACTIONS.CHECK_SESSION,
        payload: {
          user: sessionHook.user,
          token: sessionHook.token,
          isAuthenticated: sessionHook.isAuthenticated,
        },
      });
    }
  }, [sessionHook.isLoading, sessionHook.user, sessionHook.token, sessionHook.isAuthenticated]);

  // Login
  const login = async (credentials) => {
    dispatch({ type: SESSION_ACTIONS.LOGIN_START });
    
    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const result = await response.json();

      if (response.ok) {
        const success = sessionHook.login(result.user, result.token);
        
        if (success) {
          dispatch({
            type: SESSION_ACTIONS.LOGIN_SUCCESS,
            payload: { user: result.user, token: result.token },
          });
          return { success: true, user: result.user };
        } else {
          throw new Error('Failed to save session');
        }
      } else {
        throw new Error(result.error || 'Login failed');
      }
    } catch (error) {
      dispatch({
        type: SESSION_ACTIONS.LOGIN_ERROR,
        payload: { error: error.message },
      });
      return { success: false, error: error.message };
    }
  };

  // Register
  const register = async (userData) => {
    dispatch({ type: SESSION_ACTIONS.LOGIN_START });
    
    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      const result = await response.json();

      if (response.ok) {
        const success = sessionHook.login(result.user, result.token);
        
        if (success) {
          dispatch({
            type: SESSION_ACTIONS.LOGIN_SUCCESS,
            payload: { user: result.user, token: result.token },
          });
          return { success: true, user: result.user };
        } else {
          throw new Error('Failed to save session');
        }
      } else {
        throw new Error(result.error || 'Registration failed');
      }
    } catch (error) {
      dispatch({
        type: SESSION_ACTIONS.LOGIN_ERROR,
        payload: { error: error.message },
      });
      return { success: false, error: error.message };
    }
  };

  // Logout
  const logout = () => {
    sessionHook.logout();
    dispatch({ type: SESSION_ACTIONS.LOGOUT });
  };

  // Update user
  const updateUser = (userData) => {
    const success = sessionHook.updateUser(userData);
    
    if (success) {
      dispatch({
        type: SESSION_ACTIONS.UPDATE_USER,
        payload: { user: userData },
      });
    }
    
    return success;
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: SESSION_ACTIONS.CLEAR_ERROR });
  };

  // Rafraîchir la session
  const refreshSession = () => {
    sessionHook.refreshSession();
  };

  // Valeur du contexte
  const value = {
    // État
    ...state,
    
    // Actions
    login,
    register,
    logout,
    updateUser,
    clearError,
    refreshSession,
    
    // Utilitaires
    isActive: sessionHook.isActive,
    checkSession: sessionHook.checkSession,
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
};

// Hook pour utiliser le contexte
export const useSessionContext = () => {
  const context = useContext(SessionContext);
  
  if (!context) {
    throw new Error('useSessionContext must be used within a SessionProvider');
  }
  
  return context;
};

export default SessionContext;
