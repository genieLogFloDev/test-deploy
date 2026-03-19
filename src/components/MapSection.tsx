import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { type Lang, texts } from '@/lib/i18n';

interface Destination {
  id: string; name: string; coordinates: { lat: number; lng: number }; description: string;
  category: 'nature' | 'beach' | 'culture' | 'adventure';
  highlights: string[]; bestTime: string; duration: string; price: string; rating: number;
  image: string; circuits: string[]; activities: string[];
}

const destinations: Destination[] = [
  { id: '1', name: 'Andasibe-Mantadia', coordinates: { lat: -18.9333, lng: 48.4167 }, description: 'Parc national célèbre pour ses lémuriens et sa forêt tropicale humide.', category: 'nature', highlights: ['Indri Indri', 'Forêt primaire', 'Observation nocturne'], bestTime: 'Avril - Novembre', duration: '2-3 jours', price: '150-300€', rating: 4.8, image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop', circuits: ['Andasibe Discovery'], activities: ['Randonnée', 'Observation de lémuriens'] },
  { id: '2', name: 'Allée des Baobabs', coordinates: { lat: -20.2667, lng: 44.4167 }, description: 'Site emblématique avec ses baobabs majestueux.', category: 'nature', highlights: ['Baobabs centenaires', 'Coucher de soleil'], bestTime: 'Mai - Octobre', duration: '1 journée', price: '50-80€', rating: 4.9, image: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=600&h=400&fit=crop', circuits: ['Allée des Baobabs'], activities: ['Photographie', 'Visite culturelle'] },
  { id: '3', name: 'Nosy Be', coordinates: { lat: -13.3833, lng: 48.25 }, description: 'Île paradisiaque avec plages de sable blanc.', category: 'beach', highlights: ['Plages', 'Plongée', 'Marché aux épices'], bestTime: 'Avril - Décembre', duration: '3-7 jours', price: '400-800€', rating: 4.7, image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop', circuits: ['Paradis Nosy Be'], activities: ['Plongée', 'Snorkeling'] },
  { id: '4', name: 'Antananarivo', coordinates: { lat: -18.9333, lng: 47.5167 }, description: 'Capitale vibrante avec histoire et marchés.', category: 'culture', highlights: ['Rova', 'Marchés', 'Cuisine locale'], bestTime: 'Toute l\'année', duration: '1-2 jours', price: '30-60€', rating: 4.3, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop', circuits: ['City Tour'], activities: ['Visite culturelle', 'Shopping'] },
  { id: '5', name: 'Ranomafana', coordinates: { lat: -21.25, lng: 47.4167 }, description: 'Parc thermal avec forêt tropicale.', category: 'nature', highlights: ['Sources thermales', 'Lémuriens rares'], bestTime: 'Avril - Novembre', duration: '2-3 jours', price: '200-350€', rating: 4.6, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop', circuits: ['Rainforest Adventure'], activities: ['Randonnée', 'Bains thermaux'] },
  { id: '6', name: 'Isalo', coordinates: { lat: -22.6167, lng: 45.35 }, description: 'Canyons spectaculaires et paysages lunaires.', category: 'adventure', highlights: ['Canyons', 'Piscines naturelles'], bestTime: 'Avril - Novembre', duration: '2-4 jours', price: '250-400€', rating: 4.7, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop', circuits: ['Isalo Trek'], activities: ['Randonnée', 'Escalade'] },
];

const categoryMeta: Record<string, { label: string; color: string }> = {
  nature: { label: 'Nature', color: 'bg-jungle' },
  beach: { label: 'Plages', color: 'bg-gold' },
  culture: { label: 'Culture', color: 'bg-accent' },
  adventure: { label: 'Aventure', color: 'bg-destructive' },
};

const allCategories = [{ value: 'all', label: 'Toutes' }, ...Object.entries(categoryMeta).map(([v, m]) => ({ value: v, label: m.label }))];

interface MapSectionProps { lang: Lang; }

const MapSection = ({ lang }: MapSectionProps) => {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [selectedCat, setSelectedCat] = useState('all');
  const [hovered, setHovered] = useState<string | null>(null);

  const filtered = destinations.filter(d => selectedCat === 'all' || d.category === selectedCat);

  const renderStars = (r: number) => Array.from({ length: 5 }, (_, i) => (
    <Star key={i} className={`w-3 h-3 ${i < Math.floor(r) ? 'fill-gold text-gold' : 'text-border'}`} />
  ));

  return (
    <section className="py-32 bg-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            Carte Interactive
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic">Explorez Madagascar</h2>
        </motion.div>

        {/* Category pills */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {allCategories.map(c => (
            <button key={c.value} onClick={() => setSelectedCat(c.value)}
              className={`px-4 py-2 rounded-full font-mono text-[0.68rem] tracking-[0.1em] uppercase transition-all duration-300 ${
                selectedCat === c.value ? 'bg-primary text-primary-foreground' : 'bg-card border border-primary/[0.08] text-muted-foreground hover:border-primary/20'
              }`}>
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-card rounded-2xl border border-primary/[0.06] shadow-sm h-[550px] relative overflow-hidden">
              <div className="relative w-full h-full bg-gradient-to-br from-moss/5 to-jungle/5">
                <svg viewBox="0 0 800 600" className="w-full h-full">
                  <path d="M 400 100 Q 450 120 480 150 L 500 200 L 520 300 L 500 400 L 450 450 L 400 480 L 350 450 L 300 400 L 280 300 L 300 200 L 350 150 Z"
                    fill="hsl(var(--primary))" fillOpacity="0.06" stroke="hsl(var(--primary))" strokeOpacity="0.15" strokeWidth="1.5" />
                  {filtered.map(dest => {
                    const x = 400 + (dest.coordinates.lng - 47) * 20;
                    const y = 300 - (dest.coordinates.lat + 20) * 15;
                    return (
                      <g key={dest.id}>
                        <circle cx={x} cy={y} r={hovered === dest.id ? 14 : 9}
                          fill={`hsl(var(--${dest.category === 'nature' ? 'jungle' : dest.category === 'beach' ? 'gold' : dest.category === 'culture' ? 'accent' : 'destructive'}))`}
                          stroke="hsl(var(--card))" strokeWidth="2.5"
                          className="cursor-pointer transition-all duration-300"
                          onMouseEnter={() => setHovered(dest.id)} onMouseLeave={() => setHovered(null)}
                          onClick={() => setSelectedDest(dest)} />
                        <text x={x} y={y - 18} textAnchor="middle" className="text-[10px] font-medium pointer-events-none" fill="hsl(var(--foreground))">{dest.name}</text>
                      </g>
                    );
                  })}
                </svg>
                <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm p-3 rounded-xl border border-primary/[0.06]">
                  <p className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-muted-foreground mb-2">Légende</p>
                  {Object.entries(categoryMeta).map(([k, m]) => (
                    <div key={k} className="flex items-center gap-2 text-[0.68rem] text-muted-foreground mb-1">
                      <div className={`w-2.5 h-2.5 rounded-full ${m.color}`} />{m.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* List */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="h-[550px] overflow-y-auto space-y-4 pr-2 scrollbar-thin">
              {filtered.map((dest, i) => (
                <motion.div key={dest.id}
                  initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`group bg-card rounded-2xl border p-4 cursor-pointer transition-all duration-400 ${
                    selectedDest?.id === dest.id ? 'border-primary/30 shadow-md' : 'border-primary/[0.06] hover:border-primary/15 hover:shadow-sm'
                  }`}
                  onClick={() => setSelectedDest(dest)}
                  onMouseEnter={() => setHovered(dest.id)} onMouseLeave={() => setHovered(null)}
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1.5">
                        <h3 className="font-serif text-lg text-primary group-hover:text-accent transition-colors truncate">{dest.name}</h3>
                        <span className={`ml-2 w-2.5 h-2.5 rounded-full flex-shrink-0 mt-2 ${categoryMeta[dest.category].color}`} />
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{dest.description}</p>
                      <div className="flex items-center gap-3 text-[0.68rem] text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-moss" />{dest.duration}</span>
                        <span className="flex items-center gap-1"><DollarSign className="w-3 h-3 text-moss" />{dest.price}</span>
                        <span className="flex items-center gap-0.5">{renderStars(dest.rating)}<span className="ml-1">{dest.rating}</span></span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Detail Modal */}
        <Dialog open={!!selectedDest} onOpenChange={() => setSelectedDest(null)}>
          <DialogContent className="max-w-3xl w-full overflow-hidden rounded-2xl border-primary/10 p-0">
            {selectedDest && (
              <div className="grid md:grid-cols-2">
                <div><img src={selectedDest.image} alt={selectedDest.name} className="w-full h-full object-cover" /></div>
                <div className="p-8 bg-card flex flex-col">
                  <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-accent mb-2">{categoryMeta[selectedDest.category].label}</span>
                  <h2 className="font-serif text-2xl text-primary italic mb-2">{selectedDest.name}</h2>
                  <div className="flex items-center gap-1 mb-4">{renderStars(selectedDest.rating)}<span className="text-xs text-muted-foreground ml-1">{selectedDest.rating}/5</span></div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{selectedDest.description}</p>
                  <Tabs defaultValue="info" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-secondary/60 rounded-xl p-1 mb-4">
                      <TabsTrigger value="info" className="rounded-lg text-xs">Infos</TabsTrigger>
                      <TabsTrigger value="circuits" className="rounded-lg text-xs">Circuits</TabsTrigger>
                      <TabsTrigger value="activities" className="rounded-lg text-xs">Activités</TabsTrigger>
                    </TabsList>
                    <TabsContent value="info" className="space-y-3 text-sm">
                      <div><span className="text-muted-foreground">Période :</span> <span className="font-medium">{selectedDest.bestTime}</span></div>
                      <div><span className="text-muted-foreground">Durée :</span> <span className="font-medium">{selectedDest.duration}</span></div>
                      <div><span className="text-muted-foreground">Budget :</span> <span className="font-medium">{selectedDest.price}</span></div>
                      <div className="flex flex-wrap gap-1.5 pt-2">{selectedDest.highlights.map(h => <span key={h} className="text-[0.65rem] bg-secondary text-muted-foreground px-2 py-1 rounded-full">{h}</span>)}</div>
                    </TabsContent>
                    <TabsContent value="circuits"><div className="space-y-2">{selectedDest.circuits.map(c => <div key={c} className="text-sm flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-accent" />{c}</div>)}</div></TabsContent>
                    <TabsContent value="activities"><div className="space-y-2">{selectedDest.activities.map(a => <div key={a} className="text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-moss" />{a}</div>)}</div></TabsContent>
                  </Tabs>
                  <div className="mt-auto pt-6">
                    <Button className="magnetic-btn w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid">Réserver</Button>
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

export default MapSection;
