import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Clock, Star, Users, Trash2 } from 'lucide-react';

const wishlistItems = [
  { id: '1', name: 'Île Sainte-Marie', price: 680, duration: '6 jours', location: 'Sainte-Marie', rating: 4.9, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80', highlights: ['Baleines', 'Plages', 'Histoire pirate'] },
  { id: '2', name: 'Massif de l\'Isalo', price: 420, duration: '4 jours', location: 'Isalo', rating: 4.8, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=400&q=80', highlights: ['Canyons', 'Piscines naturelles', 'Randonnée'] },
  { id: '3', name: 'Route du Sud', price: 890, duration: '10 jours', location: 'Fort-Dauphin', rating: 4.7, image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400&q=80', highlights: ['Anosy', 'Épices', 'Faune unique'] },
];

export default function ClientWishlist() {
  const [items, setItems] = useState(wishlistItems);

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  if (items.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-accent" />
          </div>
          <h3 className="font-serif text-xl text-primary italic mb-2">Pas encore de favoris</h3>
          <p className="text-sm text-muted-foreground">Explorez nos circuits et ajoutez-les à vos favoris</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          layout
        >
          <Card className="bg-card border-border overflow-hidden group hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
            <div className="relative h-44 overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-all"
              >
                <Heart className="w-4 h-4 fill-current text-accent" />
              </button>
              <div className="absolute bottom-3 left-3">
                <h3 className="text-primary-foreground font-serif text-lg font-bold italic">{item.name}</h3>
                <p className="text-primary-foreground/70 text-xs flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</p>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration}</span>
                  <span className="flex items-center gap-1 text-accent"><Star className="w-3 h-3 fill-current" /> {item.rating}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.highlights.map(h => (
                  <Badge key={h} variant="outline" className="text-[10px] border-border text-muted-foreground">{h}</Badge>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">À partir de</p>
                  <p className="font-serif text-xl font-bold text-primary">{item.price}€</p>
                </div>
                <Button size="sm" className="magnetic-btn bg-primary text-primary-foreground hover:bg-forest-mid text-xs">
                  Réserver
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
