// Configuration API pour Madagascar Travel Agency
// Ce fichier centralise toute la configuration de l'API

export const API_CONFIG = {
  // URL de base de l'API
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://votre-domaine.com/api' 
    : 'http://localhost:3001/api',
  
  // Timeout des requêtes (en millisecondes)
  TIMEOUT: 10000,
  
  // Configuration des headers par défaut
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
  
  // Endpoints
  ENDPOINTS: {
    // Authentification
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      REFRESH: '/auth/refresh',
      LOGOUT: '/auth/logout',
    },
    
    // Circuits
    CIRCUITS: {
      LIST: '/circuits',
      GET: '/circuits/:id',
      CREATE: '/circuits',
      UPDATE: '/circuits/:id',
      DELETE: '/circuits/:id',
      SEARCH: '/circuits/search',
    },
    
    // Réservations
    BOOKINGS: {
      LIST: '/bookings',
      GET: '/bookings/:id',
      CREATE: '/bookings',
      UPDATE: '/bookings/:id',
      UPDATE_STATUS: '/bookings/:id/status',
      DELETE: '/bookings/:id',
    },
    
    // Participants
    PARTICIPANTS: {
      LIST: '/bookings/:id/participants',
      ADD: '/bookings/:id/participants',
      UPDATE: '/bookings/:id/participants/:participantId',
      DELETE: '/bookings/:id/participants/:participantId',
    },
    
    // Contact
    CONTACT: {
      SEND: '/contact',
      LIST: '/contact',
      GET: '/contact/:id',
      RESPONSE: '/contact/:id/response',
    },
    
    // Utilisateurs
    USERS: {
      PROFILE: '/users/profile',
      UPDATE: '/users/profile',
      CHANGE_PASSWORD: '/users/change-password',
      BOOKINGS: '/users/bookings',
      WISHLIST: '/users/wishlist',
    },
    
    // Notifications
    NOTIFICATIONS: {
      LIST: '/notifications',
      MARK_READ: '/notifications/:id/read',
      MARK_ALL_READ: '/notifications/read-all',
    },
    
    // Reviews
    REVIEWS: {
      LIST: '/reviews',
      CREATE: '/reviews',
      UPDATE: '/reviews/:id',
      DELETE: '/reviews/:id',
    },
    
    // FAQ
    FAQ: {
      LIST: '/faq',
      GET: '/faq/:id',
    },
    
    // Settings
    SETTINGS: {
      PUBLIC: '/settings/public',
      ADMIN: '/settings/admin',
    },
    
    // Upload
    UPLOAD: {
      IMAGE: '/upload/image',
      DOCUMENT: '/upload/document',
    },
  },
  
  // Messages d'erreur
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'Erreur de connexion au serveur',
    TIMEOUT_ERROR: 'Le serveur met trop temps à répondre',
    AUTH_ERROR: 'Erreur d\'authentification',
    PERMISSION_ERROR: 'Permission refusée',
    NOT_FOUND: 'Ressource non trouvée',
    SERVER_ERROR: 'Erreur interne du serveur',
    VALIDATION_ERROR: 'Erreur de validation des données',
    UNKNOWN_ERROR: 'Erreur inconnue',
  },
  
  // Codes HTTP
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
  },
};

// Helper pour construire les URLs d'API
export const buildApiUrl = (endpoint, params = {}) => {
  let url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  // Remplacer les paramètres dans l'URL (ex: /circuits/:id)
  Object.keys(params).forEach(key => {
    url = url.replace(`:${key}`, params[key]);
  });
  
  return url;
};

// Helper pour gérer les erreurs HTTP
export const handleHttpError = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    
    switch (status) {
      case API_CONFIG.HTTP_STATUS.UNAUTHORIZED:
        return { error: API_CONFIG.ERROR_MESSAGES.AUTH_ERROR, status, data };
      case API_CONFIG.HTTP_STATUS.FORBIDDEN:
        return { error: API_CONFIG.ERROR_MESSAGES.PERMISSION_ERROR, status, data };
      case API_CONFIG.HTTP_STATUS.NOT_FOUND:
        return { error: API_CONFIG.ERROR_MESSAGES.NOT_FOUND, status, data };
      case API_CONFIG.HTTP_STATUS.UNPROCESSABLE_ENTITY:
        return { error: API_CONFIG.ERROR_MESSAGES.VALIDATION_ERROR, status, data };
      case API_CONFIG.HTTP_STATUS.TOO_MANY_REQUESTS:
        return { error: 'Trop de requêtes, veuillez réessayer plus tard', status, data };
      case API_CONFIG.HTTP_STATUS.INTERNAL_SERVER_ERROR:
        return { error: API_CONFIG.ERROR_MESSAGES.SERVER_ERROR, status, data };
      default:
        return { error: data?.message || API_CONFIG.ERROR_MESSAGES.UNKNOWN_ERROR, status, data };
    }
  } else if (error.request) {
    return { error: API_CONFIG.ERROR_MESSAGES.NETWORK_ERROR, status: null };
  } else {
    return { error: API_CONFIG.ERROR_MESSAGES.UNKNOWN_ERROR, status: null };
  }
};

// Helper pour vérifier si une réponse est réussie
export const isSuccessStatus = (status) => {
  return status >= 200 && status < 300;
};

// Configuration du client fetch avec timeout
export const fetchWithTimeout = (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
  
  const fetchOptions = {
    ...options,
    signal: controller.signal,
  };
  
  return fetch(url, fetchOptions).finally(() => {
    clearTimeout(timeoutId);
  });
};

export default API_CONFIG;
