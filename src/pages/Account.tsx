import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { type Lang } from '@/lib/i18n';
import { ArrowLeft } from 'lucide-react';
import AuthSection from '@/components/AuthSection';

const Account = () => {
  const location = useLocation();
  const getLangFromUrl = (): Lang => {
    const params = new URLSearchParams(location.search);
    const langParam = params.get('lang');
    return (langParam === 'en' ? 'en' : 'fr');
  };
  
  const [lang] = useState<Lang>(getLangFromUrl());

  // Update lang when URL changes
  useEffect(() => {
    const newLang = getLangFromUrl();
    // Force re-render if lang changes
    if (newLang !== lang) {
      window.location.reload();
    }
  }, [location.search]);

  return (
    <div className="grain-overlay relative">
      {/* Bouton retour */}
      <div className="absolute top-4 left-4 z-10">
        <a href="/" className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20 rounded-full p-3 transition-all duration-300 hover:scale-110">
          <ArrowLeft className="w-5 h-5" />
        </a>
      </div>
      
      <AuthSection lang={lang} />
    </div>
  );
};

export default Account;
