import { motion } from 'framer-motion';
import { MapPin, Clock, Users } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';
import { circuits } from '@/lib/circuits-data';

interface CircuitsSectionProps {
  lang: Lang;
}

const difficultyStyles = {
  easy: 'bg-jungle/85 text-primary-foreground',
  medium: 'bg-accent/85 text-primary-foreground',
  hard: 'bg-destructive/85 text-primary-foreground',
};

const CircuitsSection = ({ lang }: CircuitsSectionProps) => {
  const t = texts[lang];

  const difficultyLabel = (d: string) => {
    const map: Record<string, string> = { easy: t.easy, medium: t.medium, hard: t.hard };
    return map[d] || d;
  };

  const formatPrice = (p: number) => new Intl.NumberFormat('fr-MG').format(p);

  return (
    <section id="circuits" className="py-28">
      <div className="w-[min(90%,1400px)] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-[72px]">
          <span className="inline-block font-mono text-xs tracking-[0.18em] uppercase text-accent px-4 py-1.5 border border-accent/30 rounded-full bg-accent/5 mb-4">
            {t.circuits_eyebrow}
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-primary italic">
            {t.circuits_title}
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent to-gold mx-auto mt-6 rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {circuits.map((circuit, i) => (
            <motion.article
              key={circuit.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group bg-card rounded-3xl overflow-hidden shadow-sm border border-primary/5 flex flex-col hover:-translate-y-2.5 hover:shadow-lg transition-all duration-400"
            >
              {/* Image */}
              <div className="relative h-[260px] overflow-hidden">
                <img
                  src={circuit.imageUrl}
                  alt={lang === 'fr' ? circuit.nameFr : circuit.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
                <span className={`absolute top-5 right-5 px-3.5 py-1.5 rounded-full font-mono text-[0.7rem] tracking-[0.1em] uppercase font-medium backdrop-blur-sm ${difficultyStyles[circuit.difficulty]}`}>
                  {difficultyLabel(circuit.difficulty)}
                </span>
              </div>

              {/* Body */}
              <div className="p-7 flex-1 flex flex-col">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.12em] uppercase text-accent mb-3">
                  <MapPin className="w-3 h-3" strokeWidth={1.5} />
                  {circuit.province}
                </span>
                <h3 className="font-serif text-2xl text-primary italic mb-2.5">
                  {lang === 'fr' ? circuit.nameFr : circuit.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {lang === 'fr' ? circuit.descriptionFr : circuit.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1.5 mt-5 mb-4">
                  <span className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted-foreground">{t.starting_from}</span>
                  <span className="font-serif text-3xl font-bold text-primary">{formatPrice(circuit.price)}</span>
                  <span className="text-sm text-muted-foreground">Ar</span>
                </div>

                {/* Meta */}
                <div className="flex gap-5 pt-4 border-t border-border mt-auto">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-moss" strokeWidth={1.5} />
                    {circuit.durationDays} {t.days}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="w-3.5 h-3.5 text-moss" strokeWidth={1.5} />
                    {circuit.maxPersons} {t.persons_max}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-7 pb-7">
                <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:bg-forest-mid hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
                  {t.book_now}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CircuitsSection;
