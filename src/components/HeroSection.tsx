import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowDown } from 'lucide-react';
import heroAndasibe from '@/assets/hero-andasibe.jpg';
import heroBaobabs from '@/assets/hero-baobabs.jpg';
import heroNosybe from '@/assets/hero-nosybe.jpg';
import { type Lang, texts } from '@/lib/i18n';

const slides = [
  { img: heroAndasibe, location: 'Andasibe' },
  { img: heroBaobabs, location: 'Morondava' },
  { img: heroNosybe, location: 'Nosy Be' },
];

interface HeroSectionProps {
  lang: Lang;
}

const HeroSection = ({ lang }: HeroSectionProps) => {
  const t = texts[lang];
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const mouseY = useMotionValue(0);
  const textY = useTransform(mouseY, [0, 1000], [0, -20]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
    setProgress(0);
  }, []);
  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          next();
          return 0;
        }
        return p + 100 / 60; // 6 seconds
      });
    }, 100);
    return () => clearInterval(interval);
  }, [next]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => mouseY.set(e.clientY);
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseY]);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].img}
            alt={`Madagascar - ${slides[current].location}`}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Multi-layer overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/30 to-dark/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/50 via-transparent to-transparent" />

      {/* Contenu principal */}
      <div className="absolute inset-0 flex items-end">
        <div className="w-[min(90%,1400px)] mx-auto px-4 pb-32">
          <motion.div style={{ y: textY }}>
            {/* Location pill */}
            <motion.div
              key={`loc-${current}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-px bg-gold" />
              <span className="font-mono text-[0.7rem] tracking-[0.25em] uppercase text-gold">
                {t.hero_tag}
              </span>
              <div className="h-px flex-1 max-w-[60px] bg-gold/30" />
              <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-primary-foreground/50">
                {slides[current].location}
              </span>
            </motion.div>

            {/* Headline with stagger */}
            <div className="overflow-hidden mb-6">
              <motion.h1
                key={`h1-${lang}`}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-[clamp(3rem,7vw,6rem)] font-semibold italic leading-[0.95] text-primary-foreground max-w-[800px]"
                style={{ textShadow: '0 4px 40px rgba(0,0,0,0.3)' }}
              >
                {t.hero_headline}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-primary-foreground/70 text-[clamp(1rem,1.8vw,1.15rem)] max-w-[520px] mb-12 leading-relaxed font-light"
            >
              {t.hero_sub}
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex gap-4 flex-wrap"
            >
              <a
                href="#circuits"
                className="magnetic-btn inline-flex items-center gap-3 px-9 py-4 rounded-full bg-primary-foreground text-primary font-medium text-sm tracking-wide hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                {t.view_circuits}
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-9 py-4 rounded-full border border-primary-foreground/30 text-primary-foreground font-medium text-sm tracking-wide hover:bg-primary-foreground/10 hover:border-primary-foreground/60 transition-all duration-500"
              >
                {t.contact_us}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Side navigation - vertical */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-10">
        <button
          onClick={prev}
          className="w-11 h-11 rounded-full bg-primary-foreground/5 backdrop-blur-md border border-primary-foreground/15 text-primary-foreground flex items-center justify-center hover:bg-primary-foreground/15 hover:scale-110 transition-all duration-300"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Vertical progress dots */}
        <div className="flex flex-col gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); setProgress(0); }}
              className="relative group"
            >
              <div className={`w-2 rounded-full transition-all duration-500 ${
                i === current ? 'h-10 bg-primary-foreground/30' : 'h-2 bg-primary-foreground/25 hover:bg-primary-foreground/40'
              }`}>
                {i === current && (
                  <div
                    className="absolute bottom-0 left-0 w-full rounded-full bg-gold transition-all duration-100"
                    style={{ height: `${progress}%` }}
                  />
                )}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={next}
          className="w-11 h-11 rounded-full bg-primary-foreground/5 backdrop-blur-md border border-primary-foreground/15 text-primary-foreground flex items-center justify-center hover:bg-primary-foreground/15 hover:scale-110 transition-all duration-300"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom edge fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-primary-foreground/40">
          scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-primary-foreground/40 to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
