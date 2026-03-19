import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import BookingViewDetails from './BookingViewDetails';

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

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (user) {
        fetchBookings(user.id);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const fetchBookings = async (userId: string) => {
    try {
      const { data } = await supabase
        .from('bookings')
        .select('*, circuits(name)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await supabase
        .from('bookings')
        .update({ status: 'cancelled', updated_at: new Date().toISOString() })
        .eq('id', bookingId);
      if (user) {
        fetchBookings(user.id);
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'cancelled':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  if (loading) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-6">
          <p className="text-slate-400">Loading your bookings...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.length === 0 ? (
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6 text-center">
            <p className="text-slate-400 mb-4">You haven't made any bookings yet.</p>
            <Button className="bg-blue-600 hover:bg-blue-700">Browse Circuits</Button>
          </CardContent>
        </Card>
      ) : (
        bookings.map((booking) => (
          <Card key={booking.id} className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div>
                  <p className="text-slate-400 text-sm">Circuit</p>
                  <p className="font-bold text-white">{booking.circuits?.name}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Start Date</p>
                  <p className="font-bold text-white">{new Date(booking.start_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Participants</p>
                  <p className="font-bold text-white">{booking.num_participants}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Total Price</p>
                  <p className="font-bold text-white">${booking.total_price}</p>
                </div>
                <div className="flex items-center justify-between">
                  <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-slate-800 border-slate-700">
                      <DialogHeader>
                        <DialogTitle className="text-white">Booking Details</DialogTitle>
                      </DialogHeader>
                      {selectedBooking && (
                        <BookingViewDetails
                          booking={selectedBooking}
                          onCancel={() => {
                            handleCancel(selectedBooking.id);
                            setSelectedBooking(null);
                          }}
                        />
                      )}
                    </DialogContent>
                  </Dialog>
                  {booking.status === 'pending' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-red-600/20 border-red-500 text-red-400 hover:bg-red-600/30"
                      onClick={() => handleCancel(booking.id)}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
