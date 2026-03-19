import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { type Lang, texts } from '@/lib/i18n';

interface Testimonial {
  id: string; name: string; location: string; avatar: string; rating: number;
  title: string; content: string; date: string; circuit: string;
}

const mockTestimonials: Testimonial[] = [
  { id: '1', name: 'Sophie Martin', location: 'Paris, France', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face', rating: 5, title: 'Aventure inoubliable à Andasibe !', content: 'Un voyage exceptionnel ! Les lémuriens étaient magnifiques et notre guide était incroyablement knowledgeable. Les hébergements dépassaient nos attentes.', date: '2024-03-10', circuit: 'Andasibe Discovery' },
  { id: '2', name: 'Jean-Pierre Dubois', location: 'Lyon, France', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, title: 'Les baobabs au-delà de mes espérances', content: "L'allée des baobabs au coucher du soleil est un spectacle à couper le souffle. L'organisation était parfaite du début à la fin.", date: '2024-02-28', circuit: 'Allée des Baobabs' },
  { id: '3', name: 'Marie Laurent', location: 'Marseille, France', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 4, title: 'Séjour paradisiaque à Nosy Be', content: 'Plages magnifiques, eaux cristallines et hôtels de charme. Une excellente expérience globale !', date: '2024-03-05', circuit: 'Paradis Nosy Be' },
  { id: '4', name: 'Thomas Bernard', location: 'Bruxelles, Belgique', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, title: 'Randonnée exceptionnelle', content: 'Pour les amoureux de la nature et de l\'aventure, ce circuit est parfait. Guide expérimenté, paysages à couper le souffle.', date: '2024-02-15', circuit: 'Rainforest Adventure' },
  { id: '5', name: 'Claire Petit', location: 'Genève, Suisse', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', rating: 5, title: 'Service client impeccable', content: "De la réservation au retour, tout était parfait. L'équipe a personnalisé notre voyage selon nos envies. Bravo !", date: '2024-03-01', circuit: 'Circuit sur mesure' },
];

interface TestimonialsSectionProps { lang: Lang; }

const TestimonialsSection = ({ lang }: TestimonialsSectionProps) => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % mockTestimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + mockTestimonials.length) % mockTestimonials.length);

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-gold text-gold' : 'text-border'}`} />
    ));

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="w-[min(90%,1200px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            Témoignages
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic">
            Ce que nos voyageurs en disent
          </h2>
        </motion.div>

        {/* Main carousel */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="relative max-w-3xl mx-auto mb-20">
          <div className="bg-card rounded-2xl border border-primary/[0.06] shadow-lg p-10 md:p-14 relative">
            <Quote className="absolute top-8 left-8 w-12 h-12 text-accent/10" strokeWidth={1} />

            <AnimatePresence mode="wait">
              <motion.div key={current}
                initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-1.5 mb-6">{renderStars(mockTestimonials[current].rating)}</div>

                <h3 className="font-serif text-2xl text-primary italic mb-5">
                  "{mockTestimonials[current].title}"
                </h3>

                <p className="text-muted-foreground leading-[1.8] text-[0.95rem] mb-8">
                  {mockTestimonials[current].content}
                </p>

                <div className="flex items-center gap-4">
                  <Avatar className="w-14 h-14 border-2 border-accent/20">
                    <AvatarImage src={mockTestimonials[current].avatar} alt={mockTestimonials[current].name} />
                    <AvatarFallback className="bg-primary/5"><User className="w-6 h-6 text-primary" /></AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{mockTestimonials[current].name}</p>
                    <p className="text-xs text-muted-foreground">{mockTestimonials[current].location}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-accent bg-accent/5 px-3 py-1.5 rounded-full">
                      {mockTestimonials[current].circuit}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <Button variant="outline" size="icon"
            className="absolute -left-5 top-1/2 -translate-y-1/2 rounded-full border-primary/10 bg-card shadow-md hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-10 h-10"
            onClick={prev}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon"
            className="absolute -right-5 top-1/2 -translate-y-1/2 rounded-full border-primary/10 bg-card shadow-md hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-10 h-10"
            onClick={next}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-16">
          {mockTestimonials.map((_, i) => (
            <button key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-accent' : 'w-1.5 bg-border hover:bg-muted-foreground/30'}`}
              onClick={() => setCurrent(i)} />
          ))}
        </div>

        {/* Mini grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {mockTestimonials.slice(0, 3).map((t, i) => (
            <motion.div key={t.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="group bg-card rounded-2xl p-6 border border-primary/[0.06] hover:border-primary/15 shadow-sm hover:shadow-md transition-all duration-500 cursor-pointer"
              onClick={() => setCurrent(i)}
            >
              <div className="flex items-center gap-1 mb-3">{renderStars(t.rating)}</div>
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <Avatar className="w-9 h-9">
                  <AvatarImage src={t.avatar} alt={t.name} />
                  <AvatarFallback className="bg-primary/5 text-xs">{t.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-[0.68rem] text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
