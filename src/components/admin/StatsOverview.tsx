import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users, Calendar, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const statCards: Array<{ key: keyof typeof defaultStats; label: string; icon: any; trend: string; suffix?: string; accent?: boolean; success?: boolean }> = [
  { key: 'totalBookings', label: 'Total Réservations', icon: Calendar, trend: '+2 par rapport au mois dernier' },
  { key: 'totalRevenue', label: 'Revenu Total', icon: DollarSign, trend: '+15% par rapport au mois dernier', suffix: '€' },
  { key: 'pendingBookings', label: 'En Attente', icon: Users, trend: 'Réservations à confirmer', accent: true },
  { key: 'confirmedBookings', label: 'Confirmées', icon: TrendingUp, trend: 'Réservations validées', success: true },
];

const defaultStats = { totalBookings: 0, totalRevenue: 0, pendingBookings: 0, confirmedBookings: 0 };

export default function StatsOverview() {
  const [stats, setStats] = useState(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setStats({ totalBookings: 12, totalRevenue: 8500, pendingBookings: 3, confirmedBookings: 8 });
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
  }, []);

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
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {statCards.map(({ key, label, icon: Icon, trend, suffix, accent, success }, i) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card className="bg-white border-border hover:shadow-md transition-shadow duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray">{label}</CardTitle>
              <div className="w-8 h-8 rounded-lg bg-forest/6 flex items-center justify-center group-hover:bg-forest/10 transition-colors">
                <Icon className="h-4 w-4 text-forest/60" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`font-serif text-3xl font-bold ${accent ? 'text-amber' : success ? 'text-jungle' : 'text-forest'}`}>
                {stats[key]}{suffix || ''}
              </div>
              <p className="text-xs text-gray/70 mt-1">{trend}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
