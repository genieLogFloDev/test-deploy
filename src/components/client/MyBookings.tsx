import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BookingViewDetails from './BookingViewDetails';
import { 
  Eye, Calendar, Users as UsersIcon, Package, MapPin, 
  Clock, Download, MessageSquare, ChevronRight, Filter
} from 'lucide-react';

interface Booking {
  id: string;
  circuit_id: string;
  start_date: string;
  end_date: string;
  num_participants: number;
  total_price: number;
  status: string;
  created_at: string;
  circuits?: { name: string; image: string; duration: string; location: string };
  participants?: { name: string; email: string }[];
  notes?: string;
  payment_status?: string;
}

const mockBookings: Booking[] = [
  { 
    id: '1', circuit_id: '1', start_date: '2024-04-15', end_date: '2024-04-18',
    num_participants: 2, total_price: 500, status: 'confirmed', created_at: '2024-03-15',
    circuits: { name: 'Andasibe Discovery', image: 'https://images.unsplash.com/photo-1504203700686-f21e703e5f1c?w=400&q=80', duration: '3 jours', location: 'Andasibe-Mantadia' },
    participants: [{ name: 'Jean Dupont', email: 'jean@mail.com' }, { name: 'Marie Dupont', email: 'marie@mail.com' }],
    notes: 'Anniversaire de mariage — surprise au dîner svp',
    payment_status: 'paid',
  },
  { 
    id: '2', circuit_id: '2', start_date: '2024-05-20', end_date: '2024-05-25',
    num_participants: 4, total_price: 1600, status: 'pending', created_at: '2024-03-18',
    circuits: { name: 'Allée des Baobabs', image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400&q=80', duration: '5 jours', location: 'Morondava' },
    participants: [{ name: 'Pierre Martin', email: 'pierre@mail.com' }, { name: 'Sophie Martin', email: 'sophie@mail.com' }, { name: 'Lucas Martin', email: 'lucas@mail.com' }, { name: 'Emma Martin', email: 'emma@mail.com' }],
    payment_status: 'partial',
  },
  { 
    id: '3', circuit_id: '3', start_date: '2024-02-10', end_date: '2024-02-17',
    num_participants: 2, total_price: 1500, status: 'completed', created_at: '2024-01-05',
    circuits: { name: 'Paradis Nosy Be', image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80', duration: '7 jours', location: 'Nosy Be' },
    participants: [{ name: 'Jean Dupont', email: 'jean@mail.com' }, { name: 'Marie Dupont', email: 'marie@mail.com' }],
    payment_status: 'paid',
  },
  { 
    id: '4', circuit_id: '1', start_date: '2024-01-10', end_date: '2024-01-13',
    num_participants: 1, total_price: 250, status: 'cancelled', created_at: '2023-12-20',
    circuits: { name: 'Andasibe Discovery', image: 'https://images.unsplash.com/photo-1504203700686-f21e703e5f1c?w=400&q=80', duration: '3 jours', location: 'Andasibe-Mantadia' },
    participants: [{ name: 'Jean Dupont', email: 'jean@mail.com' }],
    payment_status: 'refunded',
  },
];

const statusConfig: Record<string, { cls: string; label: string; dot: string }> = {
  confirmed: { cls: 'bg-jungle/10 text-jungle border-jungle/20', label: 'Confirmé', dot: 'bg-jungle' },
  pending: { cls: 'bg-amber/10 text-amber border-amber/20', label: 'En attente', dot: 'bg-amber' },
  completed: { cls: 'bg-primary/10 text-primary border-primary/20', label: 'Terminé', dot: 'bg-primary' },
  cancelled: { cls: 'bg-destructive/10 text-destructive border-destructive/20', label: 'Annulé', dot: 'bg-destructive' },
};

const paymentLabels: Record<string, { label: string; cls: string }> = {
  paid: { label: 'Payé', cls: 'text-jungle' },
  partial: { label: 'Acompte versé', cls: 'text-amber' },
  refunded: { label: 'Remboursé', cls: 'text-muted-foreground' },
  unpaid: { label: 'Non payé', cls: 'text-destructive' },
};

export default function MyBookings() {
  const [bookings] = useState<Booking[]>(mockBookings);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);
  const counts = {
    all: bookings.length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    pending: bookings.filter(b => b.status === 'pending').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  };

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[
          { key: 'all', label: 'Toutes' },
          { key: 'confirmed', label: 'Confirmées' },
          { key: 'pending', label: 'En attente' },
          { key: 'completed', label: 'Terminées' },
          { key: 'cancelled', label: 'Annulées' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
              filter === f.key
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-card border border-border text-muted-foreground hover:bg-secondary'
            }`}
          >
            {f.label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              filter === f.key ? 'bg-primary-foreground/20' : 'bg-secondary'
            }`}>
              {counts[f.key as keyof typeof counts]}
            </span>
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filtered.length === 0 ? (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground mb-2 font-serif text-lg italic">Aucune réservation trouvée</p>
            <p className="text-sm text-muted-foreground">Essayez un autre filtre ou créez une nouvelle réservation</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {filtered.map((booking, i) => {
              const sc = statusConfig[booking.status] || { cls: 'bg-muted text-muted-foreground', label: booking.status, dot: 'bg-muted-foreground' };
              const pay = paymentLabels[booking.payment_status || 'unpaid'];
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Card className="bg-card border-border hover:shadow-lg transition-all duration-500 group overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        {/* Image */}
                        <div className="relative w-full md:w-48 h-40 md:h-auto shrink-0 overflow-hidden">
                          <img
                            src={booking.circuits?.image}
                            alt={booking.circuits?.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/10 md:bg-gradient-to-l md:from-card/5 md:to-transparent" />
                          <Badge variant="outline" className={`absolute top-3 left-3 ${sc.cls} text-[10px] font-mono uppercase tracking-wider`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} mr-1.5`} />
                            {sc.label}
                          </Badge>
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="font-serif text-xl font-bold text-primary italic">{booking.circuits?.name}</h3>
                                <div className="flex items-center gap-3 mt-1">
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <MapPin className="w-3 h-3" /> {booking.circuits?.location}
                                  </span>
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="w-3 h-3" /> {booking.circuits?.duration}
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-serif text-2xl font-bold text-primary">{booking.total_price}€</p>
                                <p className={`text-[10px] font-mono uppercase tracking-wider ${pay.cls}`}>{pay.label}</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-sm">
                              <span className="flex items-center gap-1.5 text-foreground">
                                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                                {new Date(booking.start_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                              </span>
                              <span className="flex items-center gap-1.5 text-foreground">
                                <UsersIcon className="w-3.5 h-3.5 text-muted-foreground" />
                                {booking.num_participants} voyageur{booking.num_participants > 1 ? 's' : ''}
                              </span>
                              {booking.notes && (
                                <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
                                  <MessageSquare className="w-3 h-3" /> Note ajoutée
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  className="magnetic-btn bg-primary text-primary-foreground hover:bg-forest-mid"
                                  onClick={() => setSelectedBooking(booking)}
                                >
                                  <Eye className="w-3.5 h-3.5 mr-1.5" /> Voir détails
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="bg-card border-border max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle className="text-primary font-serif text-xl italic">Détails de la réservation</DialogTitle>
                                </DialogHeader>
                                {selectedBooking && <BookingViewDetails booking={selectedBooking} onCancel={() => {}} />}
                              </DialogContent>
                            </Dialog>
                            <Button variant="outline" size="sm" className="border-border text-muted-foreground hover:text-primary">
                              <Download className="w-3.5 h-3.5 mr-1.5" /> PDF
                            </Button>
                            {booking.status === 'confirmed' && (
                              <Button variant="outline" size="sm" className="border-border text-muted-foreground hover:text-primary">
                                <MessageSquare className="w-3.5 h-3.5 mr-1.5" /> Contacter
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
