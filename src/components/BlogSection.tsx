import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowRight, Search, Filter, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { type Lang, texts } from '@/lib/i18n';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  featured: boolean;
  image: string;
}

const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Les 10 meilleurs endroits à visiter à Madagascar',
    excerpt: 'Découvrez les destinations incontournables de l\'île rouge, des baobabs de Morondava aux plages paradisiaques de Nosy Be.',
    content: 'Madagascar est une île d\'une diversité incroyable...',
    author: 'Marie Razafindrabary',
    date: '2024-03-15',
    readTime: '8 min',
    category: 'destinations',
    tags: ['baobabs', 'nosy be', 'andasibe'],
    featured: true,
    image: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=600&h=400&fit=crop'
  },
  {
    id: '2',
    title: 'Guide pratique : Quand partir à Madagascar ?',
    excerpt: 'Le climat malgache varie beaucoup selon les régions. Voici notre guide pour choisir la meilleure période pour votre voyage.',
    content: 'Madagascar connaît deux saisons principales...',
    author: 'Jean Randrianarisoa',
    date: '2024-03-10',
    readTime: '5 min',
    category: 'conseils',
    tags: ['climat', 'saison', 'voyage'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'La faune unique de Madagascar',
    excerpt: 'Des lémuriens aux caméléons, découvrez la biodiversité exceptionnelle qui fait la réputation de Madagascar.',
    content: 'Madagascar abrite environ 5% des espèces mondiales...',
    author: 'Dr. Lucie Ralison',
    date: '2024-03-05',
    readTime: '10 min',
    category: 'faune',
    tags: ['lémuriens', 'caméléons', 'biodiversité'],
    featured: true,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop'
  },
  {
    id: '4',
    title: 'Culture malgache : Traditions et coutumes',
    excerpt: 'Plongez au cœur de la culture malgache, entre traditions ancestrales et coutumes fascinantes.',
    content: 'La culture malgache est un mélange unique...',
    author: 'Soa Ravelonarivo',
    date: '2024-02-28',
    readTime: '7 min',
    category: 'culture',
    tags: ['traditions', 'coutumes', 'histoire'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop'
  },
  {
    id: '5',
    title: 'Randonnée dans les hauts plateaux',
    excerpt: 'Explorez les paysages spectaculaires des hauts plateaux malgaches à travers nos itinéraires de randonnée.',
    content: 'Les hauts plateaux offrent des paysages variés...',
    author: 'Pierre Andriamialisoa',
    date: '2024-02-20',
    readTime: '6 min',
    category: 'activites',
    tags: ['randonnée', 'montagne', 'nature'],
    featured: false,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop'
  }
];

const categories = [
  { value: 'all', label: 'Toutes catégories' },
  { value: 'destinations', label: 'Destinations' },
  { value: 'conseils', label: 'Conseils' },
  { value: 'faune', label: 'Faune' },
  { value: 'culture', label: 'Culture' },
  { value: 'activites', label: 'Activités' }
];

interface BlogSectionProps {
  lang: Lang;
}

const BlogSection = ({ lang }: BlogSectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const filteredPosts = mockBlogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            Blog & Actualités
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Découvrez Madagascar à travers nos articles
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conseils d'experts, récits de voyage et actualités pour inspirer votre prochaine aventure
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher un article..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]">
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
          </div>
        </motion.div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Articles à la une</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString('fr-FR', { 
                            day: 'numeric', 
                            month: 'short', 
                            year: 'numeric' 
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <Badge variant="secondary" className="mb-3">
                        {categories.find(c => c.value === post.category)?.label}
                      </Badge>
                      
                      <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h4>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </span>
                        <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
                          Lire la suite
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        {regularPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Derniers articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString('fr-FR', { 
                            day: 'numeric', 
                            month: 'short' 
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <h4 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h4>
                      
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {post.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent text-blue-600">
                        Lire la suite
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Aucun article trouvé
            </h3>
            <p className="text-gray-500 mb-4">
              Essayez de modifier vos filtres ou votre recherche
            </p>
            <Button onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}>
              Effacer tous les filtres
            </Button>
          </motion.div>
        )}

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">
            Restez informé de nos actualités
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Recevez nos derniers articles, conseils de voyage et offres exclusives directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Votre adresse email"
              className="bg-white/10 border-white/20 text-white placeholder-white/70"
            />
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              S'inscrire
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
