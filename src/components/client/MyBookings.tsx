import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import BookingViewDetails from './BookingViewDetails';
import { Eye, Calendar, Users as UsersIcon, Package } from 'lucide-react';

interface Booking {
  id: string;
  circuit_id: string;
  start_date: string;
  num_participants: number;
  total_price: number;
  status: string;
  created_at: string;
  circuits?: { name: string };
}

const mockBookings: Booking[] = [
  { id: '1', circuit_id: '1', start_date: '2024-04-15', num_participants: 2, total_price: 500, status: 'confirmed', created_at: '2024-03-15', circuits: { name: 'Andasibe Discovery' } },
  { id: '2', circuit_id: '2', start_date: '2024-05-20', num_participants: 4, total_price: 1600, status: 'pending', created_at: '2024-03-18', circuits: { name: 'Allée des Baobabs' } },
];

const statusConfig: Record<string, { cls: string; label: string }> = {
  confirmed: { cls: 'bg-jungle/10 text-jungle border-jungle/20', label: 'Confirmé' },
  pending: { cls: 'bg-amber/10 text-amber border-amber/20', label: 'En attente' },
  cancelled: { cls: 'bg-destructive/10 text-destructive border-destructive/20', label: 'Annulé' },
};

export default function MyBookings() {
  const [bookings] = useState<Booking[]>(mockBookings);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  return (
    <div className="space-y-4">
      {bookings.length === 0 ? (
        <Card className="bg-white border-border">
          <CardContent className="p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-forest/6 flex items-center justify-center mx-auto mb-4">
              <Package className="w-7 h-7 text-forest/30" />
            </div>
            <p className="text-gray mb-4">Vous n'avez pas encore de réservation.</p>
            <Button className="bg-forest hover:bg-forest-mid text-cream">Découvrir les circuits</Button>
          </CardContent>
        </Card>
      ) : (
        bookings.map(booking => {
          const sc = statusConfig[booking.status] || { cls: 'bg-muted text-gray', label: booking.status };
          return (
            <Card key={booking.id} className="bg-white border-border hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs text-gray font-mono uppercase tracking-wider">Circuit</p>
                      <p className="font-serif font-bold text-forest italic">{booking.circuits?.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray font-mono uppercase tracking-wider flex items-center gap-1"><Calendar className="w-3 h-3" /> Date</p>
                      <p className="font-medium text-foreground">{new Date(booking.start_date).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray font-mono uppercase tracking-wider flex items-center gap-1"><UsersIcon className="w-3 h-3" /> Pers.</p>
                      <p className="font-medium text-foreground">{booking.num_participants}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray font-mono uppercase tracking-wider">Prix</p>
                      <p className="font-serif font-bold text-forest text-lg">{booking.total_price}€</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={sc.cls}>{sc.label}</Badge>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="border-forest/20 text-forest hover:bg-forest hover:text-cream" onClick={() => setSelectedBooking(booking)}>
                          <Eye className="w-4 h-4 mr-1" /> Détails
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-ivory border-border">
                        <DialogHeader><DialogTitle className="text-forest font-serif italic">Détails de la réservation</DialogTitle></DialogHeader>
                        {selectedBooking && <BookingViewDetails booking={selectedBooking} onCancel={() => {}} />}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
