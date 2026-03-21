import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { type Lang } from '@/lib/i18n';

const NotFound = () => {
  const location = useLocation();
  const getLangFromUrl = (): Lang => {
    const params = new URLSearchParams(location.search);
    const langParam = params.get('lang');
    return (langParam === 'en' ? 'en' : 'fr');
  };
  
  const [lang] = useState<Lang>(getLangFromUrl());
  const isEnglish = lang === 'en';

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  // Update lang when URL changes
  useEffect(() => {
    const newLang = getLangFromUrl();
    // Force re-render if lang changes
    if (newLang !== lang) {
      window.location.reload();
    }
  }, [location.search]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted grain-overlay">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">
          {isEnglish ? 'Oops! Page not found' : 'Oups! Page non trouvée'}
        </p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          {isEnglish ? 'Return to Home' : 'Retour à l\'accueil'}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
