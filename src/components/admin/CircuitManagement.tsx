import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import CircuitForm from './CircuitForm';
import { Plus, Trash2, Edit2, Clock, Users, ImageIcon } from 'lucide-react';

interface Circuit {
  id: string;
  name: string;
  description: string;
  price: number;
  duration_days: number;
  max_participants: number;
  featured_image: string;
}

const mockCircuits: Circuit[] = [
  { id: '1', name: 'Andasibe Discovery', description: 'Explorez la forêt tropicale et découvrez les lémuriens dans leur habitat naturel.', price: 250, duration_days: 3, max_participants: 12, featured_image: '' },
  { id: '2', name: 'Allée des Baobabs', description: 'Un voyage inoubliable à travers les paysages majestueux de Madagascar.', price: 400, duration_days: 5, max_participants: 8, featured_image: '' },
  { id: '3', name: 'Paradis Nosy Be', description: 'Plages paradisiaques et eaux cristallines pour un séjour de rêve.', price: 750, duration_days: 7, max_participants: 6, featured_image: '' },
];

export default function CircuitManagement() {
  const [circuits] = useState<Circuit[]>(mockCircuits);
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce circuit ?')) return;
    console.log('Delete:', id);
  };

  const handleSave = () => {
    setIsOpen(false);
    setSelectedCircuit(null);
  };

  return (
    <Card className="bg-white border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-forest font-serif italic">Circuits Touristiques</CardTitle>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-forest hover:bg-forest-mid text-cream" onClick={() => setSelectedCircuit(null)}>
                <Plus size={18} className="mr-2" /> Ajouter
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-ivory border-border max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-forest font-serif italic">
                  {selectedCircuit ? 'Modifier le Circuit' : 'Nouveau Circuit'}
                </DialogTitle>
              </DialogHeader>
              <CircuitForm circuit={selectedCircuit} onSave={handleSave} />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {circuits.map((circuit) => (
            <Card key={circuit.id} className="border-border overflow-hidden group hover:shadow-md transition-shadow duration-300">
              {/* Image placeholder */}
              <div className="h-40 bg-gradient-to-br from-forest/10 to-moss/10 flex items-center justify-center">
                {circuit.featured_image ? (
                  <img src={circuit.featured_image} alt={circuit.name} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-10 h-10 text-forest/20" />
                )}
              </div>
              <CardContent className="p-5">
                <h3 className="font-serif font-bold text-forest italic text-lg mb-1">{circuit.name}</h3>
                <p className="text-gray text-sm line-clamp-2 mb-4">{circuit.description}</p>
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <span className="font-serif text-xl font-bold text-forest">{circuit.price}€</span>
                  <span className="text-gray flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {circuit.duration_days}j</span>
                  <span className="text-gray flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {circuit.max_participants}</span>
                </div>
                <div className="flex gap-2">
                  <Dialog open={isOpen && selectedCircuit?.id === circuit.id} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="flex-1 border-forest/20 text-forest hover:bg-forest hover:text-cream" onClick={() => setSelectedCircuit(circuit)}>
                        <Edit2 size={14} className="mr-1" /> Modifier
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-ivory border-border max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-forest font-serif italic">Modifier le Circuit</DialogTitle>
                      </DialogHeader>
                      <CircuitForm circuit={selectedCircuit} onSave={handleSave} />
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" size="sm" className="border-destructive/20 text-destructive hover:bg-destructive hover:text-cream" onClick={() => handleDelete(circuit.id)}>
                    <Trash2 size={14} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
