import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, Calendar, Users, Clock, CreditCard, MessageSquare, 
  Phone, Mail, CheckCircle, AlertCircle, Download, Printer, XCircle
} from 'lucide-react';

interface BookingViewDetailsProps {
  booking: any;
  onCancel: () => void;
}

const statusConfig: Record<string, { cls: string; label: string; icon: any }> = {
  confirmed: { cls: 'bg-jungle/10 text-jungle border-jungle/20', label: 'Confirmé', icon: CheckCircle },
  pending: { cls: 'bg-amber/10 text-amber border-amber/20', label: 'En attente', icon: AlertCircle },
  completed: { cls: 'bg-primary/10 text-primary border-primary/20', label: 'Terminé', icon: CheckCircle },
  cancelled: { cls: 'bg-destructive/10 text-destructive border-destructive/20', label: 'Annulé', icon: XCircle },
};

const timeline = [
  { date: '15 Mars', label: 'Réservation créée', done: true },
  { date: '16 Mars', label: 'Confirmation reçue', done: true },
  { date: '20 Mars', label: 'Paiement validé', done: true },
  { date: '10 Avril', label: 'Documents envoyés', done: false },
  { date: '15 Avril', label: 'Début du voyage', done: false },
];

export default function BookingViewDetails({ booking, onCancel }: BookingViewDetailsProps) {
  const sc = statusConfig[booking.status] || statusConfig.pending;
  const StatusIcon = sc.icon;

  return (
    <div className="space-y-6">
      {/* Hero Info */}
      {booking.circuits?.image && (
        <div className="relative h-40 rounded-xl overflow-hidden">
          <img src={booking.circuits.image} alt={booking.circuits.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
            <div>
              <h3 className="text-primary-foreground font-serif text-xl font-bold italic">{booking.circuits?.name}</h3>
              <p className="text-primary-foreground/70 text-sm flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {booking.circuits?.location || 'Madagascar'}
              </p>
            </div>
            <Badge variant="outline" className={`${sc.cls} text-xs`}>
              <StatusIcon className="w-3 h-3 mr-1" /> {sc.label}
            </Badge>
          </div>
        </div>
      )}

      <Tabs defaultValue="details" className="w-full">
        <TabsList className="w-full grid grid-cols-3 bg-secondary/50 rounded-xl p-1">
          <TabsTrigger value="details" className="rounded-lg text-xs data-[state=active]:bg-card data-[state=active]:shadow-sm">Détails</TabsTrigger>
          <TabsTrigger value="participants" className="rounded-lg text-xs data-[state=active]:bg-card data-[state=active]:shadow-sm">Voyageurs</TabsTrigger>
          <TabsTrigger value="timeline" className="rounded-lg text-xs data-[state=active]:bg-card data-[state=active]:shadow-sm">Suivi</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Calendar, label: 'Date de départ', value: new Date(booking.start_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) },
              { icon: Calendar, label: 'Date de retour', value: booking.end_date ? new Date(booking.end_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—' },
              { icon: Clock, label: 'Durée', value: booking.circuits?.duration || '—' },
              { icon: Users, label: 'Voyageurs', value: `${booking.num_participants} personne${booking.num_participants > 1 ? 's' : ''}` },
            ].map((item) => (
              <div key={item.label} className="bg-secondary/30 rounded-xl p-3">
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1 mb-1">
                  <item.icon className="w-3 h-3" /> {item.label}
                </p>
                <p className="font-medium text-sm text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1">
              <CreditCard className="w-3 h-3" /> Détail du prix
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{booking.circuits?.name} × {booking.num_participants}</span>
                <span className="text-foreground">{booking.total_price}€</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Assurance voyage</span>
                <span className="text-foreground">Incluse</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frais de service</span>
                <span className="text-jungle">Offerts</span>
              </div>
              <hr className="border-border my-2" />
              <div className="flex justify-between">
                <span className="font-medium text-foreground">Total</span>
                <span className="font-serif text-xl font-bold text-primary">{booking.total_price}€</span>
              </div>
            </div>
          </div>

          {booking.notes && (
            <div className="bg-accent/5 rounded-xl p-4 border border-accent/10">
              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1 mb-2">
                <MessageSquare className="w-3 h-3" /> Notes
              </p>
              <p className="text-sm text-foreground italic">"{booking.notes}"</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="participants" className="mt-4 space-y-3">
          {(booking.participants || []).map((p: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-secondary/30 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-forest-mid flex items-center justify-center">
                  <span className="text-primary-foreground font-serif font-bold text-sm">
                    {p.name.split(' ').map((n: string) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Mail className="w-3 h-3" /> {p.email}
                  </p>
                </div>
              </div>
              {i === 0 && (
                <Badge variant="outline" className="text-[10px] border-primary/20 text-primary font-mono">Principal</Badge>
              )}
            </motion.div>
          ))}
          {(!booking.participants || booking.participants.length === 0) && (
            <p className="text-center text-muted-foreground text-sm py-6">Aucun participant enregistré</p>
          )}
        </TabsContent>

        <TabsContent value="timeline" className="mt-4">
          <div className="relative pl-6 space-y-4">
            <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
            {timeline.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-start gap-4"
              >
                <div className={`absolute -left-6 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center ${
                  step.done
                    ? 'bg-primary border-primary'
                    : 'bg-card border-border'
                }`}>
                  {step.done && <CheckCircle className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${step.done ? 'text-foreground' : 'text-muted-foreground'}`}>{step.label}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{step.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-border">
        <Button variant="outline" size="sm" className="flex-1 border-border">
          <Download className="w-3.5 h-3.5 mr-1.5" /> Télécharger PDF
        </Button>
        <Button variant="outline" size="sm" className="flex-1 border-border">
          <Printer className="w-3.5 h-3.5 mr-1.5" /> Imprimer
        </Button>
        {(booking.status === 'pending' || booking.status === 'confirmed') && (
          <Button variant="outline" size="sm" className="flex-1 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={onCancel}>
            <XCircle className="w-3.5 h-3.5 mr-1.5" /> Annuler
          </Button>
        )}
      </div>
    </div>
  );
}
