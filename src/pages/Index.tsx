import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { type Lang } from '@/lib/i18n';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import StatsSection from '@/components/StatsSection';
import CircuitsSection from '@/components/CircuitsSection';
import BookingSection from '@/components/BookingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  const location = useLocation();
  const getLangFromUrl = (): Lang => {
    const params = new URLSearchParams(location.search);
    const langParam = params.get('lang');
    return (langParam === 'en' ? 'en' : 'fr');
  };
  
  const [lang, setLang] = useState<Lang>(getLangFromUrl());

  // Update lang when URL changes
  useEffect(() => {
    const newLang = getLangFromUrl();
    if (newLang !== lang) {
      setLang(newLang);
    }
  }, [location.search, lang]);

  return (
    <div className="min-h-screen grain-overlay">
      <Header lang={lang} onLangChange={setLang} />
      <HeroSection lang={lang} />
      <ServicesSection lang={lang} />
      <StatsSection lang={lang} />
      <CircuitsSection lang={lang} />
      <BookingSection lang={lang} />
      <TestimonialsSection lang={lang} />
      <ContactSection lang={lang} />
      <Footer lang={lang} />
    </div>
  );
};

export default Index;
