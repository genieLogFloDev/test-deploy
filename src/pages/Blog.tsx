import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { type Lang } from '@/lib/i18n';
import BlogSection from '@/components/BlogSection';

const Blog = () => {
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
    <div className="min-h-screen grain-overlay">
      <BlogSection lang={lang} />
    </div>
  );
};

export default Blog;
