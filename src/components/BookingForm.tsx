import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Users, MapPin, Clock, DollarSign, User, Mail, Phone } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';
import PhoneInput from '@/components/PhoneInput';

const bookingSchema = z.object({
  circuit_id: z.string().min(1, 'Veuillez sélectionner un circuit'),
  start_date: z.string().min(1, 'Veuillez sélectionner une date'),
  num_participants: z.number().min(1, 'Au moins un participant est requis').max(20, 'Maximum 20 participants'),
  pickup_location: z.string().optional(),
  pickup_time: z.string().optional(),
  notes: z.string().optional(),
  special_requests: z.string().optional(),
  participants: z.array(z.object({
    full_name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
    email: z.string().email('Adresse email invalide'),
    phone: z.string().optional(),
    date_of_birth: z.string().optional(),
    nationality: z.string().optional(),
    passport_number: z.string().optional(),
    dietary_restrictions: z.string().optional(),
    medical_conditions: z.string().optional(),
    emergency_contact_name: z.string().optional(),
    emergency_contact_phone: z.string().optional(),
  })).min(1, 'Au moins un participant est requis'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  lang: Lang;
  circuits: any[];
  onSubmit?: (data: BookingFormData) => void;
}

const BookingForm = ({ lang, circuits, onSubmit }: BookingFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const t = texts[lang];

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      circuit_id: '',
      start_date: '',
      num_participants: 1,
      pickup_location: '',
      pickup_time: '',
      notes: '',
      special_requests: '',
      participants: [{ full_name: '', email: '', phone: '' }],
    },
  });

  const selectedCircuit = circuits.find(c => c.id === form.watch('circuit_id'));
  const numParticipants = form.watch('num_participants');
  const totalPrice = selectedCircuit ? selectedCircuit.price * numParticipants : 0;

  const updateParticipants = (count: number) => {
    const currentParticipants = form.getValues('participants');
    const newParticipants = Array(count).fill(null).map((_, index) => ({
      full_name: currentParticipants[index]?.full_name || '',
      email: currentParticipants[index]?.email || '',
      phone: currentParticipants[index]?.phone || '',
      date_of_birth: currentParticipants[index]?.date_of_birth || '',
      nationality: currentParticipants[index]?.nationality || '',
      passport_number: currentParticipants[index]?.passport_number || '',
      dietary_restrictions: currentParticipants[index]?.dietary_restrictions || '',
      medical_conditions: currentParticipants[index]?.medical_conditions || '',
      emergency_contact_name: currentParticipants[index]?.emergency_contact_name || '',
      emergency_contact_phone: currentParticipants[index]?.emergency_contact_phone || '',
    }));
    form.setValue('participants', newParticipants);
  };

  const handleSubmit = async (data: BookingFormData) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Veuillez vous connecter pour faire une réservation');
        return;
      }

      const response = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...data,
          total_price: totalPrice,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert('Réservation créée avec succès !');
        form.reset();
        onSubmit?.(data);
      } else {
        alert(result.error || 'Erreur lors de la réservation');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Erreur lors de la réservation');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            {t.book_a_tour || 'Réserver un Circuit'}
          </CardTitle>
          <CardDescription>
            {t.booking_description || 'Remplissez ce formulaire pour réserver votre voyage à Madagascar'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              {/* Circuit Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="circuit_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {t.select_circuit || 'Sélectionner un circuit'}
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t.choose_circuit || 'Choisissez un circuit...'} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {circuits.map((circuit) => (
                            <SelectItem key={circuit.id} value={circuit.id}>
                              {circuit.name} - {circuit.price}€ - {circuit.duration_days} {circuit.duration_days === 1 ? 'jour' : 'jours'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="start_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {t.start_date || 'Date de début'}
                      </FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Participants and Price */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="num_participants"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {t.number_of_participants || 'Nombre de participants'}
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="1"
                          max="20"
                          {...field}
                          onChange={(e) => {
                            const value = parseInt(e.target.value) || 1;
                            field.onChange(value);
                            updateParticipants(value);
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    {t.total_price || 'Prix total'}
                  </label>
                  <div className="text-2xl font-bold text-primary">
                    {totalPrice.toFixed(2)}€
                  </div>
                </div>

                {selectedCircuit && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {t.circuit_info || 'Informations du circuit'}
                    </label>
                    <div className="text-sm text-muted-foreground">
                      <div>{selectedCircuit.duration_days} {selectedCircuit.duration_days === 1 ? 'jour' : 'jours'}</div>
                      <div>{selectedCircuit.difficulty}</div>
                      <div>Max {selectedCircuit.max_participants} participants</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Pickup Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="pickup_location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {t.pickup_location || 'Lieu de prise en charge'}
                      </FormLabel>
                      <FormControl>
                        <Input placeholder={t.pickup_placeholder || 'Où souhaitez-vous être pris en charge ?'} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pickup_time"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {t.pickup_time || 'Heure de prise en charge'}
                      </FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Participants Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  {t.participants_details || 'Détails des participants'}
                </h3>
                
                {form.watch('participants').map((_, index) => (
                  <Card key={index} className="p-4">
                    <h4 className="font-medium mb-4">
                      {t.participant || 'Participant'} {index + 1}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name={`participants.${index}.full_name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              {t.full_name || 'Nom complet'}
                            </FormLabel>
                            <FormControl>
                              <Input placeholder={t.name_placeholder || 'Nom complet'} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`participants.${index}.email`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Mail className="w-4 h-4" />
                              {t.email || 'Email'}
                            </FormLabel>
                            <FormControl>
                              <Input type="email" placeholder={t.email_placeholder || 'Email'} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`participants.${index}.phone`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Phone className="w-4 h-4" />
                              {t.phone || 'Téléphone'}
                            </FormLabel>
                            <FormControl>
                              <PhoneInput
                                value={field.value || ''}
                                onChange={field.onChange}
                                placeholder={t.phone_placeholder || 'Numéro de téléphone'}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`participants.${index}.date_of_birth`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.date_of_birth || 'Date de naissance'}</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`participants.${index}.nationality`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.nationality || 'Nationalité'}</FormLabel>
                            <FormControl>
                              <Input placeholder={t.nationality_placeholder || 'Nationalité'} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`participants.${index}.passport_number`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.passport_number || 'Numéro de passeport'}</FormLabel>
                            <FormControl>
                              <Input placeholder={t.passport_placeholder || 'Numéro de passeport'} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </Card>
                ))}
              </div>

              {/* Additional Information */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.notes || 'Notes'}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t.notes_placeholder || 'Notes supplémentaires...'}
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="special_requests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.special_requests || 'Demandes spéciales'}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t.special_requests_placeholder || 'Demandes spéciales...'}
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    {t.booking_processing || 'Traitement en cours...'}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {t.confirm_booking || 'Confirmer la réservation'}
                  </span>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingForm;
