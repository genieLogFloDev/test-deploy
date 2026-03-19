import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Info, ExternalLink, Star, Clock, Users, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { type Lang, texts } from '@/lib/i18n';

interface Destination {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  description: string;
  category: 'nature' | 'beach' | 'culture' | 'adventure';
  highlights: string[];
  bestTime: string;
  duration: string;
  price: string;
  rating: number;
  image: string;
  circuits: string[];
  activities: string[];
}

const destinations: Destination[] = [
  {
    id: '1',
    name: 'Andasibe-Mantadia',
    coordinates: { lat: -18.9333, lng: 48.4167 },
    description: 'Parc national célèbre pour ses lémuriens et sa forêt tropicale humide.',
    category: 'nature',
    highlights: ['Indri Indri', 'Forêt primaire', 'Chutes', 'Observation nocturne'],
    bestTime: 'Avril - Novembre',
    duration: '2-3 jours',
    price: '150-300€',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop',
    circuits: ['Andasibe Discovery', 'Nature Explorer'],
    activities: ['Randonnée', 'Observation de lémuriens', 'Visite nocturne']
  },
  {
    id: '2',
    name: 'Allée des Baobabs',
    coordinates: { lat: -20.2667, lng: 44.4167 },
    description: 'Site emblématique avec ses baobabs majestueux, surtout au coucher du soleil.',
    category: 'nature',
    highlights: ['Baobabs centenaires', 'Coucher de soleil', 'Photographie', 'Culture locale'],
    bestTime: 'Mai - Octobre',
    duration: '1 journée',
    price: '50-80€',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=600&h=400&fit=crop',
    circuits: ['Allée des Baobabs', 'West Coast Explorer'],
    activities: ['Photographie', 'Visite culturelle', 'Observation']
  },
  {
    id: '3',
    name: 'Nosy Be',
    coordinates: { lat: -13.3833, lng: 48.2500 },
    description: 'Île paradisiaque avec plages de sable blanc, eaux cristallines et activités nautiques.',
    category: 'beach',
    highlights: ['Plages paradisiaques', 'Plongée sous-marine', 'Îles voisines', 'Marché aux épices'],
    bestTime: 'Avril - Décembre',
    duration: '3-7 jours',
    price: '400-800€',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop',
    circuits: ['Paradis Nosy Be', 'Beach Hopping'],
    activities: ['Plongée', 'Snorkeling', 'Pêche', 'Détente']
  },
  {
    id: '4',
    name: 'Antananarivo',
    coordinates: { lat: -18.9333, lng: 47.5167 },
    description: 'Capitale vibrante avec son histoire, ses marchés et son architecture unique.',
    category: 'culture',
    highlights: ['Rova d\'Ambohimanga', 'Marché aux artisants', 'Architecture coloniale', 'Cuisine locale'],
    bestTime: 'Toute l\'année',
    duration: '1-2 jours',
    price: '30-60€',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    circuits: ['City Tour', 'Cultural Immersion'],
    activities: ['Visite culturelle', 'Shopping', 'Gastronomie']
  },
  {
    id: '5',
    name: 'Ranomafana',
    coordinates: { lat: -21.2500, lng: 47.4167 },
    description: 'Parc thermal avec forêt tropicale, sources chaudes et biodiversité exceptionnelle.',
    category: 'nature',
    highlights: ['Sources thermales', 'Forêt tropicale', 'Lémuriens rares', 'Observation d\'oiseaux'],
    bestTime: 'Avril - Novembre',
    duration: '2-3 jours',
    price: '200-350€',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    circuits: ['Rainforest Adventure', 'Thermal Discovery'],
    activities: ['Randonnée', 'Bains thermaux', 'Observation de faune']
  },
  {
    id: '6',
    name: 'Isalo',
    coordinates: { lat: -22.6167, lng: 45.3500 },
    description: 'Parc national avec canyons spectaculaires, formations rocheuses et paysages lunaires.',
    category: 'adventure',
    highlights: ['Canyons', 'Piscines naturelles', 'Paysages lunaires', 'Randonnée sportive'],
    bestTime: 'Avril - Novembre',
    duration: '2-4 jours',
    price: '250-400€',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop',
    circuits: ['Isalo Trek', 'Canyon Explorer'],
    activities: ['Randonnée', 'Escalade', 'Baignade', 'Photographie']
  }
];

const categories = [
  { value: 'all', label: 'Toutes destinations', color: 'bg-gray-500' },
  { value: 'nature', label: 'Nature', color: 'bg-green-500' },
  { value: 'beach', label: 'Plages', color: 'bg-blue-500' },
  { value: 'culture', label: 'Culture', color: 'bg-purple-500' },
  { value: 'adventure', label: 'Aventure', color: 'bg-orange-500' }
];

interface MapSectionProps {
  lang: Lang;
}

const MapSection = ({ lang }: MapSectionProps) => {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredDestination, setHoveredDestination] = useState<string | null>(null);

  const filteredDestinations = destinations.filter(dest => 
    selectedCategory === 'all' || dest.category === selectedCategory
  );

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.color : 'bg-gray-500';
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            Carte Interactive
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explorez les destinations de Madagascar
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez nos destinations phares et planifiez votre itinéraire idéal à travers la Grande Île
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-2 mb-8"
        >
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.value)}
              size="sm"
              className="flex items-center gap-2"
            >
              <div className={`w-3 h-3 rounded-full ${category.color}`} />
              {category.label}
            </Button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="h-[600px] relative overflow-hidden">
              <CardContent className="p-0 h-full">
                <div className="relative w-full h-full bg-gradient-to-br from-blue-100 to-green-100">
                  {/* Simple SVG Map Representation */}
                  <svg viewBox="0 0 800 600" className="w-full h-full">
                    {/* Madagascar Outline */}
                    <path
                      d="M 400 100 Q 450 120 480 150 L 500 200 L 520 300 L 500 400 L 450 450 L 400 480 L 350 450 L 300 400 L 280 300 L 300 200 L 350 150 Z"
                      fill="#10b981"
                      fillOpacity="0.3"
                      stroke="#059669"
                      strokeWidth="2"
                    />
                    
                    {/* Destination Points */}
                    {filteredDestinations.map((dest, index) => {
                      const x = 400 + (dest.coordinates.lng - 47) * 20;
                      const y = 300 - (dest.coordinates.lat + 20) * 15;
                      
                      return (
                        <g key={dest.id}>
                          <circle
                            cx={x}
                            cy={y}
                            r={hoveredDestination === dest.id ? 12 : 8}
                            fill={dest.category === 'nature' ? '#10b981' : 
                                  dest.category === 'beach' ? '#3b82f6' :
                                  dest.category === 'culture' ? '#8b5cf6' : '#f97316'}
                            stroke="white"
                            strokeWidth="2"
                            className="cursor-pointer transition-all duration-300"
                            onMouseEnter={() => setHoveredDestination(dest.id)}
                            onMouseLeave={() => setHoveredDestination(null)}
                            onClick={() => setSelectedDestination(dest)}
                          />
                          <text
                            x={x}
                            y={y - 15}
                            textAnchor="middle"
                            className="text-xs font-semibold fill-gray-700 pointer-events-none"
                          >
                            {dest.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  
                  {/* Map Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg shadow-md">
                    <h4 className="font-semibold text-sm mb-2">Légende</h4>
                    <div className="space-y-1">
                      {categories.slice(1).map((cat) => (
                        <div key={cat.value} className="flex items-center gap-2 text-xs">
                          <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                          <span>{cat.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Destination List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="h-[600px] overflow-y-auto space-y-4">
              {filteredDestinations.map((dest, index) => (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <Card className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    selectedDestination?.id === dest.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => setSelectedDestination(dest)}
                  onMouseEnter={() => setHoveredDestination(dest.id)}
                  onMouseLeave={() => setHoveredDestination(null)}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-bold text-lg text-gray-900">{dest.name}</h3>
                          <Badge variant="secondary" className="text-xs">
                            <div className={`w-2 h-2 rounded-full mr-1 ${getCategoryColor(dest.category)}`} />
                            {categories.find(c => c.value === dest.category)?.label}
                          </Badge>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {dest.description}
                        </p>
                        
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {dest.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            {dest.price}
                          </span>
                          <span className="flex items-center gap-1">
                            {renderStars(dest.rating)}
                            <span>{dest.rating}</span>
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {dest.highlights.slice(0, 2).map((highlight) => (
                            <Badge key={highlight} variant="outline" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
            </div>
          </motion.div>
        </div>

        {/* Destination Detail Modal */}
        {selectedDestination && (
          <Dialog open={!!selectedDestination} onOpenChange={() => setSelectedDestination(null)}>
            <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedDestination.image}
                    alt={selectedDestination.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  
                  <div className="mt-4">
                    <h3 className="font-bold text-lg mb-2">Points forts</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDestination.highlights.map((highlight) => (
                        <Badge key={highlight} variant="secondary">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold">{selectedDestination.name}</h2>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <div className={`w-3 h-3 rounded-full ${getCategoryColor(selectedDestination.category)}`} />
                      {categories.find(c => c.value === selectedDestination.category)?.label}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    {renderStars(selectedDestination.rating)}
                    <span className="text-sm text-gray-600">({selectedDestination.rating}/5)</span>
                  </div>
                  
                  <p className="text-gray-700 mb-6">
                    {selectedDestination.description}
                  </p>
                  
                  <Tabs defaultValue="info" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="info">Informations</TabsTrigger>
                      <TabsTrigger value="circuits">Circuits</TabsTrigger>
                      <TabsTrigger value="activities">Activités</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="info" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-1">Meilleure période</h4>
                          <p className="text-sm text-gray-600">{selectedDestination.bestTime}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Durée recommandée</h4>
                          <p className="text-sm text-gray-600">{selectedDestination.duration}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Budget estimé</h4>
                          <p className="text-sm text-gray-600">{selectedDestination.price}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Catégorie</h4>
                          <p className="text-sm text-gray-600">
                            {categories.find(c => c.value === selectedDestination.category)?.label}
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="circuits" className="space-y-2">
                      {selectedDestination.circuits.map((circuit) => (
                        <div key={circuit} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="font-medium">{circuit}</span>
                          <Button size="sm">Voir détails</Button>
                        </div>
                      ))}
                    </TabsContent>
                    
                    <TabsContent value="activities" className="space-y-2">
                      {selectedDestination.activities.map((activity) => (
                        <div key={activity} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                          <Users className="w-4 h-4 text-blue-600" />
                          <span>{activity}</span>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                  
                  <div className="mt-6 flex gap-3">
                    <Button className="flex-1">
                      <MapPin className="w-4 h-4 mr-2" />
                      Réserver cette destination
                    </Button>
                    <Button variant="outline">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      En savoir plus
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 grid md:grid-cols-4 gap-6"
        >
          <Card className="text-center p-6">
            <MapPin className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {destinations.length}+
            </div>
            <p className="text-sm text-gray-600">Destinations</p>
          </Card>
          
          <Card className="text-center p-6">
            <Navigation className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-900 mb-1">25+</div>
            <p className="text-sm text-gray-600">Circuits disponibles</p>
          </Card>
          
          <Card className="text-center p-6">
            <Star className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-900 mb-1">4.7</div>
            <p className="text-sm text-gray-600">Note moyenne</p>
          </Card>
          
          <Card className="text-center p-6">
            <Info className="w-8 h-8 text-emerald-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-900 mb-1">100%</div>
            <p className="text-sm text-gray-600">Guides locaux</p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default MapSection;
