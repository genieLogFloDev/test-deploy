import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { 
  BarChart3, Users, Calendar, DollarSign, Settings, Home,
  Package, TrendingUp, FileText, Bell, Search, Filter,
  Download, RefreshCw, LogOut, MapPin
} from 'lucide-react';
import BookingManagement from '@/components/admin/BookingManagement';
import CircuitManagement from '@/components/admin/CircuitManagement';
import StatsOverview from '@/components/admin/StatsOverview';

const sidebarLinks = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: Package, label: 'Circuits', active: false },
  { icon: FileText, label: 'Réservations', active: false },
  { icon: Users, label: 'Clients', active: false },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Settings, label: 'Paramètres', active: false },
];

const quickStats = [
  { label: 'Nouvelles Réservations', value: '+3', icon: Calendar, color: 'from-forest to-forest-mid' },
  { label: 'Revenu du Jour', value: '€1,250', icon: DollarSign, color: 'from-moss to-jungle' },
  { label: 'Nouveaux Clients', value: '+12', icon: Users, color: 'from-amber to-gold' },
  { label: 'Taux de Conversion', value: '68%', icon: TrendingUp, color: 'from-forest-mid to-jungle' },
];

export default function AdminDashboard() {
  const isAdmin = true;
  const loading = false;

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-forest font-serif text-xl italic">Chargement...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-forest font-serif text-xl">Accès Refusé</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-dark border-r border-forest/20 z-10 flex flex-col">
        <div className="p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-forest to-moss flex items-center justify-center">
              <MapPin className="w-5 h-5 text-cream" />
            </div>
            <div>
              <h2 className="text-cream font-serif text-lg font-bold italic">Madagascar</h2>
              <span className="text-moss/60 font-mono text-[0.65rem] tracking-[0.15em] uppercase">Admin Panel</span>
            </div>
          </div>

          {/* Nav */}
          <nav className="space-y-1">
            {sidebarLinks.map(({ icon: Icon, label, active }) => (
              <a
                key={label}
                href="#"
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-forest/30 text-cream'
                    : 'text-cream/50 hover:bg-forest/15 hover:text-cream/80'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{label}</span>
                {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber" />}
              </a>
            ))}
          </nav>
        </div>

        {/* User profile */}
        <div className="mt-auto p-6 border-t border-forest/15">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber to-gold flex items-center justify-center">
              <span className="text-white font-serif text-sm font-bold">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-cream text-sm font-medium truncate">Admin User</p>
              <p className="text-cream/40 text-xs truncate font-mono">admin@mada.mg</p>
            </div>
            <button className="text-cream/30 hover:text-cream/60 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Bar */}
        <header className="bg-ivory/80 backdrop-blur-md border-b border-border sticky top-0 z-20 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-forest font-serif text-xl font-semibold italic">Tableau de bord</h1>
              <Badge className="bg-amber/10 text-amber border border-amber/20 font-mono text-[0.65rem] tracking-wider uppercase">
                Démo
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-gray hover:text-forest hover:bg-forest/5">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray hover:text-forest hover:bg-forest/5 relative">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber rounded-full" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray hover:text-forest hover:bg-forest/5">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {quickStats.map(({ label, value, icon: Icon, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Card className={`bg-gradient-to-br ${color} border-0 shadow-md overflow-hidden relative group`}>
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardContent className="p-6 flex items-center justify-between relative">
                      <div>
                        <p className="text-cream/70 text-sm font-medium">{label}</p>
                        <p className="text-cream font-serif text-3xl font-bold mt-1">{value}</p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-cream/80" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Stats Overview */}
            <StatsOverview />

            {/* Main Tabs */}
            <Tabs defaultValue="bookings">
              <div className="flex items-center justify-between mb-6">
                <TabsList className="bg-ivory border border-border p-1 rounded-xl">
                  <TabsTrigger
                    value="bookings"
                    className="data-[state=active]:bg-forest data-[state=active]:text-cream text-gray rounded-lg px-5 py-2 text-sm font-medium transition-all"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Réservations
                  </TabsTrigger>
                  <TabsTrigger
                    value="circuits"
                    className="data-[state=active]:bg-forest data-[state=active]:text-cream text-gray rounded-lg px-5 py-2 text-sm font-medium transition-all"
                  >
                    <Package className="w-4 h-4 mr-2" />
                    Circuits
                  </TabsTrigger>
                  <TabsTrigger
                    value="analytics"
                    className="data-[state=active]:bg-forest data-[state=active]:text-cream text-gray rounded-lg px-5 py-2 text-sm font-medium transition-all"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </TabsTrigger>
                </TabsList>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-border text-gray hover:text-forest hover:border-forest/30">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtres
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-gray hover:text-forest hover:border-forest/30">
                    <Download className="w-4 h-4 mr-2" />
                    Exporter
                  </Button>
                </div>
              </div>

              <TabsContent value="bookings">
                <BookingManagement />
              </TabsContent>
              <TabsContent value="circuits">
                <CircuitManagement />
              </TabsContent>
              <TabsContent value="analytics">
                <Card className="bg-ivory border-border">
                  <CardContent className="p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-forest/8 flex items-center justify-center mx-auto mb-5">
                      <BarChart3 className="w-8 h-8 text-forest/40" />
                    </div>
                    <h3 className="text-forest font-serif text-xl font-semibold italic mb-2">Analytics</h3>
                    <p className="text-gray text-sm max-w-md mx-auto">
                      Les analytics détaillées seront bientôt disponibles dans cette section.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
