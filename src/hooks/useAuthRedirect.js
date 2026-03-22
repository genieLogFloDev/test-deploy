// Hook pour gérer la redirection après authentification
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const useAuthRedirect = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuthAndRedirect = () => {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      
      if (token && user) {
        try {
          const userData = JSON.parse(user);
          
          // Si l'utilisateur est déjà connecté et n'est pas sur la page d'authentification
          if (!location.pathname.includes('/account') && !location.pathname.includes('/auth')) {
            // Rediriger selon le rôle de l'utilisateur
            let redirectPath = '/dashboard'; // Par défaut pour les clients
            
            if (userData.role === 'admin') {
              redirectPath = '/admin'; // Dashboard admin
            } else if (userData.role === 'guide' || userData.role === 'driver') {
              redirectPath = '/dashboard'; // Dashboard employé
            }
            
            const from = location.state?.from?.pathname || redirectPath;
            navigate(from, { replace: true });
          }
        } catch (error) {
          console.error('Error parsing user data:', error);
          // Nettoyer les données corrompues
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      
      setIsChecking(false);
    };

    checkAuthAndRedirect();
  }, [navigate, location]);

  return { isChecking };
};

export const useRoleBasedRedirect = () => {
  const navigate = useNavigate();
  
  const redirectToDashboard = (user) => {
    if (user.role === 'admin') {
      navigate('/admin');
    } else if (user.role === 'guide' || user.role === 'driver') {
      navigate('/dashboard');
    } else {
      navigate('/dashboard'); // Client par défaut
    }
  };
  
  return { redirectToDashboard };
};

// Hook pour protéger les routes qui nécessitent une authentification
export const useProtectedRoute = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
      try {
        const userData = JSON.parse(user);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsAuthenticated(false);
      }
    } else {
      setIsAuthenticated(false);
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Rediriger vers la page de connexion avec l'URL actuelle comme destination
      navigate('/account', { 
        state: { from: location } 
      });
    }
  }, [isLoading, isAuthenticated, navigate, location]);

  return { isAuthenticated, isLoading };
};

// Hook pour gérer la déconnexion
export const useLogout = () => {
  const navigate = useNavigate();

  const logout = () => {
    // Nettoyer le localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Rediriger vers la page d'accueil ou de connexion
    navigate('/account');
  };

  return { logout };
};

export default {
  useAuthRedirect,
  useProtectedRoute,
  useLogout,
};
