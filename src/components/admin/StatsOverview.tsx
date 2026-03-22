import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, Calendar, DollarSign, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import adminApi from '@/services/adminApi';

interface DashboardStats {
  totalUsers: number;
  totalBookings: number;
  totalRevenue: number;
  totalCircuits: number;
  activeBookings: number;
  pendingBookings: number;
}

const defaultStats: DashboardStats = {
  totalUsers: 0,
  totalBookings: 0,
  totalRevenue: 0,
  totalCircuits: 0,
  activeBookings: 0,
  pendingBookings: 0
};

const statCards: Array<{ key: keyof DashboardStats; label: string; icon: any; trend: string; suffix?: string; accent?: boolean; success?: boolean }> = [
  { key: 'totalBookings', label: 'Total Réservations', icon: Calendar, trend: '+2 par rapport au mois dernier' },
  { key: 'totalRevenue', label: 'Revenu Total', icon: DollarSign, trend: '+15% par rapport au mois dernier', suffix: '€' },
  { key: 'totalUsers', label: 'Total Clients', icon: Users, trend: '+5 nouveaux ce mois' },
  { key: 'activeBookings', label: 'Réservations Actives', icon: TrendingUp, trend: 'En cours', success: true },
];

export default function StatsOverview() {
  const [stats, setStats] = useState<DashboardStats>(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const response = await adminApi.getDashboardStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Fallback vers données mockées
      setStats({
        totalUsers: 156,
        totalBookings: 47,
        totalRevenue: 12450,
        totalCircuits: 12,
        activeBookings: 23,
        pendingBookings: 5
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-white border-border">
            <CardContent className="p-6">
              <div className="animate-pulse space-y-3">
                <div className="h-3 bg-muted rounded w-2/3" />
                <div className="h-8 bg-muted rounded w-1/2" />
                <div className="h-2 bg-muted rounded w-3/4" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-serif font-semibold text-forest italic">Aperçu des Statistiques</h3>
        <Button variant="outline" size="sm" onClick={fetchStats} className="flex items-center gap-2">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Actualiser
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {statCards.map(({ key, label, icon: Icon, trend, suffix, accent, success }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className={`bg-white border-border hover:shadow-md transition-shadow duration-300 ${accent ? 'ring-2 ring-forest/20' : success ? 'ring-2 ring-green-500/20' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-5 h-5 ${accent ? 'text-forest' : success ? 'text-green-600' : 'text-gray-600'}`} />
                  <span className="text-xs text-gray-500">{trend}</span>
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-gray-600">{label}</h4>
                  <p className="text-2xl font-serif font-bold text-forest">
                    {stats[key]?.toLocaleString()}{suffix}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
