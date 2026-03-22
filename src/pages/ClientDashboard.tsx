import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Plus, User, MapPin, Heart, Bell, LogOut, 
  ChevronRight, Star, Clock, TrendingUp, Compass
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import MyBookings from '@/components/client/MyBookings';
import BookCircuit from '@/components/client/BookCircuit';
import ClientProfile from '@/components/client/ClientProfile';
import ClientWishlist from '@/components/client/ClientWishlist';
import { type Lang } from '@/lib/i18n';

const getLangFromUrl = (location: any): Lang => {
  const params = new URLSearchParams(location.search);
  const langParam = params.get('lang');
  return (langParam === 'en' ? 'en' : 'fr');
};

const navItemsFr = [
  { id: 'overview', label: 'Aperçu', icon: Compass },
  { id: 'bookings', label: 'Mes Réservations', icon: Calendar },
  { id: 'new-booking', label: 'Réserver', icon: Plus },
  { id: 'wishlist', label: 'Favoris', icon: Heart },
  { id: 'profile', label: 'Mon Profil', icon: User },
];

const navItemsEn = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'bookings', label: 'My Bookings', icon: Calendar },
  { id: 'new-booking', label: 'Book', icon: Plus },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'My Profile', icon: User },
];

const quickStats = [
  { label: 'Voyages effectués', value: '3', icon: MapPin, color: 'from-primary to-forest-mid' },
  { label: 'Prochaine aventure', value: '12 jrs', icon: Clock, color: 'from-accent to-gold' },
  { label: 'Points fidélité', value: '1 250', icon: Star, color: 'from-jungle to-moss' },
  { label: 'Économies', value: '180€', icon: TrendingUp, color: 'from-amber to-sand' },
];

const notifications = [
  { id: 1, text: 'Votre réservation Andasibe Discovery est confirmée', time: 'Il y a 2h', read: false },
  { id: 2, text: 'Nouvelle offre : -20% sur Allée des Baobabs', time: 'Il y a 1 jour', read: false },
  { id: 3, text: 'Rappel : départ dans 12 jours pour Nosy Be', time: 'Il y a 3 jours', read: true },
];

const upcomingTrip = {
  name: 'Paradis Nosy Be',
  date: '28 Avril 2024',
  duration: '7 jours',
  participants: 2,
  image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80',
  progress: 65,
};

export default function ClientDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState('overview');
  const [showNotifs, setShowNotifs] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  const lang = getLangFromUrl(location);
  const isEnglish = lang === 'en';
  const navItems = isEnglish ? navItemsEn : navItemsFr;

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user ?? null);
      setLoading(false);
    });
  }, []);

  const handleLogout = async () => {
    const confirmed = window.confirm('Êtes-vous sûr de vouloir vous déconnecter ?');
    if (!confirmed) return;

    setIsLoggingOut(true);
    try {
      // Déconnexion Supabase
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        throw error;
      }

      // Nettoyer le localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('supabase.auth.token');
      
      // Afficher un message de succès
      toast({
        title: 'Déconnexion réussie',
        description: 'Vous avez été déconnecté avec succès',
      });
      
      // Rediriger vers la page d'accueil
      navigate('/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la déconnexion',
        variant: 'destructive'
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-primary font-serif text-lg italic">Chargement de votre espace...</p>
        </motion.div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activePage) {
      case 'bookings': return <MyBookings />;
      case 'new-booking': return <BookCircuit />;
      case 'wishlist': return <ClientWishlist />;
      case 'profile': return <ClientProfile user={user} />;
      default: return renderOverview();
    }
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="group relative bg-card rounded-2xl border border-border p-5 hover:shadow-lg transition-all duration-500 overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-[40px] bg-gradient-to-br ${stat.color} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity`} />
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="text-2xl font-serif font-bold text-primary">{stat.value}</p>
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Trip + Notifications */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Upcoming Trip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 bg-card rounded-2xl border border-border overflow-hidden group"
        >
          <div className="relative h-48 overflow-hidden">
            <img src={upcomingTrip.image} alt={upcomingTrip.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Badge className="bg-accent text-accent-foreground mb-2 text-[10px] font-mono uppercase tracking-wider">Prochain voyage</Badge>
              <h3 className="text-primary-foreground font-serif text-2xl font-bold italic">{upcomingTrip.name}</h3>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-5">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Date</p>
                <p className="font-medium text-sm text-foreground">{upcomingTrip.date}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Durée</p>
                <p className="font-medium text-sm text-foreground">{upcomingTrip.duration}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Voyageurs</p>
                <p className="font-medium text-sm text-foreground">{upcomingTrip.participants} pers.</p>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Préparation</span>
                <span className="text-xs font-medium text-primary">{upcomingTrip.progress}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${upcomingTrip.progress}%` }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-primary to-jungle rounded-full"
                />
              </div>
            </div>
            <Button className="mt-5 w-full magnetic-btn bg-primary text-primary-foreground hover:bg-forest-mid" onClick={() => setActivePage('bookings')}>
              Voir les détails <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-card rounded-2xl border border-border p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif text-lg text-primary font-semibold italic">Notifications</h3>
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 text-[10px] font-mono">
              {notifications.filter(n => !n.read).length} nouvelles
            </Badge>
          </div>
          <div className="space-y-3">
            {notifications.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className={`p-3 rounded-xl border transition-colors duration-300 ${
                  notif.read 
                    ? 'border-border bg-secondary/30' 
                    : 'border-accent/20 bg-accent/5'
                }`}
              >
                <div className="flex gap-3">
                  {!notif.read && <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />}
                  <div className={notif.read ? 'ml-5' : ''}>
                    <p className="text-sm text-foreground leading-snug">{notif.text}</p>
                    <p className="text-[10px] font-mono text-muted-foreground mt-1">{notif.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Nouvelle réservation', icon: Plus, action: 'new-booking', gradient: 'from-primary to-forest-mid' },
          { label: 'Mes favoris', icon: Heart, action: 'wishlist', gradient: 'from-accent to-gold' },
          { label: 'Mes réservations', icon: Calendar, action: 'bookings', gradient: 'from-jungle to-moss' },
          { label: 'Mon profil', icon: User, action: 'profile', gradient: 'from-amber to-sand' },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => setActivePage(item.action)}
            className="group bg-card rounded-2xl border border-border p-5 text-left hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">{item.label}</p>
            <ChevronRight className="w-4 h-4 text-muted-foreground mt-1 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background grain-overlay">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="font-serif text-xl font-bold text-primary italic tracking-tight">Mada<span className="text-accent">Travel</span></a>
            <span className="w-px h-6 bg-border" />
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground hidden sm:inline">Mon Espace</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2 rounded-xl hover:bg-secondary transition-colors"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" />
            </button>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="lg:hidden p-2 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-colors disabled:opacity-50"
              title="Se déconnecter"
            >
              {isLoggingOut ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <LogOut className="w-5 h-5" />
              )}
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-forest-mid flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar Nav */}
          <nav className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activePage === item.id
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
              <hr className="my-4 border-border" />
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingOut ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Déconnexion...
                  </>
                ) : (
                  <>
                    <LogOut className="w-4 h-4" />
                    Déconnexion
                  </>
                )}
              </button>
            </div>
          </nav>

          {/* Mobile nav */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-xl border-t border-border px-2 py-2">
            <div className="flex justify-around">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[10px] font-medium transition-all ${
                    activePage === item.id ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              ))}
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-[10px] font-medium text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                title="Se déconnecter"
              >
                {isLoggingOut ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <LogOut className="w-5 h-5" />
                )}
                <span className="mt-1">Déco</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <main className="flex-1 min-w-0 pb-20 lg:pb-0">
            {/* Page Header */}
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="font-serif text-3xl text-primary font-bold italic">
                {navItems.find(n => n.id === activePage)?.label || 'Aperçu'}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {activePage === 'overview' && 'Bienvenue dans votre espace personnel'}
                {activePage === 'bookings' && 'Suivez et gérez toutes vos réservations'}
                {activePage === 'new-booking' && 'Réservez votre prochaine aventure à Madagascar'}
                {activePage === 'wishlist' && 'Vos circuits favoris sauvegardés'}
                {activePage === 'profile' && 'Gérez vos informations personnelles'}
              </p>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
