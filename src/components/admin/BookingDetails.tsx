import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface BookingDetailsProps {
  booking: any;
  onUpdate: () => void;
}

interface Participant {
  id: string;
  full_name: string;
  email: string;
  phone: string;
}

export default function BookingDetails({ booking, onUpdate }: BookingDetailsProps) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParticipants();
  }, [booking.id]);

  const fetchParticipants = async () => {
    try {
      const { data } = await supabase
        .from('booking_participants')
        .select('*')
        .eq('booking_id', booking.id);
      setParticipants(data || []);
    } catch (error) {
      console.error('Error fetching participants:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 text-slate-200">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-slate-400 text-sm">Client Name</p>
          <p className="font-semibold">{booking.user_profiles?.full_name}</p>
        </div>
        <div>
          <p className="text-slate-400 text-sm">Email</p>
          <p className="font-semibold">{booking.user_profiles?.email}</p>
        </div>
        <div>
          <p className="text-slate-400 text-sm">Circuit</p>
          <p className="font-semibold">{booking.circuits?.name}</p>
        </div>
        <div>
          <p className="text-slate-400 text-sm">Start Date</p>
          <p className="font-semibold">{new Date(booking.start_date).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="text-slate-400 text-sm">Participants</p>
          <p className="font-semibold">{booking.num_participants}</p>
        </div>
        <div>
          <p className="text-slate-400 text-sm">Total Price</p>
          <p className="font-semibold">${booking.total_price}</p>
        </div>
      </div>

      <div className="border-t border-slate-700 pt-4">
        <h3 className="font-semibold mb-3">Participants</h3>
        {loading ? (
          <p className="text-slate-400">Loading...</p>
        ) : participants.length === 0 ? (
          <p className="text-slate-400">No participants added</p>
        ) : (
          <div className="space-y-2">
            {participants.map((participant) => (
              <div key={participant.id} className="bg-slate-700/50 p-3 rounded">
                <p className="font-semibold">{participant.full_name}</p>
                <p className="text-sm text-slate-400">{participant.email}</p>
                {participant.phone && <p className="text-sm text-slate-400">{participant.phone}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      {booking.notes && (
        <div className="border-t border-slate-700 pt-4">
          <h3 className="font-semibold mb-2">Notes</h3>
          <p className="text-slate-300">{booking.notes}</p>
        </div>
      )}
    </div>
  );
}
