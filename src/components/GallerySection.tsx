import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ZoomIn, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { type Lang, texts } from '@/lib/i18n';

interface Photo {
  id: string;
  src: string;
  title: string;
  category: string;
  location: string;
  date: string;
  description: string;
}

const mockPhotos: Photo[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
    title: 'Lémurien d\'Andasibe',
    category: 'faune',
    location: 'Andasibe',
    date: '2024-01-15',
    description: 'Un magnifique lémurien dans son habitat naturel à Andasibe'
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=800&h=600&fit=crop',
    title: 'Allée des Baobabs',
    category: 'paysage',
    location: 'Morondava',
    date: '2024-02-20',
    description: 'Les célèbres baobabs de Morondava au coucher du soleil'
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
    title: 'Plage de Nosy Be',
    category: 'paysage',
    location: 'Nosy Be',
    date: '2024-03-10',
    description: 'Eaux cristallines et sable blanc sur l\'île de Nosy Be'
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop',
    title: 'Randonnée dans les hauts plateaux',
    category: 'activite',
    location: 'Antananarivo',
    date: '2024-01-25',
    description: 'Expédition de randonnée dans les paysages des hauts plateaux'
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    title: 'Marché local',
    category: 'culture',
    location: 'Fianarantsoa',
    date: '2024-02-05',
    description: 'Découverte des saveurs et couleurs du marché local'
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    title: 'Forêt tropicale',
    category: 'paysage',
    location: 'Ranomafana',
    date: '2024-03-15',
    description: 'La luxuriante forêt tropicale de Ranomafana'
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    title: 'Plongée sous-marine',
    category: 'activite',
    location: 'Nosy Be',
    date: '2024-02-28',
    description: 'Exploration des fonds marins de Madagascar'
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop',
    title: 'Village traditionnel',
    category: 'culture',
    location: 'Ambositra',
    date: '2024-01-30',
    description: 'Architecture traditionnelle et artisanat local'
  }
];

const categories = [
  { value: 'all', label: 'Toutes catégories' },
  { value: 'paysage', label: 'Paysages' },
  { value: 'faune', label: 'Faune' },
  { value: 'culture', label: 'Culture' },
  { value: 'activite', label: 'Activités' }
];

const locations = [
  { value: 'all', label: 'Toutes destinations' },
  { value: 'Andasibe', label: 'Andasibe' },
  { value: 'Morondava', label: 'Morondava' },
  { value: 'Nosy Be', label: 'Nosy Be' },
  { value: 'Antananarivo', label: 'Antananarivo' },
  { value: 'Fianarantsoa', label: 'Fianarantsoa' },
  { value: 'Ranomafana', label: 'Ranomafana' },
  { value: 'Ambositra', label: 'Ambositra' }
];

interface GallerySectionProps {
  lang: Lang;
}

const GallerySection = ({ lang }: GallerySectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filteredPhotos = mockPhotos.filter(photo => {
    const matchesSearch = photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photo.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || photo.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedLocation('all');
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            Galerie Photo
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Découvrez Madagascar en images
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Plongez au cœur de la beauté exceptionnelle de Madagascar à travers notre collection de photos
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher une photo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-[180px]">
                <MapPin className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Destination" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.value} value={location.value}>
                    {location.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Effacer
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
            <span>{filteredPhotos.length} photo{filteredPhotos.length > 1 ? 's' : ''} trouvée{filteredPhotos.length > 1 ? 's' : ''}</span>
            {(searchTerm || selectedCategory !== 'all' || selectedLocation !== 'all') && (
              <span>• Filtres actifs</span>
            )}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {photo.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(photo.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="bg-white/90 text-gray-800">
                    {categories.find(c => c.value === photo.category)?.label}
                  </Badge>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-8 h-8 text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredPhotos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Aucune photo trouvée
            </h3>
            <p className="text-gray-500 mb-4">
              Essayez de modifier vos filtres ou votre recherche
            </p>
            <Button onClick={clearFilters}>
              Effacer tous les filtres
            </Button>
          </motion.div>
        )}

        {/* Photo Modal */}
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="max-w-4xl w-full p-0">
            {selectedPhoto && (
              <div className="grid md:grid-cols-2">
                <div className="aspect-[4/3] md:aspect-auto">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold">{selectedPhoto.title}</h3>
                    <Badge variant="outline">
                      {categories.find(c => c.value === selectedPhoto.category)?.label}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{selectedPhoto.description}</p>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedPhoto.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedPhoto.date).toLocaleDateString('fr-FR', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-6">
                    <Button className="w-full">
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
