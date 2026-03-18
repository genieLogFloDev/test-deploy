import { motion } from 'framer-motion';
import { Car, Plane, TreePine, Hotel } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';

interface ServicesSectionProps {
  lang: Lang;
}

const ServicesSection = ({ lang }: ServicesSectionProps) => {
  const t = texts[lang];

  const services = [
    { icon: Car, title: t.car_rental, desc: t.car_rental_desc },
    { icon: Plane, title: t.airport_transfer, desc: t.airport_transfer_desc },
    { icon: TreePine, title: t.tourist_activities, desc: t.tourist_activities_desc },
    { icon: Hotel, title: t.accommodation, desc: t.accommodation_desc },
  ];

  return (
    <section id="services" className="py-28 bg-cream">
      <div className="w-[min(90%,1400px)] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-[72px]">
          <span className="inline-block font-mono text-xs tracking-[0.18em] uppercase text-accent px-4 py-1.5 border border-accent/30 rounded-full bg-accent/5 mb-4">
            {t.services_eyebrow}
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-primary italic">
            {t.services_title}
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent to-gold mx-auto mt-6 rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group bg-card rounded-3xl p-10 text-center shadow-sm border border-primary/5 relative overflow-hidden hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
            >
              {/* Bottom accent bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />

              <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-7 group-hover:from-primary group-hover:to-forest-mid transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-primary mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
