import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Eye, RefreshCw } from 'lucide-react';
import BookingDetails from './BookingDetails';

interface Booking {
  id: string;
  user_id: string;
  circuit_id: string;
  start_date: string;
  num_participants: number;
  total_price: number;
  status: string;
  created_at: string;
  circuits?: { name: string };
  user_profiles?: { full_name: string; email: string };
}

const mockBookings: Booking[] = [
  { id: '1', user_id: 'user1', circuit_id: 'circuit1', start_date: '2024-04-15', num_participants: 2, total_price: 500, status: 'confirmed', created_at: '2024-03-15', circuits: { name: 'Andasibe Discovery' }, user_profiles: { full_name: 'Jean Dupont', email: 'jean@email.com' } },
  { id: '2', user_id: 'user2', circuit_id: 'circuit2', start_date: '2024-05-20', num_participants: 4, total_price: 1200, status: 'pending', created_at: '2024-03-18', circuits: { name: 'Allée des Baobabs' }, user_profiles: { full_name: 'Marie Martin', email: 'marie@email.com' } },
  { id: '3', user_id: 'user3', circuit_id: 'circuit3', start_date: '2024-06-10', num_participants: 1, total_price: 750, status: 'cancelled', created_at: '2024-03-10', circuits: { name: 'Paradis Nosy Be' }, user_profiles: { full_name: 'Pierre Bernard', email: 'pierre@email.com' } },
];

const statusConfig: Record<string, { badge: string; label: string }> = {
  confirmed: { badge: 'bg-jungle/10 text-jungle border-jungle/20', label: 'Confirmé' },
  pending: { badge: 'bg-amber/10 text-amber border-amber/20', label: 'En attente' },
  cancelled: { badge: 'bg-destructive/10 text-destructive border-destructive/20', label: 'Annulé' },
};

export default function BookingManagement() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const fetchBookings = () => {
    setLoading(true);
    setTimeout(() => { setBookings(mockBookings); setLoading(false); }, 500);
  };

  const filteredBookings = bookings.filter(b => filterStatus === 'all' || b.status === filterStatus);

  if (loading) {
    return <div className="flex items-center justify-center p-12"><div className="text-forest font-serif italic">Chargement...</div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-serif font-semibold text-forest italic">Gestion des Réservations</h2>
        <div className="flex gap-3">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48 bg-white border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="confirmed">Confirmés</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="cancelled">Annulés</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={fetchBookings} variant="outline" className="border-border text-gray hover:text-forest">
            <RefreshCw className="w-4 h-4 mr-2" /> Actualiser
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredBookings.map((booking) => {
          const sc = statusConfig[booking.status] || { badge: 'bg-muted text-gray', label: booking.status };
          return (
            <Card key={booking.id} className="bg-white border-border hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-serif font-semibold text-forest italic">{booking.circuits?.name}</h3>
                      <Badge variant="outline" className={sc.badge}>{sc.label}</Badge>
                    </div>
                    <div className="text-gray space-y-0.5 text-sm">
                      <p>Client: <span className="text-foreground font-medium">{booking.user_profiles?.full_name}</span></p>
                      <p>Email: <span className="text-foreground">{booking.user_profiles?.email}</span></p>
                      <div className="flex gap-6 mt-2">
                        <p>Date: <span className="font-medium text-foreground">{new Date(booking.start_date).toLocaleDateString('fr-FR')}</span></p>
                        <p>Participants: <span className="font-medium text-foreground">{booking.num_participants}</span></p>
                        <p>Prix: <span className="font-serif font-bold text-forest text-base">{booking.total_price}€</span></p>
                      </div>
                    </div>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="border-forest/20 text-forest hover:bg-forest hover:text-cream" onClick={() => setSelectedBooking(booking)}>
                        <Eye className="w-4 h-4 mr-1" /> Détails
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-ivory border-border">
                      <DialogHeader>
                        <DialogTitle className="text-forest font-serif italic">Détails de la réservation</DialogTitle>
                      </DialogHeader>
                      {selectedBooking && <BookingDetails booking={selectedBooking} onUpdate={fetchBookings} />}
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
