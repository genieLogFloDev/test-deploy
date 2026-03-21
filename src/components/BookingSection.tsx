import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Clock, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { type Lang, texts } from '@/lib/i18n';
import PhoneInput from '@/components/PhoneInput';

const bookingSchema = z.object({
  circuit: z.string().min(1, 'Veuillez sélectionner un circuit'),
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().min(10, 'Numéro de téléphone invalide'),
  departureDate: z.string().min(1, 'Veuillez sélectionner une date'),
  participants: z.string().min(1, 'Veuillez sélectionner le nombre de participants'),
  specialRequests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface Circuit {
  id: string; name: string; duration: string; price: number; difficulty: string; maxParticipants: number; description: string;
}

const circuits: Circuit[] = [
  { id: 'andasibe-3days', name: 'Andasibe Discovery', duration: '3 jours', price: 250, difficulty: 'Facile', maxParticipants: 8, description: 'Découverte des lémuriens et forêt tropicale' },
  { id: 'baobabs-5days', name: 'Allée des Baobabs', duration: '5 jours', price: 450, difficulty: 'Moyen', maxParticipants: 12, description: 'Exploration des baobabs centenaires et culture locale' },
  { id: 'nosybe-7days', name: 'Paradis Nosy Be', duration: '7 jours', price: 750, difficulty: 'Facile', maxParticipants: 10, description: 'Plages, plongée et îles paradisiaques' },
  { id: 'rainforest-4days', name: 'Rainforest Adventure', duration: '4 jours', price: 380, difficulty: 'Difficile', maxParticipants: 6, description: 'Randonnée intense dans la forêt primaire' },
];

const difficultyStyles: Record<string, string> = {
  Facile: 'bg-jungle/90 text-primary-foreground',
  Moyen: 'bg-accent/90 text-primary-foreground',
  Difficile: 'bg-destructive/90 text-primary-foreground',
};

interface BookingSectionProps { lang: Lang; }

const BookingSection = ({ lang }: BookingSectionProps) => {
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const t = texts[lang];

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { circuit: '', firstName: '', lastName: '', email: '', phone: '', departureDate: '', participants: '', specialRequests: '' },
  });

  const onSubmit = (data: BookingFormData) => {
    console.log('Booking data:', data);
    setIsSubmitted(true);
    setTimeout(() => { setIsSubmitted(false); form.reset(); setSelectedCircuit(null); }, 5000);
  };

  const handleCircuitSelect = (circuitId: string) => {
    const circuit = circuits.find(c => c.id === circuitId);
    setSelectedCircuit(circuit || null);
  };

  if (isSubmitted) {
    return (
      <section id="booking" className="py-32 bg-cream relative overflow-hidden">
        <div className="w-[min(90%,900px)] mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-2xl border border-primary/[0.06] shadow-lg p-12">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-jungle/20 to-moss/10 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-jungle" />
            </div>
            <h2 className="font-serif text-3xl text-primary italic mb-4">{t.booking_confirmed}</h2>
            <p className="text-muted-foreground mb-4">{t.booking_confirmation_message}</p>
            <p className="text-xs text-muted-foreground/60">{t.confirmation_email_sent}</p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-32 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            {t.plan_your_trip}
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic mb-4">{t.booking_title}</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">{t.booking_subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Circuit Selection */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-primary italic flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" strokeWidth={1.5} />
                {t.select_circuit}
              </h3>
              {circuits.map((circuit, i) => (
                <motion.div key={circuit.id}
                  initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className={`group p-5 rounded-2xl border cursor-pointer transition-all duration-400 ${
                    selectedCircuit?.id === circuit.id
                      ? 'border-primary/30 bg-primary/[0.03] shadow-md'
                      : 'border-primary/[0.06] bg-card hover:border-primary/15 hover:shadow-sm'
                  }`}
                  onClick={() => handleCircuitSelect(circuit.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-serif text-lg text-primary group-hover:text-accent transition-colors">{circuit.name}</h4>
                    <span className={`px-2.5 py-1 rounded-full font-mono text-[0.6rem] tracking-[0.1em] uppercase font-medium ${difficultyStyles[circuit.difficulty]}`}>
                      {circuit.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{circuit.description}</p>
                  <div className="flex items-center gap-5 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-moss" strokeWidth={1.5} />{circuit.duration}</span>
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-moss" strokeWidth={1.5} />Max {circuit.maxParticipants}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif text-2xl font-bold text-primary">{circuit.price}</span>
                      <span className="text-xs text-muted-foreground">€ / pers.</span>
                    </div>
                    <span className={`text-xs font-medium transition-colors ${selectedCircuit?.id === circuit.id ? 'text-accent' : 'text-muted-foreground/50'}`}>
                      {selectedCircuit?.id === circuit.id ? '✓ Sélectionné' : 'Sélectionner'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div className="bg-card rounded-2xl border border-primary/[0.06] shadow-sm p-8">
              <h3 className="font-serif text-xl text-primary italic mb-6">{t.booking_info}</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField control={form.control} name="circuit" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">Circuit</FormLabel>
                      <Select onValueChange={(v) => { field.onChange(v); handleCircuitSelect(v); }} value={field.value}>
                        <FormControl><SelectTrigger className="h-11 rounded-xl border-border"><SelectValue placeholder="Choisissez un circuit" /></SelectTrigger></FormControl>
                        <SelectContent>{circuits.map(c => <SelectItem key={c.id} value={c.id}>{c.name} - {c.duration}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="firstName" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.first_name}</FormLabel>
                        <FormControl><Input placeholder="Jean" className="h-11 rounded-xl border-border" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="lastName" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.last_name}</FormLabel>
                        <FormControl><Input placeholder="Dupont" className="h-11 rounded-xl border-border" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.email}</FormLabel>
                      <FormControl><Input type="email" placeholder="jean.dupont@email.com" className="h-11 rounded-xl border-border" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.phone}</FormLabel>
                      <FormControl>
                        <PhoneInput
                          value={field.value || ''}
                          onChange={field.onChange}
                          placeholder={t.phone_placeholder || 'Numéro de téléphone'}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="departureDate" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.departure_date}</FormLabel>
                        <FormControl><Input type="date" className="h-11 rounded-xl border-border" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="participants" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.participants}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger className="h-11 rounded-xl border-border"><SelectValue placeholder="Nb" /></SelectTrigger></FormControl>
                          <SelectContent>{[1,2,3,4,5,6,7,8].map(n => <SelectItem key={n} value={n.toString()}>{n} {n === 1 ? 'personne' : 'personnes'}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="specialRequests" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.special_requests}</FormLabel>
                      <FormControl><Textarea placeholder="Allergies alimentaires, préférences d'hébergement..." className="resize-none rounded-xl border-border min-h-[80px]" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  {selectedCircuit && (
                    <div className="bg-cream rounded-xl p-5 space-y-2">
                      <h4 className="font-serif text-sm text-primary font-semibold mb-3">{t.booking_summary}</h4>
                      <div className="flex justify-between text-sm"><span className="text-muted-foreground">Circuit</span><span className="font-medium text-foreground">{selectedCircuit.name}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-muted-foreground">Durée</span><span className="font-medium text-foreground">{selectedCircuit.duration}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-muted-foreground">Prix / pers.</span><span className="font-medium text-foreground">{selectedCircuit.price}€</span></div>
                      <Separator className="my-2 bg-border" />
                      <div className="flex justify-between font-semibold">
                        <span className="text-foreground">{t.estimated_total}</span>
                        <span className="font-serif text-xl text-accent">{selectedCircuit.price * parseInt(form.watch('participants') || '1')}€</span>
                      </div>
                    </div>
                  )}

                  <Button type="submit" className="magnetic-btn w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid font-medium text-sm transition-all duration-300 gap-2" disabled={!selectedCircuit}>
                    {t.confirm_booking}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
