import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Filter, X, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { type Lang, texts } from '@/lib/i18n';

interface SearchResult {
  id: string;
  type: 'circuit' | 'destination' | 'activity' | 'article';
  title: string;
  description: string;
  location?: string;
  price?: number;
  duration?: string;
  rating?: number;
  image: string;
  tags: string[];
  category?: string;
  difficulty?: string;
  maxParticipants?: number;
}

const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    type: 'circuit',
    title: 'Andasibe Discovery',
    description: 'Découverte des lémuriens et forêt tropicale dans le parc national d\'Andasibe-Mantadia.',
    location: 'Andasibe',
    price: 250,
    duration: '3 jours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    tags: ['lémuriens', 'forêt', 'nature'],
    category: 'nature',
    difficulty: 'Facile',
    maxParticipants: 8
  },
  {
    id: '2',
    type: 'destination',
    title: 'Allée des Baobabs',
    description: 'Site emblématique de Madagascar avec ses baobabs centenaires spectaculaires.',
    location: 'Morondava',
    image: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=400&h=300&fit=crop',
    tags: ['baobabs', 'coucher de soleil', 'photographie'],
    category: 'paysage'
  },
  {
    id: '3',
    type: 'activity',
    title: 'Randonnée dans les hauts plateaux',
    description: 'Expédition de randonnée à travers les paysages spectaculaires des hauts plateaux malgaches.',
    location: 'Antananarivo',
    price: 80,
    duration: '1 journée',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop',
    tags: ['randonnée', 'montagne', 'aventure'],
    category: 'sport',
    difficulty: 'Moyen'
  },
  {
    id: '4',
    type: 'circuit',
    title: 'Paradis Nosy Be',
    description: 'Séjour paradisiaque sur les plages de sable blanc et eaux cristallines de Nosy Be.',
    location: 'Nosy Be',
    price: 750,
    duration: '7 jours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop',
    tags: ['plage', 'plongée', 'détente'],
    category: 'mer',
    difficulty: 'Facile',
    maxParticipants: 10
  },
  {
    id: '5',
    type: 'article',
    title: 'Guide complet : Quand partir à Madagascar ?',
    description: 'Découvrez les meilleures périodes pour visiter chaque région de Madagascar selon le climat.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    tags: ['conseils', 'climat', 'voyage'],
    category: 'conseils'
  }
];

const categories = [
  { value: 'all', label: 'Toutes catégories' },
  { value: 'nature', label: 'Nature' },
  { value: 'paysage', label: 'Paysages' },
  { value: 'sport', label: 'Sports' },
  { value: 'mer', label: 'Mer' },
  { value: 'culture', label: 'Culture' },
  { value: 'conseils', label: 'Conseils' }
];

const types = [
  { value: 'all', label: 'Tous types' },
  { value: 'circuit', label: 'Circuits' },
  { value: 'destination', label: 'Destinations' },
  { value: 'activity', label: 'Activités' },
  { value: 'article', label: 'Articles' }
];

interface SearchSectionProps {
  lang: Lang;
}

const SearchSection = ({ lang }: SearchSectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>(mockSearchResults);

  useEffect(() => {
    let results = mockSearchResults.filter(result => {
      const matchesSearch = result.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           result.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           result.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || result.category === selectedCategory;
      const matchesType = selectedType === 'all' || result.type === selectedType;
      
      const matchesPrice = !result.price || (result.price >= priceRange[0] && result.price <= priceRange[1]);
      
      const matchesDifficulty = selectedDifficulty.length === 0 || 
                               !result.difficulty || 
                               selectedDifficulty.includes(result.difficulty);
      
      return matchesSearch && matchesCategory && matchesType && matchesPrice && matchesDifficulty;
    });

    setFilteredResults(results);
  }, [searchTerm, selectedCategory, selectedType, priceRange, selectedDifficulty]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedType('all');
    setPriceRange([0, 1000]);
    setSelectedDifficulty([]);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'circuit': return <MapPin className="w-4 h-4" />;
      case 'destination': return <MapPin className="w-4 h-4" />;
      case 'activity': return <Clock className="w-4 h-4" />;
      case 'article': return <Search className="w-4 h-4" />;
      default: return <Search className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'circuit': return 'Circuit';
      case 'destination': return 'Destination';
      case 'activity': return 'Activité';
      case 'article': return 'Article';
      default: return type;
    }
  };

  const renderStars = (rating?: number) => {
    if (!rating) return null;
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
    <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            Recherche Avancée
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trouvez votre prochaine aventure
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explorez nos circuits, destinations et activités pour créer le voyage parfait
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Rechercher des circuits, destinations, activités..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-4 text-lg shadow-lg border-0"
            />
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Filtres</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                {showFilters ? 'Masquer' : 'Afficher'} les filtres
              </Button>
            </div>

            {showFilters && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {types.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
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

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Prix: {priceRange[0]}€ - {priceRange[1]}€
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1000}
                      step={50}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Difficulté
                    </label>
                    <div className="space-y-2">
                      {['Facile', 'Moyen', 'Difficile'].map((difficulty) => (
                        <div key={difficulty} className="flex items-center space-x-2">
                          <Checkbox
                            id={difficulty}
                            checked={selectedDifficulty.includes(difficulty)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedDifficulty([...selectedDifficulty, difficulty]);
                              } else {
                                setSelectedDifficulty(selectedDifficulty.filter(d => d !== difficulty));
                              }
                            }}
                          />
                          <label htmlFor={difficulty} className="text-sm">
                            {difficulty}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button variant="outline" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-2" />
                    Effacer les filtres
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6 text-center"
        >
          <p className="text-gray-600">
            {filteredResults.length} résultat{filteredResults.length > 1 ? 's' : ''} trouvé{filteredResults.length > 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Results Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredResults.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={result.image}
                    alt={result.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge variant="secondary" className="bg-white/90 text-gray-800">
                      {getTypeIcon(result.type)}
                      <span className="ml-1">{getTypeLabel(result.type)}</span>
                    </Badge>
                  </div>
                  {result.rating && (
                    <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-full flex items-center gap-1">
                      {renderStars(result.rating)}
                      <span className="text-xs font-medium">{result.rating}</span>
                    </div>
                  )}
                </div>
                
                <CardContent className="p-5">
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {result.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {result.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {result.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3 text-gray-500">
                      {result.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {result.location}
                        </span>
                      )}
                      {result.duration && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {result.duration}
                        </span>
                      )}
                    </div>
                    {result.price && (
                      <span className="font-bold text-green-600">
                        {result.price}€
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredResults.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-gray-500 mb-4">
              Essayez de modifier vos critères de recherche
            </p>
            <Button onClick={clearFilters}>
              Effacer tous les filtres
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SearchSection;
