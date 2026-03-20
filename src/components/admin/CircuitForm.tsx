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
    name: '',
    description: '',
    price: '',
    duration_days: '',
    max_participants: '',
    featured_image: '',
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
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mode démo - simulation de sauvegarde
      console.log('Saving circuit:', formData);
      
      // Simuler une opération asynchrone
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onSave();
    } catch (error) {
      console.error('Error saving circuit:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label className="text-slate-200">Nom du Circuit</Label>
        <Input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="bg-slate-700 border-slate-600 text-white"
        />
      </div>

      <div>
        <Label className="text-slate-200">Description</Label>
        <Textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="bg-slate-700 border-slate-600 text-white"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label className="text-slate-200">Prix (€)</Label>
          <Input
            name="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>
        <div>
          <Label className="text-slate-200">Durée (jours)</Label>
          <Input
            name="duration_days"
            type="number"
            value={formData.duration_days}
            onChange={handleChange}
            required
            className="bg-slate-700 border-slate-600 text-white"
          />
        </div>
      </div>

      <div>
        <Label className="text-slate-200">Participants Maximum</Label>
        <Input
          name="max_participants"
          type="number"
          value={formData.max_participants}
          onChange={handleChange}
          className="bg-slate-700 border-slate-600 text-white"
        />
      </div>

      <div>
        <Label className="text-slate-200">URL Image Principale</Label>
        <Input
          name="featured_image"
          value={formData.featured_image}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className="bg-slate-700 border-slate-600 text-white"
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
        {loading ? 'Sauvegarde...' : circuit ? 'Mettre à jour le circuit' : 'Créer le circuit'}
      </Button>
      
      <div className="text-center text-slate-400 text-sm">
        Mode démo - Les données ne sont pas sauvegardées
      </div>
    </form>
  );
}
