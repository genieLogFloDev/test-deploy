import { useState } from 'react';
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
  const [lang, setLang] = useState<Lang>('fr');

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
