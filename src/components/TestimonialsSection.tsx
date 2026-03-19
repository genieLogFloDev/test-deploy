import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { type Lang, texts } from '@/lib/i18n';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  circuit: string;
  verified: boolean;
}

const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    location: 'Paris, France',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Aventure inoubliable à Andasibe !',
    content: 'Un voyage exceptionnel ! Les lémuriens étaient magnifiques et notre guide était incroyablement knowledgeable. Les hébergements dépassaient nos attentes. Je recommande vivement cette agence !',
    date: '2024-03-10',
    circuit: 'Andasibe Discovery',
    verified: true
  },
  {
    id: '2',
    name: 'Jean-Pierre Dubois',
    location: 'Lyon, France',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Les baobabs au-delà de mes espérances',
    content: 'L\'allée des baobabs au coucher du soleil est un spectacle à couper le souffle. L\'organisation était parfaite du début à la fin. Merci pour cette expérience magique !',
    date: '2024-02-28',
    circuit: 'Allée des Baobabs',
    verified: true
  },
  {
    id: '3',
    name: 'Marie Laurent',
    location: 'Marseille, France',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    title: 'Séjour paradisiaque à Nosy Be',
    content: 'Plages magnifiques, eaux cristallines et hôtels de charme. Seul petit bémol : quelques retards dans les transferts. Mais globalement une excellente expérience !',
    date: '2024-03-05',
    circuit: 'Paradis Nosy Be',
    verified: true
  },
  {
    id: '4',
    name: 'Thomas Bernard',
    location: 'Bruxelles, Belgique',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Randonnée exceptionnelle dans la forêt primaire',
    content: 'Pour les amoureux de la nature et de l\'aventure, ce circuit est parfait. Guide expérimenté, paysages à couper le souffle. Une expérience de vie !',
    date: '2024-02-15',
    circuit: 'Rainforest Adventure',
    verified: true
  },
  {
    id: '5',
    name: 'Claire Petit',
    location: 'Genève, Suisse',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    title: 'Service client impeccable',
    content: 'De la réservation au retour, tout était parfait. L\'équipe a été très réactive à nos questions et a personnalisé notre voyage selon nos envies. Bravo !',
    date: '2024-03-01',
    circuit: 'Circuit sur mesure',
    verified: true
  }
];

interface TestimonialsSectionProps {
  lang: Lang;
}

const TestimonialsSection = ({ lang }: TestimonialsSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState<'all' | '5' | '4'>('all');

  const filteredTestimonials = mockTestimonials.filter(testimonial => {
    if (filter === 'all') return true;
    return testimonial.rating === parseInt(filter);
  });

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const averageRating = mockTestimonials.reduce((acc, t) => acc + t.rating, 0) / mockTestimonials.length;
  const ratingDistribution = mockTestimonials.reduce((acc, t) => {
    acc[t.rating] = (acc[t.rating] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-teal-50 to-cyan-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4">
            Témoignages Clients
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ce que nos voyageurs en disent
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les expériences authentiques de nos clients qui ont exploré Madagascar avec nous
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {averageRating.toFixed(1)}
            </div>
            <div className="flex justify-center mb-2">
              {renderStars(Math.round(averageRating))}
            </div>
            <p className="text-sm text-gray-600">Note moyenne</p>
          </Card>

          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {mockTestimonials.length}+
            </div>
            <p className="text-sm text-gray-600">Avis vérifiés</p>
          </Card>

          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-teal-600 mb-2">98%</div>
            <p className="text-sm text-gray-600">Clients satisfaits</p>
          </Card>

          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-teal-600 mb-2">15+</div>
            <p className="text-sm text-gray-600">Années d\'expérience</p>
          </Card>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-2 mb-8"
        >
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            size="sm"
          >
            Tous ({mockTestimonials.length})
          </Button>
          <Button
            variant={filter === '5' ? 'default' : 'outline'}
            onClick={() => setFilter('5')}
            size="sm"
          >
            5 étoiles ({ratingDistribution[5] || 0})
          </Button>
          <Button
            variant={filter === '4' ? 'default' : 'outline'}
            onClick={() => setFilter('4')}
            size="sm"
          >
            4 étoiles ({ratingDistribution[4] || 0})
          </Button>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="relative max-w-4xl mx-auto">
            <Card className="p-8 shadow-xl">
              <CardContent className="p-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className="grid md:grid-cols-3 gap-8"
                  >
                    <div className="md:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <Quote className="w-8 h-8 text-teal-600 flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {filteredTestimonials[currentIndex].title}
                          </h3>
                          <div className="flex items-center gap-2 mb-3">
                            {renderStars(filteredTestimonials[currentIndex].rating)}
                            {filteredTestimonials[currentIndex].verified && (
                              <Badge variant="secondary" className="text-xs">
                                Vérifié
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed mb-6">
                        {filteredTestimonials[currentIndex].content}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {filteredTestimonials[currentIndex].name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {filteredTestimonials[currentIndex].location}
                          </p>
                        </div>
                        <Badge variant="outline">
                          {filteredTestimonials[currentIndex].circuit}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center">
                      <Avatar className="w-24 h-24 mb-4">
                        <AvatarImage 
                          src={filteredTestimonials[currentIndex].avatar} 
                          alt={filteredTestimonials[currentIndex].name}
                        />
                        <AvatarFallback>
                          <User className="w-12 h-12" />
                        </AvatarFallback>
                      </Avatar>
                      <p className="text-sm text-gray-500 text-center">
                        {new Date(filteredTestimonials[currentIndex].date).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </CardContent>
            </Card>
            
            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md"
              onClick={prevTestimonial}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md"
              onClick={nextTestimonial}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {filteredTestimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-teal-600' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </motion.div>

        {/* Grid of All Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Tous les témoignages
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>
                        <User className="w-6 h-6" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                  </div>
                  
                  <h5 className="font-medium text-gray-900 mb-2 line-clamp-1">
                    {testimonial.title}
                  </h5>
                  
                  <p className="text-sm text-gray-700 line-clamp-3 mb-3">
                    {testimonial.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {testimonial.circuit}
                    </Badge>
                    {testimonial.verified && (
                      <Badge variant="secondary" className="text-xs">
                        ✓ Vérifié
                      </Badge>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-4">
            Prêt à vivre votre propre aventure ?
          </h3>
          <p className="text-teal-100 mb-6 max-w-2xl mx-auto">
            Rejoignez les centaines de voyageurs satisfaits qui ont découvert les merveilles de Madagascar avec nous.
          </p>
          <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100">
            Réserver mon voyage
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
