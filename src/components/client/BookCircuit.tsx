import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2, CheckCircle } from 'lucide-react';

interface Participant { name: string; email: string; phone: string; }

const mockCircuits = [
  { id: '1', name: 'Andasibe Discovery', price: 250, duration_days: 3, max_participants: 12, featured_image: '' },
  { id: '2', name: 'Allée des Baobabs', price: 400, duration_days: 5, max_participants: 8, featured_image: '' },
  { id: '3', name: 'Paradis Nosy Be', price: 750, duration_days: 7, max_participants: 6, featured_image: '' },
];

export default function BookCircuit() {
  const [selectedCircuit, setSelectedCircuit] = useState('');
  const [startDate, setStartDate] = useState('');
  const [numParticipants, setNumParticipants] = useState('1');
  const [participants, setParticipants] = useState<Participant[]>([{ name: '', email: '', phone: '' }]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleParticipantChange = (index: number, field: string, value: string) => {
    const updated = [...participants];
    updated[index] = { ...updated[index], [field]: value };
    setParticipants(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSuccess(true);
    setLoading(false);
  };

  const selectedCircuitData = mockCircuits.find(c => c.id === selectedCircuit);

  if (success) {
    return (
      <Card className="bg-white border-border">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-jungle/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-jungle" />
          </div>
          <h3 className="text-forest font-serif text-xl font-semibold italic mb-2">Réservation confirmée !</h3>
          <p className="text-gray text-sm mb-6">Votre demande a été enregistrée. Mode démo.</p>
          <Button onClick={() => setSuccess(false)} className="bg-forest hover:bg-forest-mid text-cream">Nouvelle réservation</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white border-border">
      <CardHeader>
        <CardTitle className="text-forest font-serif italic">Réserver un Circuit</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <Label className="text-forest font-mono text-xs uppercase tracking-wider mb-2 block">Circuit</Label>
              <Select value={selectedCircuit} onValueChange={setSelectedCircuit}>
                <SelectTrigger className="bg-white border-border"><SelectValue placeholder="Choisir un circuit..." /></SelectTrigger>
                <SelectContent>
                  {mockCircuits.map(c => <SelectItem key={c.id} value={c.id}>{c.name} — {c.price}€</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-forest font-mono text-xs uppercase tracking-wider mb-2 block">Date de départ</Label>
              <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required className="bg-white border-border" />
            </div>
            <div>
              <Label className="text-forest font-mono text-xs uppercase tracking-wider mb-2 block">Participants</Label>
              <Input type="number" min="1" value={numParticipants} onChange={e => setNumParticipants(e.target.value)} required className="bg-white border-border" />
            </div>
            {selectedCircuitData && (
              <div className="bg-forest/5 border border-forest/10 rounded-xl p-4 flex flex-col justify-center">
                <p className="text-gray text-xs font-mono uppercase tracking-wider">Prix Total</p>
                <p className="text-forest font-serif text-3xl font-bold">{(selectedCircuitData.price * parseInt(numParticipants)).toFixed(0)}€</p>
              </div>
            )}
          </div>

          <div>
            <Label className="text-forest font-mono text-xs uppercase tracking-wider mb-2 block">Notes</Label>
            <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Demandes spéciales..." rows={3} className="bg-white border-border" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-forest font-mono text-xs uppercase tracking-wider">Détails des participants</Label>
              <Button type="button" variant="outline" size="sm" onClick={() => setParticipants([...participants, { name: '', email: '', phone: '' }])} className="border-forest/20 text-forest hover:bg-forest hover:text-cream">
                <Plus size={14} className="mr-1" /> Ajouter
              </Button>
            </div>
            <div className="space-y-3">
              {participants.map((p, i) => (
                <div key={i} className="bg-cream border border-border rounded-xl p-4 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Label className="text-gray text-xs">Nom complet</Label>
                      <Input value={p.name} onChange={e => handleParticipantChange(i, 'name', e.target.value)} required className="bg-white border-border" />
                    </div>
                    <div>
                      <Label className="text-gray text-xs">Email</Label>
                      <Input type="email" value={p.email} onChange={e => handleParticipantChange(i, 'email', e.target.value)} required className="bg-white border-border" />
                    </div>
                    <div>
                      <Label className="text-gray text-xs">Téléphone</Label>
                      <Input value={p.phone} onChange={e => handleParticipantChange(i, 'phone', e.target.value)} className="bg-white border-border" />
                    </div>
                  </div>
                  {participants.length > 1 && (
                    <Button type="button" variant="outline" size="sm" onClick={() => setParticipants(participants.filter((_, j) => j !== i))} className="border-destructive/20 text-destructive hover:bg-destructive hover:text-cream">
                      <Trash2 size={14} className="mr-1" /> Retirer
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-forest hover:bg-forest-mid text-cream font-medium">
            {loading ? 'Réservation en cours...' : 'Confirmer la réservation'}
          </Button>
          <p className="text-center text-gray text-xs font-mono">Mode démo — Les données ne sont pas sauvegardées</p>
        </form>
      </CardContent>
    </Card>
  );
}
