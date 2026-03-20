import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface CircuitFormProps {
  circuit: any;
  onSave: () => void;
}

export default function CircuitForm({ circuit, onSave }: CircuitFormProps) {
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', duration_days: '', max_participants: '', featured_image: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (circuit) {
      setFormData({
        name: circuit.name,
        description: circuit.description || '',
        price: circuit.price.toString(),
        duration_days: circuit.duration_days.toString(),
        max_participants: circuit.max_participants?.toString() || '',
        featured_image: circuit.featured_image || '',
      });
    }
  }, [circuit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    onSave();
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label className="text-forest font-mono text-xs uppercase tracking-wider">Nom du Circuit</Label>
        <Input name="name" value={formData.name} onChange={handleChange} required className="mt-1.5 bg-white border-border focus:border-forest" />
      </div>
      <div>
        <Label className="text-forest font-mono text-xs uppercase tracking-wider">Description</Label>
        <Textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="mt-1.5 bg-white border-border focus:border-forest" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Prix (€)</Label>
          <Input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} required className="mt-1.5 bg-white border-border" />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Durée (jours)</Label>
          <Input name="duration_days" type="number" value={formData.duration_days} onChange={handleChange} required className="mt-1.5 bg-white border-border" />
        </div>
      </div>
      <div>
        <Label className="text-forest font-mono text-xs uppercase tracking-wider">Participants Maximum</Label>
        <Input name="max_participants" type="number" value={formData.max_participants} onChange={handleChange} className="mt-1.5 bg-white border-border" />
      </div>
      <div>
        <Label className="text-forest font-mono text-xs uppercase tracking-wider">URL Image Principale</Label>
        <Input name="featured_image" value={formData.featured_image} onChange={handleChange} placeholder="https://example.com/image.jpg" className="mt-1.5 bg-white border-border" />
      </div>
      <Button type="submit" disabled={loading} className="w-full bg-forest hover:bg-forest-mid text-cream font-medium">
        {loading ? 'Sauvegarde...' : circuit ? 'Mettre à jour' : 'Créer le circuit'}
      </Button>
      <p className="text-center text-gray text-xs font-mono">Mode démo — Les données ne sont pas sauvegardées</p>
    </form>
  );
}
