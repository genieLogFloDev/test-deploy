import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Clock, Users, Star, Heart, Calendar, DollarSign, Filter } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';

interface Circuit {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  original_price?: number;
  duration_days: number;
  duration_nights: number;
  max_participants?: number;
  min_participants?: number;
  featured_image: string;
  gallery?: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  tags?: string[];
  status: 'active' | 'inactive' | 'draft';
  is_featured: boolean;
  rating: number;
  review_count: number;
  booking_count: number;
  departure_locations?: string[];
  included_items?: string[];
  excluded_items?: string[];
  meeting_point?: string;
  what_to_bring?: string;
  best_season?: string;
}

interface CircuitsListProps {
  lang: Lang;
  onCircuitSelect?: (circuit: Circuit) => void;
  showBookingButton?: boolean;
}

const CircuitsList = ({ lang, onCircuitSelect, showBookingButton = true }: CircuitsListProps) => {
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const t = texts[lang];

  useEffect(() => {
    fetchCircuits();
  }, []);

  const fetchCircuits = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/circuits');
      if (response.ok) {
        const data = await response.json();
        setCircuits(data);
      }
    } catch (error) {
      console.error('Error fetching circuits:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [...new Set(circuits.map(c => c.category).filter(Boolean))];
  const difficulties = ['easy', 'medium', 'hard'];

  const filteredAndSortedCircuits = circuits
    .filter(circuit => {
      const matchesSearch = circuit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           circuit.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           circuit.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || circuit.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'all' || circuit.difficulty === selectedDifficulty;
      const matchesPrice = selectedPriceRange === 'all' ||
                           (selectedPriceRange === 'budget' && circuit.price < 200) ||
                           (selectedPriceRange === 'medium' && circuit.price >= 200 && circuit.price < 400) ||
                           (selectedPriceRange === 'premium' && circuit.price >= 400);
      
      return matchesSearch && matchesCategory && matchesDifficulty && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'featured':
          return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'duration':
          return a.duration_days - b.duration_days;
        case 'popular':
          return b.booking_count - a.booking_count;
        default:
          return 0;
      }
    });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return t.easy || 'Facile';
      case 'medium': return t.medium || 'Moyen';
      case 'hard': return t.hard || 'Difficile';
      default: return difficulty;
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-lg"></div>
              <CardContent className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Filters and Search */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder={t.search_circuits || 'Rechercher des circuits...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder={t.sort_by || 'Trier par'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">{t.featured || 'Mis en avant'}</SelectItem>
              <SelectItem value="price-low">{t.price_low_to_high || 'Prix croissant'}</SelectItem>
              <SelectItem value="price-high">{t.price_high_to_low || 'Prix décroissant'}</SelectItem>
              <SelectItem value="rating">{t.top_rated || 'Mieux notés'}</SelectItem>
              <SelectItem value="duration">{t.duration || 'Durée'}</SelectItem>
              <SelectItem value="popular">{t.most_popular || 'Plus populaires'}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Category and Difficulty Filters */}
        <div className="flex flex-wrap gap-4">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder={t.category || 'Catégorie'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.all_categories || 'Toutes les catégories'}</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder={t.difficulty || 'Difficulté'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.all_difficulties || 'Toutes les difficultés'}</SelectItem>
              {difficulties.map(difficulty => (
                <SelectItem key={difficulty} value={difficulty}>
                  {getDifficultyLabel(difficulty)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder={t.price_range || 'Gamme de prix'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.all_prices || 'Tous les prix'}</SelectItem>
              <SelectItem value="budget">{t.budget || 'Budget (<200€)'}</SelectItem>
              <SelectItem value="medium">{t.medium || 'Moyen (200-400€)'}</SelectItem>
              <SelectItem value="premium">{t.premium || 'Premium (>400€)'}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          {filteredAndSortedCircuits.length} {t.circuits_found || 'circuits trouvés'}
        </p>
      </div>

      {/* Circuits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedCircuits.map((circuit) => (
          <Card key={circuit.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative">
              <img
                src={circuit.featured_image}
                alt={circuit.name}
                className="w-full h-48 object-cover"
              />
              {circuit.is_featured && (
                <Badge className="absolute top-2 left-2 bg-yellow-500 text-white">
                  {t.featured || 'Mis en avant'}
                </Badge>
              )}
              {circuit.original_price && circuit.original_price > circuit.price && (
                <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                  -{Math.round((1 - circuit.price / circuit.original_price) * 100)}%
                </Badge>
              )}
            </div>

            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg line-clamp-2">{circuit.name}</CardTitle>
                <Button variant="ghost" size="sm" className="p-1">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
              <CardDescription className="line-clamp-2">
                {circuit.short_description || circuit.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="pb-3">
              {/* Tags */}
              {circuit.tags && circuit.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {circuit.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {circuit.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{circuit.tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}

              {/* Circuit Info */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{circuit.duration_days} {circuit.duration_days === 1 ? 'jour' : 'jours'}</span>
                  {circuit.duration_nights > 0 && (
                    <span>({circuit.duration_nights} {circuit.duration_nights === 1 ? 'nuit' : 'nuits'})</span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span>
                    {circuit.min_participants || 1}-{circuit.max_participants || '∞'} {t.participants || 'participants'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="line-clamp-1">
                    {circuit.departure_locations?.join(', ') || t.multiple_locations || 'Plusieurs lieux'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span>{circuit.rating.toFixed(1)}</span>
                  <span className="text-gray-500">({circuit.review_count} {t.reviews || 'avis'})</span>
                </div>

                <div className="flex items-center gap-2">
                  <Badge className={getDifficultyColor(circuit.difficulty)}>
                    {getDifficultyLabel(circuit.difficulty)}
                  </Badge>
                  <Badge variant="outline">{circuit.category}</Badge>
                </div>
              </div>
            </CardContent>

            <CardFooter className="pt-0">
              <div className="w-full space-y-3">
                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {circuit.price.toFixed(2)}€
                    </div>
                    {circuit.original_price && circuit.original_price > circuit.price && (
                      <div className="text-sm text-gray-500 line-through">
                        {circuit.original_price.toFixed(2)}€
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    {t.per_person || 'par personne'}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onCircuitSelect?.(circuit)}
                    className="flex-1"
                  >
                    {t.view_details || 'Voir détails'}
                  </Button>
                  {showBookingButton && (
                    <Button
                      size="sm"
                      onClick={() => onCircuitSelect?.(circuit)}
                      className="flex-1"
                    >
                      {t.book_now || 'Réserver'}
                    </Button>
                  )}
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredAndSortedCircuits.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 mb-4">
            <Search className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {t.no_circuits_found || 'Aucun circuit trouvé'}
            </h3>
            <p>
              {t.try_different_filters || 'Essayez de modifier vos filtres de recherche'}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedDifficulty('all');
              setSelectedPriceRange('all');
              setSortBy('featured');
            }}
          >
            {t.clear_filters || 'Effacer les filtres'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default CircuitsList;
