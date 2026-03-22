import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSessionContext } from '@/context/SessionContext';

// Composant pour protéger les routes et gérer les redirections
const RouteGuard = ({ children }) => {
  const { isAuthenticated, isLoading } = useSessionContext();
  const navigate = useNavigate();
  const location = useLocation();

  // Rediriger si non authentifié sur les routes protégées
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const protectedRoutes = ['/dashboard', '/profile', '/bookings', '/admin'];
      const isProtectedRoute = protectedRoutes.some(route => 
        location.pathname.startsWith(route)
      );

      if (isProtectedRoute) {
        navigate('/account', { 
          state: { from: location },
          replace: true 
        });
      }
    }
  }, [isAuthenticated, isLoading, location, navigate]);

  return <>{children}</>;
};

export default RouteGuard;
