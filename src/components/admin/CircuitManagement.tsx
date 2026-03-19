import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import CircuitForm from './CircuitForm';
import { Plus, Trash2, CreditCard as Edit2 } from 'lucide-react';

interface Circuit {
  id: string;
  name: string;
  description: string;
  price: number;
  duration_days: number;
  max_participants: number;
  featured_image: string;
}

export default function CircuitManagement() {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetchCircuits();
  }, []);

  const fetchCircuits = async () => {
    try {
      const { data } = await supabase.from('circuits').select('*').order('created_at', { ascending: false });
      setCircuits(data || []);
    } catch (error) {
      console.error('Error fetching circuits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this circuit?')) return;
    try {
      await supabase.from('circuits').delete().eq('id', id);
      fetchCircuits();
    } catch (error) {
      console.error('Error deleting circuit:', error);
    }
  };

  const handleSave = () => {
    setIsOpen(false);
    setSelectedCircuit(null);
    fetchCircuits();
  };

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white">Tour Circuits</CardTitle>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => setSelectedCircuit(null)}
              >
                <Plus size={20} className="mr-2" /> Add Circuit
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-white">
                  {selectedCircuit ? 'Edit Circuit' : 'Add New Circuit'}
                </DialogTitle>
              </DialogHeader>
              <CircuitForm circuit={selectedCircuit} onSave={handleSave} />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-slate-400">Loading...</p>
        ) : circuits.length === 0 ? (
          <p className="text-slate-400">No circuits found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {circuits.map((circuit) => (
              <Card key={circuit.id} className="bg-slate-700 border-slate-600">
                {circuit.featured_image && (
                  <img
                    src={circuit.featured_image}
                    alt={circuit.name}
                    className="w-full h-40 object-cover"
                  />
                )}
                <CardContent className="p-4">
                  <h3 className="font-bold text-white mb-2">{circuit.name}</h3>
                  <p className="text-slate-400 text-sm mb-3 line-clamp-2">{circuit.description}</p>
                  <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                    <div>
                      <p className="text-slate-400">Price</p>
                      <p className="text-white font-semibold">${circuit.price}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Duration</p>
                      <p className="text-white font-semibold">{circuit.duration_days} days</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Dialog open={isOpen && selectedCircuit?.id === circuit.id} onOpenChange={setIsOpen}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 bg-slate-600 border-slate-500 text-white hover:bg-slate-500"
                          onClick={() => setSelectedCircuit(circuit)}
                        >
                          <Edit2 size={16} className="mr-1" /> Edit
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-white">Edit Circuit</DialogTitle>
                        </DialogHeader>
                        <CircuitForm circuit={selectedCircuit} onSave={handleSave} />
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-red-600/20 border-red-500 text-red-400 hover:bg-red-600/30"
                      onClick={() => handleDelete(circuit.id)}
                    >
                      <Trash2 size={16} className="mr-1" /> Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
