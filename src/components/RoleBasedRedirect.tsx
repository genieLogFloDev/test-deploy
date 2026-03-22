import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSessionContext } from '@/context/SessionContext';

// Composant pour gérer les redirections basées sur le rôle
const RoleBasedRedirect = ({ children }) => {
  const { user, isAuthenticated, isLoading } = useSessionContext();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Vérifier si l'utilisateur est authentifié et sur une page d'authentification
    if (isAuthenticated && user && !isLoading) {
      const isAuthPage = location.pathname === '/account' || location.pathname === '/auth';
      
      if (isAuthPage) {
        // Rediriger selon le rôle
        let redirectPath = '/dashboard'; // Par défaut pour les clients
        
        if (user.role === 'admin') {
          redirectPath = '/admin';
        } else if (user.role === 'guide' || user.role === 'driver') {
          redirectPath = '/dashboard';
        }
        
        console.log(`🔄 Redirecting ${user.role} to ${redirectPath}`);
        navigate(redirectPath, { replace: true });
      }
    }
  }, [isAuthenticated, user, isLoading, navigate, location]);

  return <>{children}</>;
};

export default RoleBasedRedirect;
