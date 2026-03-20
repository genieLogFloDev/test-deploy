import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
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

// Données de démonstration
const mockBookings: Booking[] = [
  {
    id: '1',
    user_id: 'user1',
    circuit_id: 'circuit1',
    start_date: '2024-04-15',
    num_participants: 2,
    total_price: 500,
    status: 'confirmed',
    created_at: '2024-03-15',
    circuits: { name: 'Andasibe Discovery' },
    user_profiles: { full_name: 'Jean Dupont', email: 'jean@email.com' }
  },
  {
    id: '2',
    user_id: 'user2',
    circuit_id: 'circuit2',
    start_date: '2024-05-20',
    num_participants: 4,
    total_price: 1200,
    status: 'pending',
    created_at: '2024-03-18',
    circuits: { name: 'Allée des Baobabs' },
    user_profiles: { full_name: 'Marie Martin', email: 'marie@email.com' }
  },
  {
    id: '3',
    user_id: 'user3',
    circuit_id: 'circuit3',
    start_date: '2024-06-10',
    num_participants: 1,
    total_price: 750,
    status: 'cancelled',
    created_at: '2024-03-10',
    circuits: { name: 'Paradis Nosy Be' },
    user_profiles: { full_name: 'Pierre Bernard', email: 'pierre@email.com' }
  }
];

export default function BookingManagement() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const fetchBookings = () => {
    setLoading(true);
    // Simulation de chargement
    setTimeout(() => {
      setBookings(mockBookings);
      setLoading(false);
    }, 500);
  };

  const filteredBookings = bookings.filter(booking => 
    filterStatus === 'all' || booking.status === filterStatus
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Confirmé';
      case 'pending': return 'En attente';
      case 'cancelled': return 'Annulé';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-white">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Réservations</h2>
        <div className="flex gap-4">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48 bg-slate-800 border-slate-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="confirmed">Confirmés</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="cancelled">Annulés</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={fetchBookings}>Actualiser</Button>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id} className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">
                      {booking.circuits?.name}
                    </h3>
                    <Badge className={getStatusColor(booking.status)}>
                      {getStatusText(booking.status)}
                    </Badge>
                  </div>
                  <div className="text-slate-300 space-y-1">
                    <p>Client: {booking.user_profiles?.full_name}</p>
                    <p>Email: {booking.user_profiles?.email}</p>
                    <p>Date: {new Date(booking.start_date).toLocaleDateString('fr-FR')}</p>
                    <p>Participants: {booking.num_participants}</p>
                    <p>Prix: {booking.total_price}€</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        Détails
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-slate-800 border-slate-700">
                      <DialogHeader>
                        <DialogTitle className="text-white">Détails de la réservation</DialogTitle>
                      </DialogHeader>
                      {selectedBooking && (
                        <BookingDetails 
                          booking={selectedBooking} 
                          onUpdate={() => fetchBookings()} 
                        />
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
