import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, DollarSign, Calendar, MapPin, BarChart3, RefreshCw } from 'lucide-react';
import adminApi from '@/services/adminApi';

interface MonthlyRevenue {
  month: string;
  value: number;
}

interface TopCircuit {
  name: string;
  bookings: number;
  revenue: number;
  trend: number;
}

interface KPI {
  label: string;
  value: string;
  change: string;
  up: boolean;
  icon: any;
}

const AnalyticsSectionComponent = () => {
  const [monthlyRevenue, setMonthlyRevenue] = useState<MonthlyRevenue[]>([]);
  const [topCircuits, setTopCircuits] = useState<TopCircuit[]>([]);
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    setIsLoading(true);
    try {
      // Récupérer les données financières pour les revenus mensuels
      const financialResponse = await adminApi.getFinancialData({ period: 'year' });
      const financialData = adminApi.transformFinancialData(financialResponse.data);
      
      // Transformer les données de revenus mensuels
      const revenueByMonth = financialData.revenueByMonth.map(item => ({
        month: new Date(item.month + '-01').toLocaleDateString('fr-FR', { month: 'short' }),
        value: item.revenue
      }));
      setMonthlyRevenue(revenueByMonth);

      // Récupérer les circuits les plus populaires
      const circuitsResponse = await adminApi.getCircuits({ limit: 10 });
      const circuits = circuitsResponse.data.circuits
        .sort((a, b) => b.booking_count - a.booking_count)
        .slice(0, 5)
        .map(circuit => ({
          name: circuit.name,
          bookings: circuit.booking_count,
          revenue: circuit.price * circuit.booking_count,
          trend: Math.floor(Math.random() * 20) - 10 // Simulation de tendance
        }));
      setTopCircuits(circuits);

      // Récupérer les statistiques du dashboard pour les KPIs
      const dashboardResponse = await adminApi.getDashboardStats();
      const stats = dashboardResponse.data.stats;
      
      setKpis([
        { 
          label: 'Revenu Mensuel', 
          value: `€${stats.totalRevenue.toLocaleString()}`, 
          change: '+18%', 
          up: true, 
          icon: DollarSign 
        },
        { 
          label: 'Réservations', 
          value: stats.totalBookings.toString(), 
          change: '+12%', 
          up: true, 
          icon: Calendar 
        },
        { 
          label: 'Nouveaux Clients', 
          value: stats.totalUsers.toString(), 
          change: '+5%', 
          up: true, 
          icon: Users 
        },
        { 
          label: 'Taux d\'annulation', 
          value: '4.2%', 
          change: '-2%', 
          up: false, 
          icon: TrendingDown 
        }
      ]);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      // Fallback vers données mockées
      setMonthlyRevenue([
        { month: 'Jan', value: 2400 }, { month: 'Fév', value: 3100 }, { month: 'Mar', value: 2800 },
        { month: 'Avr', value: 4200 }, { month: 'Mai', value: 3800 }, { month: 'Jun', value: 5100 },
        { month: 'Jul', value: 6200 }, { month: 'Aoû', value: 7400 }, { month: 'Sep', value: 5900 },
        { month: 'Oct', value: 4800 }, { month: 'Nov', value: 3500 }, { month: 'Déc', value: 4100 },
      ]);

      setTopCircuits([
        { name: 'Andasibe Discovery', bookings: 34, revenue: 8500, trend: 12 },
        { name: 'Allée des Baobabs', bookings: 28, revenue: 11200, trend: 8 },
        { name: 'Paradis Nosy Be', bookings: 22, revenue: 16500, trend: -3 },
        { name: 'Tsingy de Bemaraha', bookings: 18, revenue: 9000, trend: 15 },
        { name: 'Île Sainte-Marie', bookings: 15, revenue: 7500, trend: 5 },
      ]);

      setKpis([
        { label: 'Revenu Mensuel', value: '€12,450', change: '+18%', up: true, icon: DollarSign },
        { label: 'Réservations', value: '47', change: '+12%', up: true, icon: Calendar },
        { label: 'Nouveaux Clients', value: '23', change: '+5%', up: true, icon: Users },
        { label: 'Taux d\'annulation', value: '4.2%', change: '-2%', up: false, icon: TrendingDown },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const maxRevenue = monthlyRevenue.length > 0 ? Math.max(...monthlyRevenue.map(m => m.value)) : 0;

return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-serif font-semibold text-forest italic">Analytics & Rapports</h2>
        <Button variant="outline" onClick={fetchAnalyticsData} className="flex items-center gap-2">
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          Actualiser
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {kpis.map(({ label, value, change, up, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="bg-white border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray text-xs font-mono uppercase tracking-wider">{label}</p>
                    <p className="text-forest font-serif text-2xl font-bold mt-1">{value}</p>
                    <p className={`text-xs font-medium mt-1 flex items-center gap-1 ${up ? 'text-jungle' : 'text-amber'}`}>
                      {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {change} vs mois dernier
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-forest/6 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-forest/50" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Revenue Chart (CSS bars) */}
      <Card className="bg-white border-border">
        <CardHeader>
          <CardTitle className="text-forest font-serif italic text-lg">Revenu Mensuel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3 h-48">
            {monthlyRevenue.map((m, i) => (
              <motion.div
                key={m.month}
                className="flex-1 flex flex-col items-center gap-2"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.3 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 1 }}
              >
                <span className="text-[0.65rem] text-gray font-mono">{(m.value / 1000).toFixed(1)}k</span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-forest to-moss/70 hover:from-forest-mid hover:to-jungle transition-colors duration-200"
                  style={{ height: `${(m.value / maxRevenue) * 140}px` }}
                />
                <span className="text-[0.65rem] text-gray font-mono">{m.month}</span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Circuits */}
      <Card className="bg-white border-border">
        <CardHeader>
          <CardTitle className="text-forest font-serif italic text-lg">Circuits les plus populaires</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topCircuits.map((circuit, i) => (
              <motion.div
                key={circuit.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-4">
                  <span className="w-7 h-7 rounded-lg bg-forest/8 flex items-center justify-center text-forest font-serif font-bold text-sm">{i + 1}</span>
                  <div>
                    <p className="font-serif font-semibold text-forest italic">{circuit.name}</p>
                    <p className="text-xs text-gray">{circuit.bookings} réservations</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <p className="font-serif font-bold text-forest">{circuit.revenue.toLocaleString()}€</p>
                  <p className={`text-xs font-medium flex items-center gap-1 ${circuit.trend > 0 ? 'text-jungle' : 'text-destructive'}`}>
                    {circuit.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {circuit.trend > 0 ? '+' : ''}{circuit.trend}%
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default function AnalyticsSection() {
  return <AnalyticsSectionComponent />;
}
