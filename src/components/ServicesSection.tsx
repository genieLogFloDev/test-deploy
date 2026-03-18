import { motion } from 'framer-motion';
import { Car, Plane, TreePine, Hotel } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';

interface ServicesSectionProps {
  lang: Lang;
}

const ServicesSection = ({ lang }: ServicesSectionProps) => {
  const t = texts[lang];

  const services = [
    { icon: Car, title: t.car_rental, desc: t.car_rental_desc, num: '01' },
    { icon: Plane, title: t.airport_transfer, desc: t.airport_transfer_desc, num: '02' },
    { icon: TreePine, title: t.tourist_activities, desc: t.tourist_activities_desc, num: '03' },
    { icon: Hotel, title: t.accommodation, desc: t.accommodation_desc, num: '04' },
  ];

  return (
    <section id="services" className="py-32 bg-cream relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            {t.services_eyebrow}
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic">
            {t.services_title}
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-card rounded-2xl p-8 pt-10 border border-primary/[0.06] hover:border-primary/20 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-3"
            >
              {/* Number */}
              <span className="absolute top-4 right-5 font-mono text-[0.65rem] tracking-[0.15em] text-muted-foreground/40 group-hover:text-accent transition-colors duration-300">
                {service.num}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center mb-6 group-hover:from-primary group-hover:to-forest-mid group-hover:scale-110 transition-all duration-500">
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" strokeWidth={1.5} />
              </div>

              <h3 className="font-serif text-lg text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Bottom line */}
              <div className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
