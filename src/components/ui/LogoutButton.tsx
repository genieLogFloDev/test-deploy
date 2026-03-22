import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, Loader2 } from 'lucide-react';
import { useSessionContext } from '@/context/SessionContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface LogoutButtonProps {
  variant?: 'default' | 'ghost' | 'outline' | 'secondary' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showText?: boolean;
  confirmMessage?: string;
}

export default function LogoutButton({ 
  variant = 'ghost', 
  size = 'sm', 
  className = '',
  showText = false,
  confirmMessage = 'Êtes-vous sûr de vouloir vous déconnecter ?'
}: LogoutButtonProps) {
  const { logout, isLoading: sessionLoading } = useSessionContext();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    // Afficher une confirmation
    const confirmed = window.confirm(confirmMessage);
    if (!confirmed) return;

    setIsLoading(true);
    try {
      // Utiliser la fonction logout du contexte de session
      logout();
      
      // Afficher un message de succès
      toast({
        title: 'Déconnexion réussie',
        description: 'Vous avez été déconnecté avec succès',
      });
      
      // Rediriger vers la page d'accueil
      navigate('/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la déconnexion',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      disabled={isLoading || sessionLoading}
      className={`${className} transition-colors`}
      title="Se déconnecter"
    >
      {isLoading || sessionLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          <LogOut className="w-4 h-4" />
          {showText && <span className="ml-2">Déconnexion</span>}
        </>
      )}
    </Button>
  );
}
