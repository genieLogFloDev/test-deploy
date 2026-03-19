import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Clock, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { type Lang, texts } from '@/lib/i18n';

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
  id: string;
  name: string;
  duration: string;
  price: number;
  difficulty: string;
  maxParticipants: number;
  description: string;
}

const circuits: Circuit[] = [
  {
    id: 'andasibe-3days',
    name: 'Andasibe Discovery',
    duration: '3 jours',
    price: 250,
    difficulty: 'Facile',
    maxParticipants: 8,
    description: 'Découverte des lémuriens et forêt tropicale'
  },
  {
    id: 'baobabs-5days',
    name: 'Allée des Baobabs',
    duration: '5 jours',
    price: 450,
    difficulty: 'Moyen',
    maxParticipants: 12,
    description: 'Exploration des baobabs centenaires et culture locale'
  },
  {
    id: 'nosybe-7days',
    name: 'Paradis Nosy Be',
    duration: '7 jours',
    price: 750,
    difficulty: 'Facile',
    maxParticipants: 10,
    description: 'Plages, plongée et îles paradisiaques'
  },
  {
    id: 'rainforest-4days',
    name: 'Rainforest Adventure',
    duration: '4 jours',
    price: 380,
    difficulty: 'Difficile',
    maxParticipants: 6,
    description: 'Randonnée intense dans la forêt primaire'
  }
];

interface BookingSectionProps {
  lang: Lang;
}

const BookingSection = ({ lang }: BookingSectionProps) => {
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const t = texts[lang];

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      circuit: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      departureDate: '',
      participants: '',
      specialRequests: '',
    },
  });

  const onSubmit = (data: BookingFormData) => {
    console.log('Booking data:', data);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      form.reset();
      setSelectedCircuit(null);
    }, 5000);
  };

  const handleCircuitSelect = (circuitId: string) => {
    const circuit = circuits.find(c => c.id === circuitId);
    setSelectedCircuit(circuit || null);
  };

  if (isSubmitted) {
    return (
      <section className="py-20 px-4 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-12"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.booking_confirmed}
            </h2>
            <p className="text-gray-600 mb-6">
              {t.booking_confirmation_message}
            </p>
            <p className="text-sm text-gray-500">
              {t.confirmation_email_sent}
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            {t.plan_your_trip}
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t.booking_title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.booking_subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Circuit Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-green-600" />
                  {t.select_circuit}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {circuits.map((circuit) => (
                  <div
                    key={circuit.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                      selectedCircuit?.id === circuit.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200'
                    }`}
                    onClick={() => handleCircuitSelect(circuit.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">{circuit.name}</h3>
                      <Badge variant={circuit.difficulty === 'Facile' ? 'default' : 
                                    circuit.difficulty === 'Moyen' ? 'secondary' : 'destructive'}>
                        {circuit.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{circuit.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {circuit.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        Max {circuit.maxParticipants}
                      </span>
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-2xl font-bold text-green-600">
                        {circuit.price}€
                      </span>
                      <Button
                        size="sm"
                        variant={selectedCircuit?.id === circuit.id ? "default" : "outline"}
                      >
                        {selectedCircuit?.id === circuit.id ? 'Sélectionné' : 'Sélectionner'}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{t.booking_info}</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="circuit"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Circuit sélectionné</FormLabel>
                          <Select onValueChange={(value) => {
                            field.onChange(value);
                            handleCircuitSelect(value);
                          }} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Choisissez un circuit" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {circuits.map((circuit) => (
                                <SelectItem key={circuit.id} value={circuit.id}>
                                  {circuit.name} - {circuit.duration}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.first_name}</FormLabel>
                            <FormControl>
                              <Input placeholder="Jean" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.last_name}</FormLabel>
                            <FormControl>
                              <Input placeholder="Dupont" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.email}</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="jean.dupont@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.phone}</FormLabel>
                          <FormControl>
                            <Input placeholder="+261 34 12 345 67" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="departureDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.departure_date}</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="participants"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.participants}</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Participants" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                  <SelectItem key={num} value={num.toString()}>
                                    {num} {num === 1 ? 'personne' : 'personnes'}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="specialRequests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.special_requests}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Allergies alimentaires, préférences d'hébergement, etc."
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {selectedCircuit && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">{t.booking_summary}</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>Circuit:</span>
                            <span className="font-medium">{selectedCircuit.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Durée:</span>
                            <span className="font-medium">{selectedCircuit.duration}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Prix par personne:</span>
                            <span className="font-medium">{selectedCircuit.price}€</span>
                          </div>
                          <Separator className="my-2" />
                          <div className="flex justify-between font-semibold">
                            <span>{t.estimated_total}:</span>
                            <span className="text-green-600">
                              {selectedCircuit.price * parseInt(form.watch('participants') || '1')}€
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full bg-green-600 hover:bg-green-700"
                      disabled={!selectedCircuit}
                    >
                      {t.confirm_booking}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
