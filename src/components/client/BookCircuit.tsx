import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';

interface Circuit {
  id: string;
  name: string;
  price: number;
  duration_days: number;
  max_participants: number;
  featured_image: string;
}

interface Participant {
  name: string;
  email: string;
  phone: string;
}

export default function BookCircuit() {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [selectedCircuit, setSelectedCircuit] = useState<string>('');
  const [startDate, setStartDate] = useState('');
  const [numParticipants, setNumParticipants] = useState('1');
  const [participants, setParticipants] = useState<Participant[]>([{ name: '', email: '', phone: '' }]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [circuits_loading, setCircuitsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetchUser();
    fetchCircuits();
  }, []);

  const fetchUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const fetchCircuits = async () => {
    try {
      const { data } = await supabase.from('circuits').select('*');
      setCircuits(data || []);
    } catch (error) {
      console.error('Error fetching circuits:', error);
    } finally {
      setCircuitsLoading(false);
    }
  };

  const handleAddParticipant = () => {
    setParticipants([...participants, { name: '', email: '', phone: '' }]);
  };

  const handleRemoveParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const handleParticipantChange = (index: number, field: string, value: string) => {
    const updated = [...participants];
    updated[index] = { ...updated[index], [field]: value };
    setParticipants(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedCircuit || !startDate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const circuit = circuits.find(c => c.id === selectedCircuit);
      if (!circuit) return;

      const totalPrice = circuit.price * parseInt(numParticipants);

      const { data: booking } = await supabase
        .from('bookings')
        .insert([
          {
            user_id: user.id,
            circuit_id: selectedCircuit,
            start_date: startDate,
            num_participants: parseInt(numParticipants),
            total_price: totalPrice,
            status: 'pending',
            notes: notes,
          },
        ])
        .select()
        .single();

      if (booking) {
        for (const participant of participants) {
          if (participant.name && participant.email) {
            await supabase.from('booking_participants').insert([
              {
                booking_id: booking.id,
                full_name: participant.name,
                email: participant.email,
                phone: participant.phone,
              },
            ]);
          }
        }

        alert('Booking created successfully!');
        setSelectedCircuit('');
        setStartDate('');
        setNumParticipants('1');
        setParticipants([{ name: '', email: '', phone: '' }]);
        setNotes('');
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Error creating booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedCircuitData = circuits.find(c => c.id === selectedCircuit);

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Book a Circuit</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label className="text-slate-200 mb-2 block">Select Circuit</Label>
              <Select value={selectedCircuit} onValueChange={setSelectedCircuit}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Choose a circuit..." />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {circuits_loading ? (
                    <div className="p-2 text-slate-400">Loading...</div>
                  ) : (
                    circuits.map((circuit) => (
                      <SelectItem key={circuit.id} value={circuit.id}>
                        {circuit.name} - ${circuit.price}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-slate-200 mb-2 block">Start Date</Label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>

            <div>
              <Label className="text-slate-200 mb-2 block">Number of Participants</Label>
              <Input
                type="number"
                min="1"
                value={numParticipants}
                onChange={(e) => setNumParticipants(e.target.value)}
                required
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>

            {selectedCircuitData && (
              <div className="bg-slate-700/50 p-4 rounded">
                <p className="text-slate-400 text-sm">Total Price</p>
                <p className="text-2xl font-bold text-white">
                  ${(selectedCircuitData.price * parseInt(numParticipants)).toFixed(2)}
                </p>
              </div>
            )}
          </div>

          <div>
            <Label className="text-slate-200 mb-2 block">Notes</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any special requests or notes..."
              rows={3}
              className="bg-slate-700 border-slate-600 text-white"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-slate-200">Participant Details</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddParticipant}
                className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                <Plus size={16} className="mr-1" /> Add Participant
              </Button>
            </div>

            <div className="space-y-4">
              {participants.map((participant, index) => (
                <div key={index} className="bg-slate-700/50 p-4 rounded space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Label className="text-slate-300 text-sm">Full Name</Label>
                      <Input
                        value={participant.name}
                        onChange={(e) => handleParticipantChange(index, 'name', e.target.value)}
                        required
                        className="bg-slate-600 border-slate-500 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-slate-300 text-sm">Email</Label>
                      <Input
                        type="email"
                        value={participant.email}
                        onChange={(e) => handleParticipantChange(index, 'email', e.target.value)}
                        required
                        className="bg-slate-600 border-slate-500 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-slate-300 text-sm">Phone</Label>
                      <Input
                        value={participant.phone}
                        onChange={(e) => handleParticipantChange(index, 'phone', e.target.value)}
                        className="bg-slate-600 border-slate-500 text-white"
                      />
                    </div>
                  </div>
                  {participants.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveParticipant(index)}
                      className="bg-red-600/20 border-red-500 text-red-400 hover:bg-red-600/30"
                    >
                      <Trash2 size={16} className="mr-1" /> Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? 'Creating Booking...' : 'Create Booking'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
