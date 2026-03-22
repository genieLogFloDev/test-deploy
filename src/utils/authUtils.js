// Utilitaires pour l'authentification

// Vérifier si l'utilisateur est authentifié
export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};

// Obtenir les informations de l'utilisateur
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  }
  return null;
};

// Obtenir le token JWT
export const getToken = () => {
  return localStorage.getItem('token');
};

// Vérifier si l'utilisateur est admin
export const isAdmin = () => {
  const user = getUser();
  return user?.role === 'admin';
};

// Vérifier si le token est expiré (basique)
export const isTokenExpired = () => {
  const token = getToken();
  if (!token) return true;
  
  try {
    // Décoder le payload JWT (sans vérifier la signature)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    
    // Ajouter une marge de 5 minutes
    return payload.exp < currentTime - 300;
  } catch (error) {
    console.error('Error decoding token:', error);
    return true;
  }
};

// Nettoyer l'authentification
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Sauvegarder les données d'authentification
export const saveAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// Rediriger après authentification
export const redirectAfterAuth = (redirectTo = '/dashboard') => {
  const from = new URLSearchParams(window.location.search).get('from');
  const targetUrl = from || redirectTo;
  
  if (window.location.pathname !== targetUrl) {
    window.location.href = targetUrl;
  }
};

// Gérer les erreurs d'authentification
export const handleAuthError = (error) => {
  console.error('Authentication error:', error);
  
  // Messages d'erreur spécifiques
  const errorMessages = {
    'Invalid credentials': 'Email ou mot de passe incorrect',
    'User not found': 'Aucun compte trouvé avec cet email',
    'User already exists': 'Un compte existe déjà avec cet email',
    'Invalid token': 'Session expirée, veuillez vous reconnecter',
    'Token expired': 'Session expirée, veuillez vous reconnecter',
    'Network error': 'Erreur de connexion, vérifiez votre internet',
    'Server error': 'Erreur serveur, veuillez réessayer plus tard',
  };
  
  return errorMessages[error] || 'Une erreur est survenue, veuillez réessayer';
};

// Valider le format de l'email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Valider la force du mot de passe
export const validatePassword = (password) => {
  const minLength = 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const strength = {
    length: password.length >= minLength,
    uppercase: hasUpperCase,
    lowercase: hasLowerCase,
    numbers: hasNumbers,
    special: hasSpecialChar,
  };
  
  const score = Object.values(strength).filter(Boolean).length;
  
  return {
    strength,
    score,
    isValid: password.length >= minLength,
    message: password.length < minLength 
      ? 'Le mot de passe doit contenir au moins 6 caractères'
      : score < 3 
      ? 'Mot de passe faible'
      : score < 4 
      ? 'Mot de passe moyen'
      : 'Mot de passe fort',
  };
};

// Créer un message de bienvenue personnalisé
export const getWelcomeMessage = (user) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';
  
  if (user?.first_name) {
    return `${greeting} ${user.first_name} !`;
  }
  
  return `${greeting} !`;
};

// Formater le nom complet
export const getFullName = (user) => {
  if (!user) return '';
  
  if (user.first_name && user.last_name) {
    return `${user.first_name} ${user.last_name}`;
  }
  
  if (user.full_name) {
    return user.full_name;
  }
  
  if (user.email) {
    return user.email.split('@')[0];
  }
  
  return 'Utilisateur';
};

// Obtenir les initiales de l'utilisateur
export const getUserInitials = (user) => {
  if (!user) return 'U';
  
  if (user.first_name && user.last_name) {
    return `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();
  }
  
  if (user.full_name) {
    const names = user.full_name.split(' ');
    return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
  
  if (user.email) {
    return user.email[0].toUpperCase();
  }
  
  return 'U';
};

// Vérifier si l'email est déjà utilisé (simulation)
export const checkEmailExists = async (email) => {
  // En production, ceci serait un appel API
  // Pour l'instant, on simule avec un délai
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const existingEmails = ['admin@madagascartravel.mg', 'test@example.com'];
  return existingEmails.includes(email.toLowerCase());
};

// Générer un token de réinitialisation de mot de passe
export const generateResetToken = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
};

// Envoyer un email de réinitialisation (simulation)
export const sendResetEmail = async (email, token) => {
  // En production, ceci enverrait un vrai email
  console.log(`Reset token for ${email}: ${token}`);
  
  // Simulation d'envoi d'email
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  return {
    success: true,
    message: 'Un email de réinitialisation a été envoyé',
  };
};

export default {
  isAuthenticated,
  getUser,
  getToken,
  isAdmin,
  isTokenExpired,
  clearAuth,
  saveAuth,
  redirectAfterAuth,
  handleAuthError,
  validateEmail,
  validatePassword,
  getWelcomeMessage,
  getFullName,
  getUserInitials,
  checkEmailExists,
  generateResetToken,
  sendResetEmail,
};
