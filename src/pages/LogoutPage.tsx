import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSessionContext } from '@/context/SessionContext';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut, Loader2, CheckCircle, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LogoutPage() {
  const { logout, isAuthenticated, isLoading } = useSessionContext();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  useEffect(() => {
    const performLogout = async () => {
      if (isLoading) return; // Attendre la fin du chargement
      
      if (!isAuthenticated) {
        navigate('/');
        return;
      }

      try {
        // Nettoyer les données d'authentification
        logout();
        
        // Nettoyer le localStorage complètement
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('adminToken');
        localStorage.removeItem('rememberMe');
        
        // Nettoyer les cookies si nécessaire
        document.cookie.split(";").forEach(cookie => {
          const eqPos = cookie.indexOf("=");
          const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
        });
        
        // Afficher un message de succès
        toast({
          title: 'Déconnexion réussie',
          description: 'Vous avez été déconnecté avec succès. Toutes vos données ont été effacées.',
        });
        
        setIsLoggedOut(true);
        
        // Rediriger automatiquement après 3 secondes
        setTimeout(() => {
          navigate('/');
        }, 3000);
        
      } catch (error) {
        console.error('Erreur lors de la déconnexion:', error);
        toast({
          title: 'Erreur',
          description: 'Une erreur est survenue lors de la déconnexion',
          variant: 'destructive'
        });
        setIsLoggedOut(true);
      }
    };

    performLogout();
  }, [isAuthenticated, isLoading, logout, navigate, toast]);

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <Card className="bg-white border-border shadow-lg">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-4">
              {isLoading ? (
                <div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-forest animate-spin" />
                </div>
              ) : isLoggedOut ? (
                <div className="w-16 h-16 rounded-full bg-jungle/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-jungle" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-amber/10 flex items-center justify-center">
                  <LogOut className="w-8 h-8 text-amber" />
                </div>
              )}
            </div>
            
            <CardTitle className="text-forest font-serif text-xl font-semibold italic">
              {isLoading ? 'Déconnexion en cours...' : isLoggedOut ? 'Déconnexion réussie' : 'Déconnexion'}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="text-center space-y-6">
            <p className="text-gray text-sm leading-relaxed">
              {isLoading 
                ? 'Nous sommes en train de sécuriser votre session et de nettoyer vos données...'
                : isLoggedOut
                ? 'Vous avez été déconnecté avec succès. Toutes vos données ont été effacées de manière sécurisée.'
                : 'Veuillez patienter pendant que nous sécurisons votre session...'
              }
            </p>

            {isLoggedOut && (
              <div className="space-y-3">
                <div className="text-xs text-gray font-mono space-y-1">
                  <p>✓ Token supprimé</p>
                  <p>✓ Données utilisateur effacées</p>
                  <p>✓ Session terminée</p>
                  <p>✓ Redirection automatique</p>
                </div>
                
                <Button 
                  onClick={handleGoHome}
                  className="w-full bg-forest hover:bg-forest-mid text-cream font-medium"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Retour à l'accueil
                </Button>
                
                <p className="text-xs text-gray">
                  Redirection automatique dans 3 secondes...
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
