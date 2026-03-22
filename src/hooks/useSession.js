import { useState, useEffect, useCallback } from 'react';
import { isAuthenticated, getUser, getToken, clearAuth, saveAuth, isTokenExpired } from '@/utils/authUtils';

// Hook pour gérer la session utilisateur
export const useSession = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Vérifier la session au montage
  useEffect(() => {
    checkSession();
  }, []);

  // Vérifier la session
  const checkSession = useCallback(() => {
    setIsLoading(true);
    
    try {
      const tokenExists = getToken();
      const userExists = getUser();
      const isValidToken = tokenExists && !isTokenExpired();
      
      if (tokenExists && userExists && isValidToken) {
        setToken(tokenExists);
        setUser(userExists);
        setIsAuthenticated(true);
      } else {
        // Nettoyer si session invalide
        if (isTokenExpired()) {
          console.log('Session expired, clearing auth');
        }
        clearSession();
      }
    } catch (error) {
      console.error('Error checking session:', error);
      clearSession();
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Démarrer une session
  const login = useCallback((userData, authToken) => {
    try {
      saveAuth(authToken, userData);
      setToken(authToken);
      setUser(userData);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.error('Error saving session:', error);
      return false;
    }
  }, []);

  // Terminer une session
  const logout = useCallback(() => {
    try {
      clearAuth();
      setToken(null);
      setUser(null);
      setIsAuthenticated(false);
      return true;
    } catch (error) {
      console.error('Error clearing session:', error);
      return false;
    }
  }, []);

  // Rafraîchir la session
  const refreshSession = useCallback(() => {
    return checkSession();
  }, [checkSession]);

  // Mettre à jour les données utilisateur
  const updateUser = useCallback((userData) => {
    try {
      const currentToken = getToken();
      if (currentToken) {
        saveAuth(currentToken, userData);
        setUser(userData);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating user data:', error);
      return false;
    }
  }, []);

  // Vérifier si la session est active
  const isActive = useCallback(() => {
    return isAuthenticated && !isTokenExpired();
  }, [isAuthenticated]);

  // Nettoyer la session (interne)
  const clearSession = useCallback(() => {
    clearAuth();
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  // Auto-logout si token expiré
  useEffect(() => {
    if (isAuthenticated && token) {
      const checkInterval = setInterval(() => {
        if (isTokenExpired()) {
          console.log('Token expired, auto-logout');
          logout();
        }
      }, 60000); // Vérifier chaque minute

      return () => clearInterval(checkInterval);
    }
  }, [isAuthenticated, token, logout]);

  return {
    // État
    user,
    token,
    isLoading,
    isAuthenticated,
    
    // Actions
    login,
    logout,
    refreshSession,
    updateUser,
    checkSession,
    isActive,
    
    // Utilitaires
    clearSession,
  };
};

export default useSession;
