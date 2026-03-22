// API Service pour Madagascar Travel Agency
import { buildApiUrl, handleHttpError, fetchWithTimeout, API_CONFIG } from '@/config/api';

class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  removeToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async request(endpoint, options = {}) {
    const url = buildApiUrl(endpoint);
    const config = {
      headers: {
        ...API_CONFIG.DEFAULT_HEADERS,
        ...options.headers,
      },
      ...options,
    };

    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`;
    }

    try {
      const response = await fetchWithTimeout(url, config);
      const data = await response.json();

      if (!response.ok) {
        const error = handleHttpError({ response, data });
        throw new Error(error.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async register(userData) {
    return this.request(API_CONFIG.ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    const data = await this.request(API_CONFIG.ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (data.token) {
      this.setToken(data.token);
    }
    
    return data;
  }

  async logout() {
    try {
      // Informer le serveur de la déconnexion (si endpoint disponible)
      if (this.token) {
        await this.request('/auth/logout', {
          method: 'POST',
        });
      }
    } catch (error) {
      console.warn('Server logout failed:', error);
    } finally {
      // Nettoyer le token localement
      this.removeToken();
    }
  }

  // Circuits endpoints
  async getCircuits(params = {}) {
    const endpoint = params.search 
      ? API_CONFIG.ENDPOINTS.CIRCUITS.SEARCH
      : API_CONFIG.ENDPOINTS.CIRCUITS.LIST;
    
    return this.request(endpoint, {
      method: 'GET',
    });
  }

  async getCircuit(id) {
    return this.request(API_CONFIG.ENDPOINTS.CIRCUITS.GET, { params: { id } });
  }

  async createCircuit(circuitData) {
    return this.request(API_CONFIG.ENDPOINTS.CIRCUITS.CREATE, {
      method: 'POST',
      body: JSON.stringify(circuitData),
    });
  }

  async updateCircuit(id, circuitData) {
    return this.request(API_CONFIG.ENDPOINTS.CIRCUITS.UPDATE, { 
      params: { id },
      method: 'PUT',
      body: JSON.stringify(circuitData),
    });
  }

  async deleteCircuit(id) {
    return this.request(API_CONFIG.ENDPOINTS.CIRCUITS.DELETE, { 
      params: { id },
      method: 'DELETE',
    });
  }

  // Bookings endpoints
  async getBookings() {
    return this.request(API_CONFIG.ENDPOINTS.BOOKINGS.LIST);
  }

  async getBooking(id) {
    return this.request(API_CONFIG.ENDPOINTS.BOOKINGS.GET, { params: { id } });
  }

  async createBooking(bookingData) {
    return this.request(API_CONFIG.ENDPOINTS.BOOKINGS.CREATE, {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  }

  async updateBooking(id, bookingData) {
    return this.request(API_CONFIG.ENDPOINTS.BOOKINGS.UPDATE, { 
      params: { id },
      method: 'PUT',
      body: JSON.stringify(bookingData),
    });
  }

  async updateBookingStatus(id, status) {
    return this.request(API_CONFIG.ENDPOINTS.BOOKINGS.UPDATE_STATUS, { 
      params: { id },
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteBooking(id) {
    return this.request(API_CONFIG.ENDPOINTS.BOOKINGS.DELETE, { 
      params: { id },
      method: 'DELETE',
    });
  }

  // Participants endpoints
  async getBookingParticipants(bookingId) {
    return this.request(API_CONFIG.ENDPOINTS.PARTICIPANTS.LIST, { 
      params: { id: bookingId } 
    });
  }

  async addParticipant(bookingId, participantData) {
    return this.request(API_CONFIG.ENDPOINTS.PARTICIPANTS.ADD, { 
      params: { id: bookingId },
      method: 'POST',
      body: JSON.stringify(participantData),
    });
  }

  async updateParticipant(bookingId, participantId, participantData) {
    return this.request(API_CONFIG.ENDPOINTS.PARTICIPANTS.UPDATE, { 
      params: { id: bookingId, participantId },
      method: 'PUT',
      body: JSON.stringify(participantData),
    });
  }

  async deleteParticipant(bookingId, participantId) {
    return this.request(API_CONFIG.ENDPOINTS.PARTICIPANTS.DELETE, { 
      params: { id: bookingId, participantId },
      method: 'DELETE',
    });
  }

  // Contact endpoints
  async sendContactMessage(messageData) {
    return this.request(API_CONFIG.ENDPOINTS.CONTACT.SEND, {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  }

  async getContactMessages() {
    return this.request(API_CONFIG.ENDPOINTS.CONTACT.LIST);
  }

  async getContactMessage(id) {
    return this.request(API_CONFIG.ENDPOINTS.CONTACT.GET, { params: { id } });
  }

  async respondToContact(id, responseData) {
    return this.request(API_CONFIG.ENDPOINTS.CONTACT.RESPONSE, { 
      params: { id },
      method: 'POST',
      body: JSON.stringify(responseData),
    });
  }

  // User profile endpoints
  async getUserProfile() {
    return this.request(API_CONFIG.ENDPOINTS.USERS.PROFILE);
  }

  async updateUserProfile(profileData) {
    return this.request(API_CONFIG.ENDPOINTS.USERS.UPDATE, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  async changePassword(passwordData) {
    return this.request(API_CONFIG.ENDPOINTS.USERS.CHANGE_PASSWORD, {
      method: 'POST',
      body: JSON.stringify(passwordData),
    });
  }

  async getUserBookings() {
    return this.request(API_CONFIG.ENDPOINTS.USERS.BOOKINGS);
  }

  async getUserWishlist() {
    return this.request(API_CONFIG.ENDPOINTS.USERS.WISHLIST);
  }

  // Notifications endpoints
  async getNotifications() {
    return this.request(API_CONFIG.ENDPOINTS.NOTIFICATIONS.LIST);
  }

  async markNotificationAsRead(id) {
    return this.request(API_CONFIG.ENDPOINTS.NOTIFICATIONS.MARK_READ, { 
      params: { id },
      method: 'POST',
    });
  }

  async markAllNotificationsAsRead() {
    return this.request(API_CONFIG.ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ, {
      method: 'POST',
    });
  }

  // Reviews endpoints
  async getReviews() {
    return this.request(API_CONFIG.ENDPOINTS.REVIEWS.LIST);
  }

  async createReview(reviewData) {
    return this.request(API_CONFIG.ENDPOINTS.REVIEWS.CREATE, {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  }

  async updateReview(id, reviewData) {
    return this.request(API_CONFIG.ENDPOINTS.REVIEWS.UPDATE, { 
      params: { id },
      method: 'PUT',
      body: JSON.stringify(reviewData),
    });
  }

  async deleteReview(id) {
    return this.request(API_CONFIG.ENDPOINTS.REVIEWS.DELETE, { 
      params: { id },
      method: 'DELETE',
    });
  }

  // FAQ endpoints
  async getFAQ() {
    return this.request(API_CONFIG.ENDPOINTS.FAQ.LIST);
  }

  async getFAQItem(id) {
    return this.request(API_CONFIG.ENDPOINTS.FAQ.GET, { params: { id } });
  }

  // Settings endpoints
  async getPublicSettings() {
    return this.request(API_CONFIG.ENDPOINTS.SETTINGS.PUBLIC);
  }

  async getAdminSettings() {
    return this.request(API_CONFIG.ENDPOINTS.SETTINGS.ADMIN);
  }

  async updateAdminSettings(settingsData) {
    return this.request(API_CONFIG.ENDPOINTS.SETTINGS.ADMIN, {
      method: 'PUT',
      body: JSON.stringify(settingsData),
    });
  }

  // Upload endpoints
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);

    return this.request(API_CONFIG.ENDPOINTS.UPLOAD.IMAGE, {
      method: 'POST',
      body: formData,
      headers: {}, // Laisser fetch définir le Content-Type pour FormData
    });
  }

  async uploadDocument(file) {
    const formData = new FormData();
    formData.append('document', file);

    return this.request(API_CONFIG.ENDPOINTS.UPLOAD.DOCUMENT, {
      method: 'POST',
      body: formData,
      headers: {}, // Laisser fetch définir le Content-Type pour FormData
    });
  }

  // Helper methods
  async searchCircuits(query) {
    return this.request(API_CONFIG.ENDPOINTS.CIRCUITS.SEARCH, {
      method: 'POST',
      body: JSON.stringify({ query }),
    });
  }

  async checkAuth() {
    try {
      return await this.getUserProfile();
    } catch (error) {
      this.removeToken();
      throw error;
    }
  }

  isAuthenticated() {
    return !!this.token;
  }

  // Méthode utilitaire pour les requêtes avec retry
  async requestWithRetry(endpoint, options = {}, maxRetries = 3) {
    let lastError;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await this.request(endpoint, options);
      } catch (error) {
        lastError = error;
        
        // Si c'est une erreur d'authentification, ne pas réessayer
        if (error.message.includes(API_CONFIG.ERROR_MESSAGES.AUTH_ERROR)) {
          throw error;
        }
        
        // Attendre avant de réessayer (exponential backoff)
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        }
      }
    }
    
    throw lastError;
  }
}

export default new ApiService();
