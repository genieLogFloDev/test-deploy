import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3, Users, Calendar, DollarSign, Settings, Home,
  Package, TrendingUp, FileText, Bell, Search,
  RefreshCw, LogOut, Shield,
  PieChart, Mail, Star, Menu, X
} from 'lucide-react';
import { useSessionContext } from '@/context/SessionContext';
import { useToast } from '@/hooks/use-toast';
import UserProfile from '@/components/ui/UserProfile';
import BookingManagement from '@/components/admin/BookingManagement';
import CircuitManagement from '@/components/admin/CircuitManagement';
import StatsOverview from '@/components/admin/StatsOverview';
import ClientsManagement from '@/components/admin/ClientsManagement';
import AnalyticsSection from '@/components/admin/AnalyticsSection';
import SettingsSection from '@/components/admin/SettingsSection';
import UserManagement from '@/components/admin/UserManagement';
import FinancialManagement from '@/components/admin/FinancialManagement';
import ReportManagement from '@/components/admin/ReportManagement';
import SystemSettings from '@/components/admin/SystemSettings';
import ContentManagement from '@/components/admin/ContentManagement';
import EmailMarketing from '@/components/admin/EmailMarketing';
import ReviewManagement from '@/components/admin/ReviewManagement';
import InventoryManagement from '@/components/admin/InventoryManagement';

type AdminPage = 'dashboard' | 'circuits' | 'bookings' | 'clients' | 'analytics' | 'users' | 'financial' | 'reports' | 'settings' | 'content' | 'marketing' | 'reviews' | 'inventory';

const sidebarLinks: { icon: any; label: string; page: AdminPage }[] = [
  { icon: Home, label: 'Dashboard', page: 'dashboard' },
  { icon: Package, label: 'Circuits', page: 'circuits' },
  { icon: FileText, label: 'Réservations', page: 'bookings' },
  { icon: Users, label: 'Clients', page: 'clients' },
  { icon: Shield, label: 'Utilisateurs', page: 'users' },
  { icon: DollarSign, label: 'Finances', page: 'financial' },
  { icon: BarChart3, label: 'Analytics', page: 'analytics' },
  { icon: PieChart, label: 'Rapports', page: 'reports' },
  { icon: Settings, label: 'Paramètres', page: 'settings' },
  { icon: FileText, label: 'Contenu', page: 'content' },
  { icon: Mail, label: 'Marketing', page: 'marketing' },
  { icon: Star, label: 'Avis', page: 'reviews' },
  { icon: Package, label: 'Stocks', page: 'inventory' },
];

const pageTitles: Record<AdminPage, string> = {
  dashboard: 'Tableau de bord',
  circuits: 'Gestion des Circuits',
  bookings: 'Gestion des Réservations',
  clients: 'Gestion des Clients',
  users: 'Gestion des Utilisateurs',
  financial: 'Gestion Financière',
  analytics: 'Analytics',
  reports: 'Gestion des Rapports',
  settings: 'Paramètres Système',
  content: 'Gestion de Contenu',
  marketing: 'Email Marketing',
  reviews: 'Gestion des Avis',
  inventory: 'Gestion des Stocks',
};

const quickStats = [
  { label: 'Nouvelles Réservations', value: '+3', icon: Calendar, color: 'from-forest to-forest-mid' },
  { label: 'Revenu du Jour', value: '€1,250', icon: DollarSign, color: 'from-moss to-jungle' },
  { label: 'Nouveaux Clients', value: '+12', icon: Users, color: 'from-amber to-gold' },
  { label: 'Taux de Conversion', value: '68%', icon: TrendingUp, color: 'from-forest-mid to-jungle' },
];

export default function AdminDashboard() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [activePage, setActivePage] = useState<AdminPage>(() => {
    const pageFromUrl = searchParams.get('page');
    if (pageFromUrl && Object.keys(pageTitles).includes(pageFromUrl)) {
      return pageFromUrl as AdminPage;
    }
    const savedPage = localStorage.getItem('adminActivePage');
    return (savedPage as AdminPage) || 'dashboard';
  });

  const { isAuthenticated, isLoading } = useSessionContext();
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem('adminActivePage', activePage);
    const currentParams = new URLSearchParams(searchParams);
    if (activePage === 'dashboard') {
      currentParams.delete('page');
    } else {
      currentParams.set('page', activePage);
    }
    const newUrl = `${window.location.pathname}${currentParams.toString() ? '?' + currentParams.toString() : ''}`;
    if (newUrl !== window.location.pathname + window.location.search) {
      window.history.replaceState({}, '', newUrl);
    }
  }, [activePage, searchParams]);

  const handlePageChange = (page: AdminPage) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  if (!isLoading && !isAuthenticated) {
    navigate('/');
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  const SidebarNav = ({ className = '' }: { className?: string }) => (
    <nav className={`space-y-1 ${className}`}>
      {sidebarLinks.map(({ icon: Icon, label, page }) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activePage === page
              ? 'bg-primary/30 text-primary-foreground'
              : 'text-primary-foreground/50 hover:bg-primary/15 hover:text-primary-foreground/80'
          }`}
        >
          <Icon className="w-[18px] h-[18px] shrink-0" />
          <span className="truncate">{label}</span>
          {activePage === page && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent shrink-0" />}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar — desktop fixed, mobile slide-over */}
      <aside className={`
        fixed top-0 h-full w-64 bg-dark border-r border-primary/20 z-50 flex flex-col transition-transform duration-300
        lg:left-0 lg:translate-x-0
        ${sidebarOpen ? 'left-0 translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/Madagasacar_Travel_Agency.png"
                alt="Madagascar Travel Agency"
                className="h-10 w-auto object-contain"
              />
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg hover:bg-primary/20 text-primary-foreground/60">
              <X className="w-5 h-5" />
            </button>
          </div>
          <SidebarNav />
        </div>
        <div className="p-6 border-t border-primary/15">
          <UserProfile showSettings={false} />
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <header className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-20 px-4 sm:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-secondary text-muted-foreground"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-primary font-serif text-lg sm:text-xl font-semibold italic truncate">{pageTitles[activePage]}</h1>
              <Badge className="bg-accent/10 text-accent border border-accent/20 font-mono text-[0.65rem] tracking-wider uppercase hidden sm:inline-flex">
                Démo
              </Badge>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/5">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/5 relative">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/5 hidden sm:inline-flex">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePage === 'dashboard' && <DashboardContent />}
                {activePage === 'circuits' && <CircuitManagement />}
                {activePage === 'bookings' && <BookingManagement />}
                {activePage === 'clients' && <ClientsManagement />}
                {activePage === 'users' && <UserManagement />}
                {activePage === 'financial' && <FinancialManagement />}
                {activePage === 'analytics' && <AnalyticsSection />}
                {activePage === 'reports' && <ReportManagement />}
                {activePage === 'settings' && <SystemSettings />}
                {activePage === 'content' && <ContentManagement />}
                {activePage === 'marketing' && <EmailMarketing />}
                {activePage === 'reviews' && <ReviewManagement />}
                {activePage === 'inventory' && <InventoryManagement />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardContent() {
  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {quickStats.map(({ label, value, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className={`bg-gradient-to-br ${color} border-0 shadow-md overflow-hidden relative group`}>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardContent className="p-4 sm:p-6 flex items-center justify-between relative">
                <div className="min-w-0">
                  <p className="text-primary-foreground/70 text-xs sm:text-sm font-medium truncate">{label}</p>
                  <p className="text-primary-foreground font-serif text-2xl sm:text-3xl font-bold mt-1">{value}</p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 ml-2">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground/80" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <StatsOverview />

      {/* Recent activity sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardContent className="p-4 sm:p-6">
            <h3 className="font-serif font-semibold text-primary italic text-lg mb-4">Réservations récentes</h3>
            {[
              { name: 'Jean Dupont', circuit: 'Andasibe Discovery', date: '15/04/2024', status: 'Confirmé', statusClass: 'bg-jungle/10 text-jungle' },
              { name: 'Marie Martin', circuit: 'Allée des Baobabs', date: '20/05/2024', status: 'En attente', statusClass: 'bg-amber/10 text-amber' },
              { name: 'Pierre Bernard', circuit: 'Paradis Nosy Be', date: '10/06/2024', status: 'Annulé', statusClass: 'bg-destructive/10 text-destructive' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0 gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.circuit} · {item.date}</p>
                </div>
                <Badge variant="outline" className={`${item.statusClass} shrink-0 text-[10px] sm:text-xs`}>{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4 sm:p-6">
            <h3 className="font-serif font-semibold text-primary italic text-lg mb-4">Circuits populaires</h3>
            {[
              { name: 'Andasibe Discovery', bookings: 34, fill: 85 },
              { name: 'Allée des Baobabs', bookings: 28, fill: 70 },
              { name: 'Paradis Nosy Be', bookings: 22, fill: 55 },
              { name: 'Tsingy de Bemaraha', bookings: 18, fill: 45 },
            ].map((item, i) => (
              <div key={i} className="py-3 border-b border-border last:border-0">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground font-mono shrink-0 ml-2">{item.bookings} rés.</p>
                </div>
                <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-moss rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.fill}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
