import { motion } from 'framer-motion';
import { MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';
import { circuits } from '@/lib/circuits-data';

interface CircuitsSectionProps {
  lang: Lang;
}

const difficultyStyles = {
  easy: 'bg-jungle/90 text-primary-foreground',
  medium: 'bg-accent/90 text-primary-foreground',
  hard: 'bg-destructive/90 text-primary-foreground',
};

const CircuitsSection = ({ lang }: CircuitsSectionProps) => {
  const t = texts[lang];

  const difficultyLabel = (d: string) => {
    const map: Record<string, string> = { easy: t.easy, medium: t.medium, hard: t.hard };
    return map[d] || d;
  };

  const formatPrice = (p: number) => new Intl.NumberFormat('fr-MG').format(p);

  return (
    <section id="circuits" className="py-32 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 left-0 w-[300px] h-[600px] bg-gradient-to-b from-accent/[0.03] to-transparent blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
              <span className="w-8 h-px bg-accent" />
              {t.circuits_eyebrow}
            </span>
            <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic max-w-[500px]">
              {t.circuits_title}
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-[380px] leading-relaxed">
            {lang === 'fr'
              ? 'Des itinéraires soigneusement conçus pour vous révéler l\'essence de Madagascar.'
              : 'Carefully crafted itineraries to reveal the essence of Madagascar.'}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {circuits.map((circuit, i) => (
            <motion.article
              key={circuit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-card rounded-2xl overflow-hidden border border-primary/[0.06] hover:border-primary/15 shadow-sm hover:shadow-xl transition-all duration-600 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-[280px] overflow-hidden">
                <img
                  src={circuit.imageUrl}
                  alt={lang === 'fr' ? circuit.nameFr : circuit.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />

                {/* Difficulty badge */}
                <span className={`absolute top-5 right-5 px-3 py-1.5 rounded-full font-mono text-[0.65rem] tracking-[0.12em] uppercase font-medium backdrop-blur-md ${difficultyStyles[circuit.difficulty]}`}>
                  {difficultyLabel(circuit.difficulty)}
                </span>

                {/* Province on image */}
                <div className="absolute bottom-5 left-5 flex items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.12em] uppercase text-gold">
                  <MapPin className="w-3 h-3" strokeWidth={2} />
                  {circuit.province}
                </div>
              </div>

              {/* Body */}
              <div className="p-7 flex-1 flex flex-col">
                <h3 className="font-serif text-[1.35rem] text-primary italic mb-3 group-hover:text-accent transition-colors duration-300">
                  {lang === 'fr' ? circuit.nameFr : circuit.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 line-clamp-3">
                  {lang === 'fr' ? circuit.descriptionFr : circuit.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-1.5 mt-5 mb-4">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted-foreground">{t.starting_from}</span>
                  <span className="font-serif text-[1.8rem] font-bold text-primary">{formatPrice(circuit.price)}</span>
                  <span className="text-xs text-muted-foreground">Ar</span>
                </div>

                {/* Meta */}
                <div className="flex gap-5 py-4 border-t border-border">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-moss" strokeWidth={1.5} />
                    {circuit.durationDays} {t.days}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="w-3.5 h-3.5 text-moss" strokeWidth={1.5} />
                    {circuit.maxPersons} {t.persons_max}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="px-7 pb-7">
                <button className="magnetic-btn w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:bg-forest-mid transition-all duration-300 group/btn">
                  {t.book_now}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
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
