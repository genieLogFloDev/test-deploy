import React, { useEffect } from 'react';
import { useSessionContext } from '@/context/SessionContext';

// Composant pour gérer la session globalement
const SessionManager = ({ children }) => {
  const { isAuthenticated, isLoading, logout, isActive } = useSessionContext();

  // Auto-logout si inactivité
  useEffect(() => {
    if (isAuthenticated) {
      let inactivityTimer;
      let warningTimer;

      const resetTimers = () => {
        clearTimeout(inactivityTimer);
        clearTimeout(warningTimer);
        
        // Warning après 10 minutes d'inactivité
        warningTimer = setTimeout(() => {
          const shouldStayLoggedIn = window.confirm(
            'Vous allez être déconnecté dans 2 minutes en raison d\'inactivité. Voulez-vous rester connecté ?'
          );
          
          if (!shouldStayLoggedIn) {
            logout();
            // Redirection vers la page de compte
            window.location.href = '/account';
          } else {
            resetTimers(); // Redémarrer les timers
          }
        }, 10 * 60 * 1000); // 10 minutes

        // Logout après 12 minutes d'inactivité
        inactivityTimer = setTimeout(() => {
          alert('Vous avez été déconnecté en raison d\'inactivité.');
          logout();
          window.location.href = '/account';
        }, 12 * 60 * 1000); // 12 minutes
      };

      // Écouter les événements d'activité
      const events = [
        'mousedown', 'mousemove', 'keypress', 'scroll', 
        'touchstart', 'click', 'keydown', 'focus'
      ];

      const handleActivity = () => {
        resetTimers();
      };

      // Ajouter les écouteurs
      events.forEach(event => {
        window.addEventListener(event, handleActivity, true);
      });

      // Démarrer les timers
      resetTimers();

      // Nettoyer
      return () => {
        events.forEach(event => {
          window.removeEventListener(event, handleActivity, true);
        });
        clearTimeout(inactivityTimer);
        clearTimeout(warningTimer);
      };
    }
  }, [isAuthenticated, logout]);

  // Sync des tabs (multi-tab support)
  useEffect(() => {
    if (isAuthenticated) {
      // Écouter les changements dans d'autres tabs
      const handleStorageChange = (e) => {
        if (e.key === 'logout') {
          logout();
          window.location.href = '/account';
        }
      };

      window.addEventListener('storage', handleStorageChange);

      return () => {
        window.removeEventListener('storage', handleStorageChange);
      };
    }
  }, [isAuthenticated, logout]);

  // Vérifier la session périodiquement
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        if (!isActive()) {
          console.log('Session no longer active, logging out');
          logout();
          window.location.href = '/account';
        }
      }, 5 * 60 * 1000); // Toutes les 5 minutes

      return () => clearInterval(interval);
    }
  }, [isAuthenticated, isActive, logout]);

  return <>{children}</>;
};

export default SessionManager;
