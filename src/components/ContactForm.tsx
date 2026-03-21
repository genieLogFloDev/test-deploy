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
import { Mail, Phone, MessageSquare, Send, User, MapPin, Clock } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';
import PhoneInput from '@/components/PhoneInput';

const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().optional(),
  subject: z.string().min(5, 'Le sujet doit contenir au moins 5 caractères'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
  category: z.enum(['general', 'booking', 'complaint', 'partnership', 'technical']).default('general'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  lang: Lang;
  onSubmit?: (data: ContactFormData) => void;
}

const ContactForm = ({ lang, onSubmit }: ContactFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const t = texts[lang];

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      category: 'general',
    },
  });

  const handleSubmit = async (data: ContactFormData) => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
        onSubmit?.(data);
      } else {
        alert(result.error || 'Erreur lors de l\'envoi du message');
      }
    } catch (error) {
      console.error('Contact error:', error);
      alert('Erreur lors de l\'envoi du message');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            {t.message_sent || 'Message envoyé !'}
          </h3>
          <p className="text-gray-600 mb-6">
            {t.message_sent_description || 'Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.'}
          </p>
          <Button onClick={() => setIsSubmitted(false)}>
            {t.send_another_message || 'Envoyer un autre message'}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                {t.contact_information || 'Informations de contact'}
              </CardTitle>
              <CardDescription>
                {t.contact_description || 'N\'hésitez pas à nous contacter pour toute question'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{t.email || 'Email'}</div>
                  <div className="text-sm text-gray-600">contact@madagascartravel.mg</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{t.phone || 'Téléphone'}</div>
                  <div className="text-sm text-gray-600">+261 34 12 345 67</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{t.address || 'Adresse'}</div>
                  <div className="text-sm text-gray-600">Andasibe, Moramanga, Madagascar</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{t.business_hours || 'Heures d\'ouverture'}</div>
                  <div className="text-sm text-gray-600">
                    {t.monday_friday || 'Lun-Ven'}: 8h-18h<br />
                    {t.saturday || 'Sam'}: 9h-16h<br />
                    {t.sunday || 'Dim'}: {t.closed || 'Fermé'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Preview */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">
                {t.frequently_asked_questions || 'Questions fréquentes'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm mb-1">
                    {t.best_time_to_visit || 'Quand visiter Madagascar ?'}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {t.best_time_answer || 'La saison sèche (avril-novembre) est idéale.'}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">
                    {t.visa_required || 'Visa requis ?'}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {t.visa_answer || 'Visa à l\'arrivée possible pour 30 jours.'}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">
                    {t.payment_methods || 'Méthodes de paiement ?'}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {t.payment_methods_answer || 'Carte, virement, espèces acceptés.'}
                  </p>
                </div>
              </div>
              <Button variant="link" className="p-0 h-auto mt-4">
                {t.view_all_faq || 'Voir toutes les FAQ'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                {t.send_message || 'Envoyer un message'}
              </CardTitle>
              <CardDescription>
                {t.contact_form_description || 'Remplissez ce formulaire et nous vous répondrons rapidement'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            {t.name || 'Nom'}
                          </FormLabel>
                          <FormControl>
                            <Input placeholder={t.name_placeholder || 'Votre nom'} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            {t.email || 'Email'}
                          </FormLabel>
                          <FormControl>
                            <Input type="email" placeholder={t.email_placeholder || 'Votre email'} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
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
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.category || 'Catégorie'}</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={t.select_category || 'Sélectionnez une catégorie'} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="general">{t.general_inquiry || 'Demande générale'}</SelectItem>
                              <SelectItem value="booking">{t.booking_inquiry || 'Réservation'}</SelectItem>
                              <SelectItem value="complaint">{t.complaint || 'Plainte'}</SelectItem>
                              <SelectItem value="partnership">{t.partnership || 'Partenariat'}</SelectItem>
                              <SelectItem value="technical">{t.technical_support || 'Support technique'}</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.subject || 'Sujet'}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.subject_placeholder || 'Sujet de votre message'} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.message || 'Message'}</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={t.message_placeholder || 'Décrivez votre demande en détail...'}
                            rows={6}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">{t.response_time || 'Temps de réponse'}</h4>
                    <p className="text-sm text-gray-600">
                      {t.response_time_description || 'Nous nous efforçons de répondre à tous les messages dans les 24 heures ouvrables.'}
                    </p>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        {t.sending || 'Envoi en cours...'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        {t.send_message || 'Envoyer le message'}
                      </span>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
