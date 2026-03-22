import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, Calendar, MapPin, Star, TrendingUp, Clock, 
  CheckCircle, AlertCircle, DollarSign, MessageSquare,
  Settings, LogOut, User, Mail, Phone
} from 'lucide-react';
import { useAuth, useBookings, useCircuits, useNotifications, useContact } from '@/hooks/useApi';
import { type Lang, texts } from '@/lib/i18n';

const Dashboard = ({ lang = 'fr' }) => {
  const t = texts[lang];
  const { user, logout, isAuthenticated } = useAuth();
  const { bookings, fetchBookings } = useBookings();
  const { circuits, fetchCircuits } = useCircuits();
  const { notifications, unreadCount, fetchNotifications } = useNotifications();
  const { messages, fetchMessages } = useContact();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!isAuthenticated) return;
      
      setLoading(true);
      try {
        await Promise.all([
          fetchBookings(),
          fetchCircuits(),
          fetchNotifications(),
          fetchMessages(),
        ]);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [isAuthenticated, fetchBookings, fetchCircuits, fetchNotifications, fetchMessages]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">Accès requis</h2>
            <p className="text-muted-foreground mb-6">Veuillez vous connecter pour accéder au tableau de bord</p>
            <Button onClick={() => window.location.href = '/account'}>
              Se connecter
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  const stats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
    confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
    totalRevenue: bookings.reduce((sum, b) => sum + (parseFloat(b.final_price || b.total_price) || 0), 0),
    totalCircuits: circuits.length,
    unreadMessages: messages.filter(m => m.status === 'new').length,
    unreadNotifications: unreadCount,
  };

  const recentBookings = bookings.slice(0, 5);
  const recentMessages = messages.slice(0, 5);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-serif font-bold text-primary italic">
                Madagascar Travel Agency
              </h1>
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                {user?.role === 'admin' ? 'Admin' : 'Client'}
              </Badge>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Button variant="ghost" size="sm" className="relative">
                  <MessageSquare className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium">{user?.first_name} {user?.last_name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
              </div>
              
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-serif font-bold text-primary italic mb-2">
            Bienvenue, {user?.first_name}!
          </h2>
          <p className="text-muted-foreground">
            Voici un aperçu de votre activité {user?.role === 'admin' ? 'administrative' : 'personnelle'}.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: 'Total Réservations',
              value: stats.totalBookings,
              icon: Calendar,
              color: 'bg-blue-500',
              change: '+12%',
            },
            {
              title: 'En Attente',
              value: stats.pendingBookings,
              icon: Clock,
              color: 'bg-yellow-500',
              change: stats.pendingBookings > 0 ? 'À traiter' : 'Aucune',
            },
            {
              title: 'Confirmées',
              value: stats.confirmedBookings,
              icon: CheckCircle,
              color: 'bg-green-500',
              change: '+8%',
            },
            {
              title: 'Revenus',
              value: `${stats.totalRevenue.toFixed(2)}€`,
              icon: DollarSign,
              color: 'bg-purple-500',
              change: '+15%',
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 text-${stat.color.replace('bg-', '')}`} />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {stat.change}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Aperçu</TabsTrigger>
            <TabsTrigger value="bookings">Réservations</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="settings">Paramètres</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Réservations récentes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBookings.length > 0 ? (
                      recentBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{booking.circuit_name}</p>
                            <p className="text-sm text-muted-foreground">
                              {booking.start_date} • {booking.num_participants} personne(s)
                            </p>
                          </div>
                          <Badge 
                            variant={booking.status === 'confirmed' ? 'default' : 'secondary'}
                            className={booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : ''}
                          >
                            {booking.status}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        Aucune réservation récente
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Messages */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Messages récents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentMessages.length > 0 ? (
                      recentMessages.map((message) => (
                        <div key={message.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{message.name}</p>
                            <p className="text-sm text-muted-foreground">{message.subject}</p>
                          </div>
                          <Badge 
                            variant={message.status === 'new' ? 'default' : 'secondary'}
                            className={message.status === 'new' ? 'bg-red-100 text-red-800' : ''}
                          >
                            {message.status}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        Aucun message récent
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle>Toutes les réservations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.length > 0 ? (
                    bookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{booking.circuit_name}</h3>
                          <Badge 
                            variant={booking.status === 'confirmed' ? 'default' : 'secondary'}
                            className={booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : ''}
                          >
                            {booking.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Date</p>
                            <p className="font-medium">{booking.start_date}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Participants</p>
                            <p className="font-medium">{booking.num_participants}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Prix total</p>
                            <p className="font-medium">{booking.final_price || booking.total_price}€</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Client</p>
                            <p className="font-medium">{booking.user_email}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8">
                      Aucune réservation
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages">
            <Card>
              <CardHeader>
                <CardTitle>Messages de contact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {messages.length > 0 ? (
                    messages.map((message) => (
                      <div key={message.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{message.name}</h3>
                            <p className="text-sm text-muted-foreground">{message.email}</p>
                          </div>
                          <Badge 
                            variant={message.status === 'new' ? 'default' : 'secondary'}
                            className={message.status === 'new' ? 'bg-red-100 text-red-800' : ''}
                          >
                            {message.status}
                          </Badge>
                        </div>
                        <div className="mb-2">
                          <p className="text-sm text-muted-foreground">Sujet: {message.subject}</p>
                        </div>
                        <div>
                          <p className="text-sm">{message.message}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8">
                      Aucun message
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres du compte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-4">Informations personnelles</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span>{user?.first_name} {user?.last_name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{user?.email}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{user?.phone || 'Non renseigné'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-4">Actions</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Settings className="w-4 h-4 mr-2" />
                        Modifier le profil
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <LogOut className="w-4 h-4 mr-2" />
                        Se déconnecter
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
