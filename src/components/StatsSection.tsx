import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { type Lang } from '@/lib/i18n';

interface StatsSectionProps {
  lang: Lang;
}

const stats = [
  { value: 500, suffix: '+', labelFr: 'Voyageurs satisfaits', labelEn: 'Happy travelers' },
  { value: 15, suffix: '', labelFr: 'Circuits uniques', labelEn: 'Unique circuits' },
  { value: 8, suffix: '', labelFr: 'Années d\'expérience', labelEn: 'Years of experience' },
  { value: 22, suffix: '', labelFr: 'Provinces couvertes', labelEn: 'Provinces covered' },
];

const Counter = ({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-none text-primary-foreground">
      {count}{suffix}
    </span>
  );
};

const StatsSection = ({ lang }: StatsSectionProps) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--forest-mid))_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.08)_0%,transparent_50%)]" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 80px, hsl(var(--primary-foreground)) 80px, hsl(var(--primary-foreground)) 81px)`,
      }} />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.labelEn}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center relative"
            >
              {i > 0 && (
                <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-primary-foreground/10" />
              )}
              <Counter target={stat.value} suffix={stat.suffix} inView={inView} />
              <p className="mt-3 font-mono text-[0.7rem] tracking-[0.15em] uppercase text-primary-foreground/50">
                {lang === 'fr' ? stat.labelFr : stat.labelEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
