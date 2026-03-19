import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';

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
      if (circuit) {
        await supabase
          .from('circuits')
          .update({
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            duration_days: parseInt(formData.duration_days),
            max_participants: formData.max_participants ? parseInt(formData.max_participants) : null,
            featured_image: formData.featured_image,
          })
          .eq('id', circuit.id);
      } else {
        await supabase.from('circuits').insert([
          {
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            duration_days: parseInt(formData.duration_days),
            max_participants: formData.max_participants ? parseInt(formData.max_participants) : null,
            featured_image: formData.featured_image,
          },
        ]);
      }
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
        <Label className="text-slate-200">Circuit Name</Label>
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
          <Label className="text-slate-200">Price ($)</Label>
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
          <Label className="text-slate-200">Duration (days)</Label>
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
        <Label className="text-slate-200">Max Participants</Label>
        <Input
          name="max_participants"
          type="number"
          value={formData.max_participants}
          onChange={handleChange}
          className="bg-slate-700 border-slate-600 text-white"
        />
      </div>

      <div>
        <Label className="text-slate-200">Featured Image URL</Label>
        <Input
          name="featured_image"
          value={formData.featured_image}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className="bg-slate-700 border-slate-600 text-white"
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
        {loading ? 'Saving...' : circuit ? 'Update Circuit' : 'Create Circuit'}
      </Button>
    </form>
  );
}
