import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowRight, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { type Lang, texts } from '@/lib/i18n';

interface BlogPost {
  id: string; title: string; excerpt: string; author: string; date: string;
  readTime: string; category: string; tags: string[]; featured: boolean; image: string;
}

const mockBlogPosts: BlogPost[] = [
  { id: '1', title: 'Les 10 meilleurs endroits à visiter à Madagascar', excerpt: "Découvrez les destinations incontournables de l'île rouge, des baobabs de Morondava aux plages paradisiaques de Nosy Be.", author: 'Marie Razafindrabary', date: '2024-03-15', readTime: '8 min', category: 'destinations', tags: ['baobabs', 'nosy be'], featured: true, image: 'https://images.unsplash.com/photo-1540202404-1b927e3f3a85?w=600&h=400&fit=crop' },
  { id: '2', title: 'Guide pratique : Quand partir à Madagascar ?', excerpt: 'Le climat malgache varie beaucoup selon les régions. Voici notre guide pour choisir la meilleure période.', author: 'Jean Randrianarisoa', date: '2024-03-10', readTime: '5 min', category: 'conseils', tags: ['climat', 'voyage'], featured: false, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop' },
  { id: '3', title: 'La faune unique de Madagascar', excerpt: 'Des lémuriens aux caméléons, découvrez la biodiversité exceptionnelle qui fait la réputation de Madagascar.', author: 'Dr. Lucie Ralison', date: '2024-03-05', readTime: '10 min', category: 'faune', tags: ['lémuriens', 'biodiversité'], featured: true, image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop' },
  { id: '4', title: 'Culture malgache : Traditions et coutumes', excerpt: 'Plongez au cœur de la culture malgache, entre traditions ancestrales et coutumes fascinantes.', author: 'Soa Ravelonarivo', date: '2024-02-28', readTime: '7 min', category: 'culture', tags: ['traditions', 'histoire'], featured: false, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop' },
  { id: '5', title: 'Randonnée dans les hauts plateaux', excerpt: 'Explorez les paysages spectaculaires des hauts plateaux malgaches à travers nos itinéraires.', author: 'Pierre Andriamialisoa', date: '2024-02-20', readTime: '6 min', category: 'activites', tags: ['randonnée', 'nature'], featured: false, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop' },
];

const categories = [
  { value: 'all', label: 'Toutes' }, { value: 'destinations', label: 'Destinations' },
  { value: 'conseils', label: 'Conseils' }, { value: 'faune', label: 'Faune' },
  { value: 'culture', label: 'Culture' }, { value: 'activites', label: 'Activités' },
];

interface BlogSectionProps { lang: Lang; }

const BlogSection = ({ lang }: BlogSectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = mockBlogPosts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.tags.some(t => t.includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const featured = filtered.filter(p => p.featured);
  const regular = filtered.filter(p => !p.featured);

  return (
    <section className="py-32 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/[0.02] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            Blog & Actualités
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic mb-4">
            Découvrez Madagascar
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Conseils d'experts, récits de voyage et actualités pour inspirer votre prochaine aventure
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-12 bg-card rounded-2xl border border-primary/[0.06] shadow-sm p-5">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 w-4 h-4" />
              <Input placeholder="Rechercher un article..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                className="pl-10 h-11 rounded-xl border-border bg-background/50" />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px] h-11 rounded-xl border-border">
                <Filter className="w-3.5 h-3.5 mr-2 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>{categories.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Featured */}
        {featured.length > 0 && (
          <div className="grid md:grid-cols-2 gap-7 mb-12">
            {featured.map((post, i) => (
              <motion.article key={post.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-card rounded-2xl overflow-hidden border border-primary/[0.06] hover:border-primary/15 shadow-sm hover:shadow-xl transition-all duration-600 cursor-pointer"
              >
                <div className="relative h-[260px] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-dark/10 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3 text-xs text-primary-foreground/80">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                  <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full font-mono text-[0.6rem] tracking-[0.12em] uppercase bg-accent/90 text-primary-foreground backdrop-blur-md">
                    {categories.find(c => c.value === post.category)?.label}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-xl text-primary italic mb-3 group-hover:text-accent transition-colors duration-300">{post.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-5">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground flex items-center gap-1.5"><User className="w-3 h-3" />{post.author}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent group-hover:gap-2.5 transition-all">
                      Lire la suite <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Regular */}
        {regular.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6">
            {regular.map((post, i) => (
              <motion.article key={post.id}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-card rounded-2xl overflow-hidden border border-primary/[0.06] hover:border-primary/15 shadow-sm hover:shadow-lg transition-all duration-500 cursor-pointer"
              >
                <div className="relative h-[200px] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[0.68rem] text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                  <h4 className="font-serif text-lg text-primary mb-2 line-clamp-2 group-hover:text-accent transition-colors duration-300">{post.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="font-mono text-[0.6rem] tracking-[0.08em] text-muted-foreground/70 bg-secondary px-2 py-0.5 rounded-full">#{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">Aucun article trouvé</p>
            <Button variant="outline" className="mt-4 rounded-xl" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}>Effacer les filtres</Button>
          </div>
        )}

        {/* Newsletter */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="mt-20 bg-primary rounded-2xl p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-forest-mid to-primary" />
          <div className="relative">
            <h3 className="font-serif text-2xl text-primary-foreground italic mb-4">Restez informé</h3>
            <p className="text-primary-foreground/70 mb-8 max-w-md mx-auto text-sm">
              Recevez nos derniers articles et offres exclusives
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input type="email" placeholder="Votre adresse email" className="h-12 rounded-xl bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 flex-1" />
              <Button className="h-12 rounded-xl bg-accent text-primary-foreground hover:bg-accent/90 font-medium px-8">S'inscrire</Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
