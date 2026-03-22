import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Trash2, Edit2, Clock, Users, ImageIcon, RefreshCw, Search, Star, MapPin, TrendingUp } from 'lucide-react';
import adminApi from '@/services/adminApi';
import CircuitForm from './CircuitForm';
import { useToast } from '@/hooks/use-toast';

interface Circuit {
  id: number;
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
  created_at: string;
  created_by_name?: string;
}

const mockCircuits: Circuit[] = [
  { id: 1, name: 'Andasibe Discovery', slug: 'andasibe-discovery', description: 'Explorez la forêt tropicale et découvrez les lémuriens dans leur habitat naturel.', short_description: 'Aventure 3 jours dans la forêt tropicale', price: 250, original_price: 300, duration_days: 3, duration_nights: 2, max_participants: 12, min_participants: 2, featured_image: '', difficulty: 'easy', category: 'adventure', status: 'active', is_featured: true, rating: 4.5, review_count: 12, booking_count: 45, created_at: '2024-01-15' },
  { id: 2, name: 'Allée des Baobabs', slug: 'allee-des-baobabs', description: 'Un voyage inoubliable à travers les paysages majestueux de Madagascar.', short_description: 'Journée découverte des baobabs', price: 180, original_price: 200, duration_days: 1, duration_nights: 0, max_participants: 20, min_participants: 1, featured_image: '', difficulty: 'easy', category: 'cultural', status: 'active', is_featured: true, rating: 4.8, review_count: 28, booking_count: 120, created_at: '2024-02-10' },
  { id: 3, name: 'Paradis Nosy Be', slug: 'paradis-nosy-be', description: 'Plages paradisiaques et eaux cristallines pour un séjour de rêve.', short_description: '5 jours de détente sur les plages', price: 450, original_price: 550, duration_days: 5, duration_nights: 4, max_participants: 15, min_participants: 2, featured_image: '', difficulty: 'medium', category: 'relaxation', status: 'active', is_featured: true, rating: 4.7, review_count: 35, booking_count: 78, created_at: '2024-03-01' },
];

const categoryGradients: Record<string, string> = {
  adventure: 'from-emerald-900/80 via-teal-800/60 to-emerald-600/40',
  cultural: 'from-amber-900/80 via-orange-700/60 to-yellow-600/40',
  relaxation: 'from-cyan-900/80 via-blue-700/60 to-sky-500/40',
  default: 'from-stone-800/80 via-stone-600/60 to-stone-400/40',
};

const categoryPatterns: Record<string, string> = {
  adventure: '🌿',
  cultural: '🏛️',
  relaxation: '🌊',
  default: '✦',
};

export default function CircuitManagement() {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [filteredCircuits, setFilteredCircuits] = useState<Circuit[]>([]);
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchCircuits();
  }, [filterStatus]);

  useEffect(() => {
    const filtered = circuits.filter(circuit => {
      const matchesSearch = circuit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           circuit.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || circuit.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
    setFilteredCircuits(filtered);
  }, [circuits, searchTerm, filterStatus]);

  const fetchCircuits = async () => {
    setIsLoading(true);
    try {
      const response = await adminApi.getCircuits({ status: filterStatus });
      setCircuits(response.data?.circuits || []);
    } catch (error) {
      console.error('Error fetching circuits:', error);
      toast({ 
        title: 'Erreur de chargement', 
        description: 'Impossible de charger les circuits depuis la base de données.', 
        variant: 'destructive' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => { setSelectedCircuit(null); setIsOpen(true); };
  const handleEdit = (circuit: Circuit) => { setSelectedCircuit(circuit); setIsOpen(true); };

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce circuit ?')) return;
    setIsLoading(true);
    try {
      await adminApi.deleteCircuit(id);
      setCircuits(prev => prev.filter(c => c.id !== id));
      toast({ 
        title: 'Succès', 
        description: 'Circuit supprimé avec succès',
        variant: 'default'
      });
    } catch (error) {
      console.error('Error deleting circuit:', error);
      toast({ 
        title: 'Erreur', 
        description: 'Impossible de supprimer le circuit. Vérifiez la connexion à la base de données.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (circuitData: Circuit) => {
    setIsFormLoading(true);
    try {
      if (selectedCircuit?.id) {
        // Update existing circuit
        const updatedCircuit = await adminApi.updateCircuit(selectedCircuit.id, circuitData);
        setCircuits(prev => prev.map(c => 
          c.id === selectedCircuit.id 
            ? { ...c, ...circuitData, ...updatedCircuit.data } 
            : c
        ));
        toast({ 
          title: 'Succès', 
          description: 'Circuit mis à jour avec succès',
          variant: 'default'
        });
      } else {
        // Create new circuit
        const newCircuit = await adminApi.createCircuit(circuitData);
        const circuitWithId = {
          ...circuitData,
          ...newCircuit.data
        };
        setCircuits(prev => [...prev, circuitWithId]);
        toast({ 
          title: 'Succès', 
          description: 'Circuit créé avec succès',
          variant: 'default'
        });
      }
      
      setIsOpen(false);
      setSelectedCircuit(null);
    } catch (error) {
      console.error('Error saving circuit:', error);
      toast({ 
        title: 'Erreur', 
        description: 'Impossible de sauvegarder le circuit. Vérifiez la connexion à la base de données.',
        variant: 'destructive'
      });
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleCancel = () => { setIsOpen(false); setSelectedCircuit(null); };

  const difficultyConfig: Record<string, { label: string; color: string; dot: string }> = {
    easy:   { label: 'Facile',    color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', dot: 'bg-emerald-500' },
    medium: { label: 'Modéré',    color: 'bg-amber-50 text-amber-700 border border-amber-200',       dot: 'bg-amber-500' },
    hard:   { label: 'Difficile', color: 'bg-rose-50 text-rose-700 border border-rose-200',           dot: 'bg-rose-500' },
  };

  const statusConfig: Record<string, { label: string; color: string }> = {
    active:   { label: 'Actif',      color: 'bg-teal-50 text-teal-700 border border-teal-200' },
    inactive: { label: 'Inactif',    color: 'bg-slate-100 text-slate-500 border border-slate-200' },
    draft:    { label: 'Brouillon',  color: 'bg-violet-50 text-violet-600 border border-violet-200' },
  };

  const totalBookings = circuits.reduce((s, c) => s + c.booking_count, 0);
  const activeCount = circuits.filter(c => c.status === 'active').length;
  const avgRating = circuits.length ? (circuits.reduce((s, c) => s + c.rating, 0) / circuits.length).toFixed(1) : '—';

  return (
    <div className="min-h-screen bg-[#f7f5f0] font-['Georgia',serif]">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-end justify-between">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-1 font-sans">Administration</p>
            <h1 className="text-3xl text-stone-800 italic font-light tracking-tight">Circuits Touristiques</h1>
          </div>
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white text-sm px-5 py-2.5 rounded-full transition-colors font-sans tracking-wide"
          >
            <Plus size={15} />
            Nouveau circuit
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: <MapPin size={16} />, value: circuits.length, label: 'Circuits total', accent: 'text-stone-800' },
            { icon: <TrendingUp size={16} />, value: totalBookings, label: 'Réservations', accent: 'text-teal-700' },
            { icon: <Star size={16} />, value: avgRating, label: 'Note moyenne', accent: 'text-amber-600' },
          ].map(({ icon, value, label, accent }) => (
            <div key={label} className="bg-white rounded-2xl border border-stone-100 px-6 py-5 flex items-center gap-4 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-400">
                {icon}
              </div>
              <div>
                <p className={`text-2xl font-light ${accent} italic`}>{value}</p>
                <p className="text-xs text-stone-400 font-sans tracking-wide mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Rechercher un circuit…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-stone-200 rounded-full w-full text-sm text-stone-700 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-300 font-sans"
            />
          </div>

          <div className="flex gap-1 bg-white border border-stone-200 rounded-full p-1 text-xs font-sans">
            {['all', 'active', 'inactive', 'draft'].map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-4 py-1.5 rounded-full transition-colors ${
                  filterStatus === s
                    ? 'bg-stone-900 text-white'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                {{ all: 'Tous', active: 'Actifs', inactive: 'Inactifs', draft: 'Brouillons' }[s]}
              </button>
            ))}
          </div>

          <button
            onClick={fetchCircuits}
            className="w-9 h-9 flex items-center justify-center bg-white border border-stone-200 rounded-full text-stone-400 hover:text-stone-700 hover:border-stone-300 transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCircuits.map((circuit) => {
            const gradient = categoryGradients[circuit.category] ?? categoryGradients.default;
            const emoji = categoryPatterns[circuit.category] ?? categoryPatterns.default;
            const diff = difficultyConfig[circuit.difficulty] ?? { label: circuit.difficulty, color: 'bg-stone-100 text-stone-600 border border-stone-200', dot: 'bg-stone-400' };
            const stat = statusConfig[circuit.status] ?? { label: circuit.status, color: 'bg-stone-100 text-stone-500 border border-stone-200' };
            const discount = circuit.original_price > circuit.price
              ? Math.round((1 - circuit.price / circuit.original_price) * 100)
              : null;

            return (
              <div
                key={circuit.id}
                className="group bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Card image / banner */}
                <div className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
                  {circuit.featured_image ? (
                    <img src={circuit.featured_image} alt={circuit.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-5xl opacity-30 select-none">{emoji}</span>
                  )}

                  {/* Top-right actions — revealed on hover */}
                  <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(circuit)}
                      className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-stone-600 hover:bg-white hover:text-stone-900 transition-colors shadow-sm"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(circuit.id)}
                      className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-rose-400 hover:bg-white hover:text-rose-600 transition-colors shadow-sm"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  {/* Featured ribbon */}
                  {circuit.is_featured && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-amber-400/90 backdrop-blur-sm text-amber-900 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full font-sans">
                        Vedette
                      </span>
                    </div>
                  )}

                  {/* Discount badge */}
                  {discount && (
                    <div className="absolute bottom-3 right-3 bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full font-sans">
                      −{discount}%
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5">
                  {/* Badges */}
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className={`text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full font-sans ${stat.color}`}>
                      {stat.label}
                    </span>
                    <span className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full font-sans ${diff.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${diff.dot}`} />
                      {diff.label}
                    </span>
                  </div>

                  {/* Name + description */}
                  <h3 className="text-stone-800 text-lg italic font-light leading-snug mb-1.5">
                    {circuit.name}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed line-clamp-2 font-sans mb-4 flex-1">
                    {circuit.short_description}
                  </p>

                  {/* Price row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl italic text-stone-800 font-light">{circuit.price}€</span>
                      {circuit.original_price > circuit.price && (
                        <span className="text-sm text-stone-300 line-through font-sans">{circuit.original_price}€</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-stone-400 font-sans">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {circuit.duration_days}j
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={12} /> max {circuit.max_participants}
                      </span>
                    </div>
                  </div>

                  {/* Footer stats */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs font-sans">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-stone-700 font-medium">{circuit.rating}</span>
                      <span className="text-stone-300 mx-1">·</span>
                      <span className="text-stone-400">{circuit.review_count} avis</span>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-stone-300 font-sans bg-stone-50 px-2.5 py-1 rounded-full border border-stone-100">
                      {circuit.category}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Empty state */}
          {filteredCircuits.length === 0 && !isLoading && (
            <div className="col-span-full py-20 flex flex-col items-center gap-3 text-stone-300">
              <MapPin size={36} />
              <p className="text-sm font-sans tracking-wide">
                {searchTerm ? 'Aucun circuit trouvé pour cette recherche' : 'Aucun circuit trouvé'}
              </p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-xs text-stone-400 hover:text-stone-600 underline"
                >
                  Effacer la recherche
                </button>
              )}
            </div>
          )}
          
          {/* Loading state */}
          {isLoading && (
            <div className="col-span-full py-20 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-stone-400">
                <RefreshCw size={24} className="animate-spin" />
                <p className="text-sm font-sans tracking-wide">Chargement...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#f7f5f0] border-stone-200 max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-stone-800 text-xl italic font-light">
              {selectedCircuit ? 'Modifier le circuit' : 'Nouveau circuit'}
            </DialogTitle>
          </DialogHeader>
          <CircuitForm
            circuit={selectedCircuit}
            onSave={handleSave}
            onCancel={handleCancel}
            isLoading={isFormLoading}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
