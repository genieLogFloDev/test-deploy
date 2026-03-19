import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ZoomIn, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { type Lang, texts } from '@/lib/i18n';

interface Photo {
  id: string; src: string; title: string; category: string; location: string; date: string; description: string;
}

const mockPhotos: Photo[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop', title: "Lémurien d'Andasibe", category: 'faune', location: 'Andasibe', date: '2024-01-15', description: "Un magnifique lémurien dans son habitat naturel" },
  { id: '2', src: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=800&h=600&fit=crop', title: 'Allée des Baobabs', category: 'paysage', location: 'Morondava', date: '2024-02-20', description: 'Les célèbres baobabs au coucher du soleil' },
  { id: '3', src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop', title: 'Plage de Nosy Be', category: 'paysage', location: 'Nosy Be', date: '2024-03-10', description: 'Eaux cristallines et sable blanc' },
  { id: '4', src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop', title: 'Hauts plateaux', category: 'activite', location: 'Antananarivo', date: '2024-01-25', description: 'Paysages des hauts plateaux' },
  { id: '5', src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop', title: 'Marché local', category: 'culture', location: 'Fianarantsoa', date: '2024-02-05', description: 'Saveurs et couleurs du marché local' },
  { id: '6', src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop', title: 'Forêt tropicale', category: 'paysage', location: 'Ranomafana', date: '2024-03-15', description: 'La luxuriante forêt tropicale' },
  { id: '7', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', title: 'Plongée', category: 'activite', location: 'Nosy Be', date: '2024-02-28', description: 'Fonds marins de Madagascar' },
  { id: '8', src: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop', title: 'Village traditionnel', category: 'culture', location: 'Ambositra', date: '2024-01-30', description: 'Architecture traditionnelle' },
];

const categories = [
  { value: 'all', label: 'Toutes' }, { value: 'paysage', label: 'Paysages' },
  { value: 'faune', label: 'Faune' }, { value: 'culture', label: 'Culture' },
  { value: 'activite', label: 'Activités' },
];

interface GallerySectionProps { lang: Lang; }

const GallerySection = ({ lang }: GallerySectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filtered = mockPhotos.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/[0.03] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            Galerie Photo
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic mb-4">
            Madagascar en images
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Plongez au cœur de la beauté exceptionnelle de la Grande Île
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-10 bg-card rounded-2xl border border-primary/[0.06] shadow-sm p-5">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 w-4 h-4" />
              <Input placeholder="Rechercher..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 h-11 rounded-xl border-border bg-background/50" />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[160px] h-11 rounded-xl border-border">
                <Filter className="w-3.5 h-3.5 mr-2 text-muted-foreground" /><SelectValue />
              </SelectTrigger>
              <SelectContent>{categories.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent>
            </Select>
            <Button variant="ghost" size="sm" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }} className="text-muted-foreground hover:text-primary">
              <X className="w-4 h-4 mr-1" /> Effacer
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{filtered.length} photo{filtered.length > 1 ? 's' : ''}</p>
        </motion.div>

        {/* Grid - masonry-like with varying heights */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
          <AnimatePresence>
            {filtered.map((photo, i) => (
              <motion.div key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-primary/[0.06] shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer break-inside-avoid"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className={`overflow-hidden ${i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                  <img src={photo.src} alt={photo.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-out" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-serif text-lg text-primary-foreground italic mb-1">{photo.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-primary-foreground/70">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{photo.location}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(photo.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center">
                    <ZoomIn className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-[0.6rem] tracking-[0.1em] uppercase bg-card/80 backdrop-blur-sm text-primary px-2.5 py-1 rounded-full">
                    {categories.find(c => c.value === photo.category)?.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">Aucune photo trouvée</p>
          </div>
        )}

        {/* Lightbox */}
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="max-w-4xl w-full p-0 overflow-hidden rounded-2xl border-primary/10">
            {selectedPhoto && (
              <div className="grid md:grid-cols-2">
                <div className="aspect-[4/3] md:aspect-auto">
                  <img src={selectedPhoto.src} alt={selectedPhoto.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 flex flex-col bg-card">
                  <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-accent mb-3">
                    {categories.find(c => c.value === selectedPhoto.category)?.label}
                  </span>
                  <h3 className="font-serif text-2xl text-primary italic mb-4">{selectedPhoto.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{selectedPhoto.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="w-4 h-4 text-moss" />{selectedPhoto.location}</div>
                    <div className="flex items-center gap-2 text-muted-foreground"><Calendar className="w-4 h-4 text-moss" />{new Date(selectedPhoto.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                  <div className="mt-auto pt-6">
                    <Button className="magnetic-btn w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid">
                      Réserver cette destination
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default GallerySection;
