import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroAndasibe from '@/assets/hero-andasibe.jpg';
import heroBaobabs from '@/assets/hero-baobabs.jpg';
import heroNosybe from '@/assets/hero-nosybe.jpg';
import { type Lang, texts } from '@/lib/i18n';

const slides = [heroAndasibe, heroBaobabs, heroNosybe];

interface HeroSectionProps {
  lang: Lang;
}

const HeroSection = ({ lang }: HeroSectionProps) => {
  const t = texts[lang];
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[92vh] min-h-[580px] mt-[90px] overflow-hidden">
      {/* Slides */}
      <AnimatePresence initial={false}>
        <motion.img
          key={current}
          src={slides[current]}
          alt="Madagascar landscape"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(12,33,22,0.72) 0%, rgba(28,58,46,0.45) 40%, rgba(200,118,42,0.12) 100%)',
        }}
      />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full pb-20">
        <div className="w-[min(90%,1400px)] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-gold mb-5">
              <span className="w-8 h-px bg-gold block" />
              {t.hero_tag}
            </div>
            <h1 className="font-serif text-[clamp(2.8rem,6vw,5.5rem)] font-semibold italic leading-[1.05] text-primary-foreground mb-6 max-w-[760px] drop-shadow-lg">
              {t.hero_headline}
            </h1>
            <p className="text-primary-foreground/80 text-[clamp(1rem,1.8vw,1.2rem)] max-w-[560px] mb-10 leading-relaxed">
              {t.hero_sub}
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#circuits"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium text-sm tracking-wide hover:bg-forest-mid hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
              >
                {t.view_circuits}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-[1.5px] border-primary-foreground/50 text-primary-foreground font-medium text-sm tracking-wide hover:bg-primary-foreground hover:text-primary transition-all duration-300"
              >
                {t.contact_us}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Nav arrows */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-8 pointer-events-none z-10">
        <button
          onClick={prev}
          className="pointer-events-auto w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground flex items-center justify-center hover:bg-primary-foreground/20 hover:scale-105 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="pointer-events-auto w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground flex items-center justify-center hover:bg-primary-foreground/20 hover:scale-105 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-9 left-0 right-0 flex justify-center gap-2.5 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-7 bg-primary-foreground' : 'w-1.5 bg-primary-foreground/35'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
