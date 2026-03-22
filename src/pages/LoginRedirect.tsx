import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const LoginRedirect = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const success = params.get('success');
    const error = params.get('error');
    const from = location.state?.from?.pathname || '/dashboard';

    if (success === 'login') {
      setStatus('success');
      setMessage('Connexion réussie ! Redirection en cours...');
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 2000);
    } else if (success === 'register') {
      setStatus('success');
      setMessage('Inscription réussie ! Bienvenue dans votre espace personnel.');
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 2500);
    } else if (error) {
      setStatus('error');
      setMessage('Une erreur est survenue. Veuillez réessayer.');
      setTimeout(() => {
        navigate('/account', { replace: true });
      }, 3000);
    } else {
      // Pas de paramètres, rediriger vers la page de connexion
      navigate('/account', { replace: true });
    }
  }, [navigate, location]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="w-full max-w-md mx-4">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center">
              {status === 'success' ? (
                <div className="w-full h-full rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              ) : (
                <div className="w-full h-full rounded-full bg-red-100 flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
              )}
            </div>
            
            <h2 className={`text-xl font-semibold mb-2 ${
              status === 'success' ? 'text-green-800' : 'text-red-800'
            }`}>
              {status === 'success' ? 'Succès' : 'Erreur'}
            </h2>
            
            <p className={`text-sm mb-6 ${
              status === 'success' ? 'text-green-600' : 'text-red-600'
            }`}>
              {message}
            </p>
            
            {status === 'error' && (
              <Button 
                onClick={() => navigate('/account')}
                className="w-full"
              >
                Retour à la connexion
              </Button>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default LoginRedirect;
