// Hook React pour l'API - Gestion centralisée des appels API
import { useState, useEffect, useCallback } from 'react';
import apiService from '@/services/api';

// Hook générique pour les requêtes API
export const useApi = (endpoint, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastFetched, setLastFetched] = useState(null);

  const execute = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiService.request(endpoint, { ...options, ...params });
      setData(result);
      setLastFetched(new Date());
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint, options]);

  useEffect(() => {
    if (options.immediate) {
      execute();
    }
  }, [execute, options.immediate]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
    setLastFetched(null);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
    lastFetched,
  };
};

// Hook pour les circuits
export const useCircuits = () => {
  const [circuits, setCircuits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCircuits = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getCircuits(params);
      setCircuits(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCircuit = useCallback(async (circuitData) => {
    try {
      const newCircuit = await apiService.createCircuit(circuitData);
      setCircuits(prev => [...prev, newCircuit]);
      return newCircuit;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const updateCircuit = useCallback(async (id, circuitData) => {
    try {
      const updatedCircuit = await apiService.updateCircuit(id, circuitData);
      setCircuits(prev => prev.map(c => c.id === id ? updatedCircuit : c));
      return updatedCircuit;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const deleteCircuit = useCallback(async (id) => {
    try {
      await apiService.deleteCircuit(id);
      setCircuits(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const searchCircuits = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.searchCircuits(query);
      setCircuits(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    circuits,
    loading,
    error,
    fetchCircuits,
    createCircuit,
    updateCircuit,
    deleteCircuit,
    searchCircuits,
  };
};

// Hook pour les réservations
export const useBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getBookings();
      setBookings(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createBooking = useCallback(async (bookingData) => {
    try {
      const newBooking = await apiService.createBooking(bookingData);
      setBookings(prev => [...prev, newBooking]);
      return newBooking;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const updateBookingStatus = useCallback(async (id, status) => {
    try {
      const updatedBooking = await apiService.updateBookingStatus(id, status);
      setBookings(prev => prev.map(b => b.id === id ? updatedBooking : b));
      return updatedBooking;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const deleteBooking = useCallback(async (id) => {
    try {
      await apiService.deleteBooking(id);
      setBookings(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    bookings,
    loading,
    error,
    fetchBookings,
    createBooking,
    updateBookingStatus,
    deleteBooking,
  };
};

// Hook pour l'authentification
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      
      try {
        const userData = await apiService.checkAuth();
        setUser(userData);
        setIsAuthenticated(true);
      } catch (err) {
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    if (apiService.isAuthenticated()) {
      checkAuth();
    }
  }, []);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    setError(null);
    
    try {
      const userData = await apiService.login(credentials);
      setUser(userData.user);
      setIsAuthenticated(true);
      return userData;
    } catch (err) {
      setError(err.message);
      setIsAuthenticated(false);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.register(userData);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    apiService.logout();
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  }, []);

  return {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
  };
};

// Hook pour les messages de contact
export const useContact = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (messageData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.sendContactMessage(messageData);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getContactMessages();
      setMessages(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    messages,
    loading,
    error,
    sendMessage,
    fetchMessages,
  };
};

// Hook pour le profil utilisateur
export const useUserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getUserProfile();
      setProfile(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    setLoading(true);
    setError(null);
    
    try {
      const updatedProfile = await apiService.updateUserProfile(profileData);
      setProfile(updatedProfile);
      return updatedProfile;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const changePassword = useCallback(async (passwordData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.changePassword(passwordData);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    profile,
    loading,
    error,
    fetchProfile,
    updateProfile,
    changePassword,
  };
};

// Hook pour les notifications
export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getNotifications();
      setNotifications(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (id) => {
    try {
      await apiService.markNotificationAsRead(id);
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, is_read: true } : n)
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      await apiService.markAllNotificationsAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return {
    notifications,
    loading,
    error,
    unreadCount,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
  };
};

// Hook pour les reviews
export const useReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await apiService.getReviews();
      setReviews(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createReview = useCallback(async (reviewData) => {
    setLoading(true);
    setError(null);
    
    try {
      const newReview = await apiService.createReview(reviewData);
      setReviews(prev => [...prev, newReview]);
      return newReview;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    reviews,
    loading,
    error,
    fetchReviews,
    createReview,
  };
};

// Hook pour les uploads
export const useUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const uploadImage = useCallback(async (file) => {
    setUploading(true);
    setError(null);
    
    try {
      const result = await apiService.uploadImage(file);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setUploading(false);
    }
  }, []);

  const uploadDocument = useCallback(async (file) => {
    setUploading(true);
    setError(null);
    
    try {
      const result = await apiService.uploadDocument(file);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setUploading(false);
    }
  }, []);

  return {
    uploading,
    error,
    uploadImage,
    uploadDocument,
  };
};

export default {
  useApi,
  useCircuits,
  useBookings,
  useAuth,
  useContact,
  useUserProfile,
  useNotifications,
  useReviews,
  useUpload,
};
