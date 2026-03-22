import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Eye, RefreshCw, Calendar, Users, DollarSign } from 'lucide-react';
import BookingDetails from './BookingDetails';
import adminApi from '@/services/adminApi';

interface Booking {
  id: number;
  booking_reference: string;
  user_id: number;
  circuit_id: number;
  start_date: string;
  end_date: string;
  num_participants: number;
  total_price: number;
  final_price: number;
  status: string;
  payment_status: string;
  created_at: string;
  customer_name: string;
  circuit_name: string;
  duration: number;
}

const mockBookings: Booking[] = [
  { id: 1, booking_reference: 'MTA-2024-001', user_id: 1, circuit_id: 1, start_date: '2024-04-15', end_date: '2024-04-17', num_participants: 2, total_price: 500, final_price: 500, status: 'confirmed', payment_status: 'paid', created_at: '2024-03-15', customer_name: 'Jean Dupont', circuit_name: 'Andasibe Discovery', duration: 3 },
  { id: 2, booking_reference: 'MTA-2024-002', user_id: 2, circuit_id: 2, start_date: '2024-05-20', end_date: '2024-05-20', num_participants: 4, total_price: 1200, final_price: 1200, status: 'pending', payment_status: 'pending', created_at: '2024-03-18', customer_name: 'Marie Martin', circuit_name: 'Allée des Baobabs', duration: 1 },
  { id: 3, booking_reference: 'MTA-2024-003', user_id: 3, circuit_id: 3, start_date: '2024-06-10', end_date: '2024-06-15', num_participants: 1, total_price: 750, final_price: 750, status: 'cancelled', payment_status: 'refunded', created_at: '2024-03-10', customer_name: 'Pierre Bernard', circuit_name: 'Paradis Nosy Be', duration: 5 },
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

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await adminApi.getBookings({ status: filterStatus });
      setBookings(adminApi.transformBookings(response.data.bookings));
    } catch (error) {
      console.error('Error fetching bookings:', error);
      // Fallback vers données mockées
      setBookings(mockBookings);
    } finally {
      setLoading(false);
    }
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
                      <h3 className="text-lg font-serif font-semibold text-forest italic">{booking.circuit_name}</h3>
                      <Badge variant="outline" className={sc.badge}>{sc.label}</Badge>
                    </div>
                    <div className="text-gray space-y-0.5 text-sm">
                      <p>Client: <span className="text-foreground font-medium">{booking.customer_name}</span></p>
                      <p>Référence: <span className="text-foreground">{booking.booking_reference}</span></p>
                      <div className="flex gap-6 mt-2">
                        <p>Date: <span className="font-medium text-foreground">{new Date(booking.start_date).toLocaleDateString('fr-FR')}</span></p>
                        <p>Participants: <span className="font-medium text-foreground">{booking.num_participants}</span></p>
                        <p>Prix: <span className="font-serif font-bold text-forest text-base">{booking.final_price}€</span></p>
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
