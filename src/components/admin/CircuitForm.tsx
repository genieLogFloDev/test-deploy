import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

interface Circuit {
  id?: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  original_price: number;
  duration_days: number;
  duration_nights: number;
  max_participants: number;
  min_participants: number;
  featured_image: string;
  difficulty: string;
  category: string;
  status: string;
  is_featured: boolean;
  rating: number;
  review_count: number;
  booking_count: number;
  created_at?: string;
  created_by_name?: string;
}

interface CircuitFormProps {
  circuit: Circuit | null;
  onSave: (circuit: Circuit) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function CircuitForm({ circuit, onSave, onCancel, isLoading = false }: CircuitFormProps) {
  const [formData, setFormData] = useState<Partial<Circuit>>({
    name: '',
    slug: '',
    description: '',
    short_description: '',
    price: 0,
    original_price: 0,
    duration_days: 1,
    duration_nights: 0,
    max_participants: 10,
    min_participants: 1,
    featured_image: '',
    difficulty: 'easy',
    category: 'adventure',
    status: 'active',
    is_featured: false,
    rating: 0,
    review_count: 0,
    booking_count: 0
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (circuit) {
      setFormData(circuit);
    } else {
      // Reset form for new circuit
      setFormData({
        name: '',
        slug: '',
        description: '',
        short_description: '',
        price: 0,
        original_price: 0,
        duration_days: 1,
        duration_nights: 0,
        max_participants: 10,
        min_participants: 1,
        featured_image: '',
        difficulty: 'easy',
        category: 'adventure',
        status: 'active',
        is_featured: false,
        rating: 0,
        review_count: 0,
        booking_count: 0
      });
    }
  }, [circuit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'number' ? parseFloat(value) || 0 : value 
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData((prev) => ({ 
      ...prev, 
      name,
      slug: generateSlug(name)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Validate required fields
      if (!formData.name || !formData.description || !formData.price) {
        alert('Veuillez remplir les champs obligatoires');
        return;
      }
      
      const circuitData = {
        ...formData,
        slug: formData.slug || generateSlug(formData.name || ''),
        price: Number(formData.price) || 0,
        original_price: Number(formData.original_price) || 0,
        duration_days: Number(formData.duration_days) || 1,
        duration_nights: Number(formData.duration_nights) || 0,
        max_participants: Number(formData.max_participants) || 10,
        min_participants: Number(formData.min_participants) || 1,
        rating: Number(formData.rating) || 0,
        review_count: Number(formData.review_count) || 0,
        booking_count: Number(formData.booking_count) || 0
      } as Circuit;
      
      await onSave(circuitData);
    } catch (error) {
      console.error('Error saving circuit:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Nom du Circuit *</Label>
          <Input 
            name="name" 
            value={formData.name} 
            onChange={handleNameChange} 
            required 
            className="mt-1.5 bg-white border-border focus:border-forest" 
            placeholder="Ex: Andasibe Discovery"
          />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Slug</Label>
          <Input 
            name="slug" 
            value={formData.slug} 
            onChange={handleChange} 
            className="mt-1.5 bg-white border-border focus:border-forest" 
            placeholder="andasibe-discovery"
          />
        </div>
      </div>

      <div>
        <Label className="text-forest font-mono text-xs uppercase tracking-wider">Description courte *</Label>
        <Input 
          name="short_description" 
          value={formData.short_description} 
          onChange={handleChange} 
          className="mt-1.5 bg-white border-border focus:border-forest" 
          placeholder="Brève description du circuit"
        />
      </div>

      <div>
        <Label className="text-forest font-mono text-xs uppercase tracking-wider">Description complète *</Label>
        <Textarea 
          name="description" 
          value={formData.description} 
          onChange={handleChange} 
          rows={4} 
          className="mt-1.5 bg-white border-border focus:border-forest" 
          placeholder="Description détaillée du circuit..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Prix (€) *</Label>
          <Input 
            name="price" 
            type="number" 
            step="0.01" 
            value={formData.price} 
            onChange={handleChange} 
            required 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Prix original (€)</Label>
          <Input 
            name="original_price" 
            type="number" 
            step="0.01" 
            value={formData.original_price} 
            onChange={handleChange} 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Difficulté</Label>
          <Select value={formData.difficulty} onValueChange={(value) => handleSelectChange('difficulty', value)}>
            <SelectTrigger className="mt-1.5 bg-white border-border">
              <SelectValue placeholder="Sélectionner" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Facile</SelectItem>
              <SelectItem value="medium">Moyen</SelectItem>
              <SelectItem value="hard">Difficile</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Durée (jours) *</Label>
          <Input 
            name="duration_days" 
            type="number" 
            value={formData.duration_days} 
            onChange={handleChange} 
            required 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Nuits</Label>
          <Input 
            name="duration_nights" 
            type="number" 
            value={formData.duration_nights} 
            onChange={handleChange} 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Participants min</Label>
          <Input 
            name="min_participants" 
            type="number" 
            value={formData.min_participants} 
            onChange={handleChange} 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Participants max</Label>
          <Input 
            name="max_participants" 
            type="number" 
            value={formData.max_participants} 
            onChange={handleChange} 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Catégorie</Label>
          <Select value={formData.category} onValueChange={(value) => handleSelectChange('category', value)}>
            <SelectTrigger className="mt-1.5 bg-white border-border">
              <SelectValue placeholder="Sélectionner" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="adventure">Aventure</SelectItem>
              <SelectItem value="cultural">Culturel</SelectItem>
              <SelectItem value="relaxation">Détente</SelectItem>
              <SelectItem value="wildlife">Faune</SelectItem>
              <SelectItem value="photography">Photographie</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">Statut</Label>
          <Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}>
            <SelectTrigger className="mt-1.5 bg-white border-border">
              <SelectValue placeholder="Sélectionner" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Actif</SelectItem>
              <SelectItem value="inactive">Inactif</SelectItem>
              <SelectItem value="draft">Brouillon</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-forest font-mono text-xs uppercase tracking-wider">URL Image</Label>
          <Input 
            name="featured_image" 
            value={formData.featured_image} 
            onChange={handleChange} 
            placeholder="https://example.com/image.jpg" 
            className="mt-1.5 bg-white border-border" 
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch 
          id="is_featured" 
          checked={formData.is_featured} 
          onCheckedChange={(checked) => handleSwitchChange('is_featured', checked)}
        />
        <Label htmlFor="is_featured" className="text-sm font-medium">
          Mettre en vedette
        </Label>
      </div>

      <div className="flex gap-3 pt-4">
        <Button 
          type="submit" 
          disabled={loading || isLoading} 
          className="flex-1 bg-forest hover:bg-forest-mid text-cream font-medium"
        >
          {loading || isLoading ? 'Sauvegarde...' : circuit ? 'Mettre à jour' : 'Créer le circuit'}
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          disabled={loading || isLoading}
        >
          Annuler
        </Button>
      </div>
      <p className="text-center text-gray text-xs font-mono">Mode démo — Les données ne sont pas sauvegardées</p>
    </form>
  );
}
