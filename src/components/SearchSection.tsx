import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Clock, Star, Filter, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { type Lang, texts } from '@/lib/i18n';

interface SearchResult {
  id: string; type: 'circuit' | 'destination' | 'activity' | 'article'; title: string; description: string;
  location?: string; price?: number; duration?: string; rating?: number; image: string; tags: string[];
  category?: string; difficulty?: string;
}

const mockResults: SearchResult[] = [
  { id: '1', type: 'circuit', title: 'Andasibe Discovery', description: "Découverte des lémuriens et forêt tropicale dans le parc national d'Andasibe.", location: 'Andasibe', price: 250, duration: '3 jours', rating: 4.8, image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop', tags: ['lémuriens', 'forêt'], category: 'nature', difficulty: 'Facile' },
  { id: '2', type: 'destination', title: 'Allée des Baobabs', description: 'Site emblématique avec ses baobabs centenaires spectaculaires.', location: 'Morondava', image: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=400&h=300&fit=crop', tags: ['baobabs', 'photographie'], category: 'paysage' },
  { id: '3', type: 'activity', title: 'Randonnée hauts plateaux', description: 'Expédition à travers les paysages spectaculaires des hauts plateaux.', location: 'Antananarivo', price: 80, duration: '1 journée', rating: 4.6, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop', tags: ['randonnée', 'aventure'], category: 'sport', difficulty: 'Moyen' },
  { id: '4', type: 'circuit', title: 'Paradis Nosy Be', description: 'Séjour paradisiaque sur les plages de sable blanc de Nosy Be.', location: 'Nosy Be', price: 750, duration: '7 jours', rating: 4.9, image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop', tags: ['plage', 'plongée'], category: 'mer', difficulty: 'Facile' },
  { id: '5', type: 'article', title: 'Quand partir à Madagascar ?', description: 'Découvrez les meilleures périodes pour visiter chaque région.', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', tags: ['conseils', 'climat'], category: 'conseils' },
];

const categories = [{ value: 'all', label: 'Toutes' }, { value: 'nature', label: 'Nature' }, { value: 'paysage', label: 'Paysages' }, { value: 'sport', label: 'Sports' }, { value: 'mer', label: 'Mer' }, { value: 'conseils', label: 'Conseils' }];
const types = [{ value: 'all', label: 'Tous' }, { value: 'circuit', label: 'Circuits' }, { value: 'destination', label: 'Destinations' }, { value: 'activity', label: 'Activités' }, { value: 'article', label: 'Articles' }];

const typeLabels: Record<string, string> = { circuit: 'Circuit', destination: 'Destination', activity: 'Activité', article: 'Article' };

interface SearchSectionProps { lang: Lang; }

const SearchSection = ({ lang }: SearchSectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [results, setResults] = useState<SearchResult[]>(mockResults);

  useEffect(() => {
    setResults(mockResults.filter(r => {
      const s = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.tags.some(t => t.includes(searchTerm.toLowerCase()));
      const c = selectedCat === 'all' || r.category === selectedCat;
      const t = selectedType === 'all' || r.type === selectedType;
      const p = !r.price || (r.price >= priceRange[0] && r.price <= priceRange[1]);
      const d = selectedDifficulty.length === 0 || !r.difficulty || selectedDifficulty.includes(r.difficulty);
      return s && c && t && p && d;
    }));
  }, [searchTerm, selectedCat, selectedType, priceRange, selectedDifficulty]);

  const clearAll = () => { setSearchTerm(''); setSelectedCat('all'); setSelectedType('all'); setPriceRange([0, 1000]); setSelectedDifficulty([]); };

  const renderStars = (r?: number) => r ? Array.from({ length: 5 }, (_, i) => <Star key={i} className={`w-3 h-3 ${i < Math.floor(r) ? 'fill-gold text-gold' : 'text-border'}`} />) : null;

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-20 left-0 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            Recherche
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic mb-4">Trouvez votre aventure</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Explorez nos circuits, destinations et activités</p>
        </motion.div>

        {/* Search */}
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground/40 w-5 h-5" />
            <Input placeholder="Rechercher des circuits, destinations..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              className="pl-14 pr-5 h-14 text-base rounded-2xl border-primary/10 bg-card shadow-md focus:shadow-lg focus:border-primary/20 transition-all" />
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-10 bg-card rounded-2xl border border-primary/[0.06] shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[0.68rem] tracking-[0.12em] uppercase text-muted-foreground">Filtres</span>
            <Button variant="ghost" size="sm" onClick={() => setShowFilters(!showFilters)} className="text-muted-foreground hover:text-primary gap-1.5 text-xs">
              <Filter className="w-3.5 h-3.5" />{showFilters ? 'Masquer' : 'Afficher'}
            </Button>
          </div>

          {showFilters && (
            <div className="space-y-5 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="h-11 rounded-xl border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>{types.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}</SelectContent>
                </Select>
                <Select value={selectedCat} onValueChange={setSelectedCat}>
                  <SelectTrigger className="h-11 rounded-xl border-border"><SelectValue /></SelectTrigger>
                  <SelectContent>{categories.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent>
                </Select>
                <div>
                  <label className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground mb-2 block">Prix: {priceRange[0]}€ – {priceRange[1]}€</label>
                  <Slider value={priceRange} onValueChange={setPriceRange} max={1000} step={50} className="mt-3" />
                </div>
                <div>
                  <label className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground mb-2 block">Difficulté</label>
                  <div className="space-y-2">
                    {['Facile', 'Moyen', 'Difficile'].map(d => (
                      <div key={d} className="flex items-center gap-2">
                        <Checkbox id={d} checked={selectedDifficulty.includes(d)} onCheckedChange={checked => {
                          setSelectedDifficulty(checked ? [...selectedDifficulty, d] : selectedDifficulty.filter(x => x !== d));
                        }} />
                        <label htmlFor={d} className="text-sm text-muted-foreground">{d}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button variant="ghost" size="sm" onClick={clearAll} className="text-muted-foreground hover:text-primary gap-1.5">
                  <X className="w-3.5 h-3.5" /> Effacer
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        <p className="text-center text-xs text-muted-foreground mb-8">{results.length} résultat{results.length > 1 ? 's' : ''}</p>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {results.map((r, i) => (
            <motion.article key={r.id}
              initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-card rounded-2xl overflow-hidden border border-primary/[0.06] hover:border-primary/15 shadow-sm hover:shadow-xl transition-all duration-600 cursor-pointer flex flex-col"
            >
              <div className="relative h-[200px] overflow-hidden">
                <img src={r.image} alt={r.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent" />
                <span className="absolute top-4 left-4 font-mono text-[0.6rem] tracking-[0.12em] uppercase bg-card/80 backdrop-blur-sm text-primary px-2.5 py-1 rounded-full">
                  {typeLabels[r.type]}
                </span>
                {r.rating && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-card/80 backdrop-blur-sm px-2 py-1 rounded-full">
                    {renderStars(r.rating)}<span className="text-[0.6rem] font-medium text-foreground ml-0.5">{r.rating}</span>
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif text-lg text-primary italic mb-2 group-hover:text-accent transition-colors duration-300">{r.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4 flex-1">{r.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {r.tags.slice(0, 3).map(tag => <span key={tag} className="font-mono text-[0.6rem] tracking-[0.08em] text-muted-foreground/70 bg-secondary px-2 py-0.5 rounded-full">#{tag}</span>)}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    {r.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-moss" />{r.location}</span>}
                    {r.duration && <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-moss" />{r.duration}</span>}
                  </div>
                  {r.price && <span className="font-serif text-xl font-bold text-primary">{r.price}€</span>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {results.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground mb-4">Aucun résultat trouvé</p>
            <Button variant="outline" className="rounded-xl" onClick={clearAll}>Effacer les filtres</Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchSection;
