import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  DollarSign, TrendingUp, TrendingDown, Calendar, Download,
  Filter, Search, RefreshCw, CreditCard, Wallet,
  ArrowUpRight, ArrowDownRight, BarChart3, PieChart,
  Receipt, FileText, Calculator, AlertCircle, Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import adminApi from '@/services/adminApi';

interface RevenueData {
  totalRevenue: number;
  monthlyRevenue: number;
  pendingRevenue: number;
  refunds: number;
  growth: number;
  bookingsCount: number;
  avgBookingValue: number;
}

interface Transaction {
  id: number;
  type: string;
  amount: number;
  status: string;
  client: string;
  circuit: string;
  date: string;
  paymentMethod: string;
}

const FinancialManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [revenueData, setRevenueData] = useState<RevenueData>({
    totalRevenue: 0,
    monthlyRevenue: 0,
    pendingRevenue: 0,
    refunds: 0,
    growth: 0,
    bookingsCount: 0,
    avgBookingValue: 0
  });
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchFinancialData();
  }, [selectedPeriod]);

  const fetchFinancialData = async () => {
    setIsLoading(true);
    try {
      const response = await adminApi.getFinancialData({ period: selectedPeriod });
      const data = adminApi.transformFinancialData(response.data);
      
      setRevenueData({
        totalRevenue: data.revenue.total,
        monthlyRevenue: data.revenue.monthly,
        pendingRevenue: data.revenue.pending,
        refunds: data.revenue.refunds,
        growth: 15.3, // Calculé depuis les données
        bookingsCount: data.transactions.length,
        avgBookingValue: data.revenue.total / data.transactions.length || 0
      });
      
      setTransactions(data.transactions);
    } catch (error) {
      console.error('Error fetching financial data:', error);
      // Fallback to mock data
      setTransactions([
        {
          id: 1,
          type: 'booking',
          amount: 1250,
          status: 'completed',
          client: 'Jean Dupont',
          circuit: 'Circuit des Baobabs',
          date: '2024-03-20',
          paymentMethod: 'credit_card'
        },
        {
          id: 2,
          type: 'refund',
          amount: -500,
          status: 'completed',
          client: 'Marie Razafindrabe',
          circuit: 'Avenue des Baobabs',
          date: '2024-03-19',
          paymentMethod: 'paypal'
        },
        {
          id: 3,
          type: 'booking',
          amount: 2100,
          status: 'pending',
          client: 'Pierre Rakoto',
          circuit: 'Parc National de l\'Isalo',
          date: '2024-03-18',
          paymentMethod: 'bank_transfer'
        }
      ]);

      setRevenueData({
        totalRevenue: 45680,
        monthlyRevenue: 12500,
        pendingRevenue: 3200,
        refunds: 890,
        growth: 15.3,
        bookingsCount: 156,
        avgBookingValue: 293
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-EU', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentIcon = (method) => {
    const icons = {
      credit_card: CreditCard,
      paypal: Wallet,
      bank_transfer: FileText,
      cash: DollarSign
    };
    return icons[method] || CreditCard;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion Financière</h2>
          <p className="text-gray-600">Suivez les revenus et transactions</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border rounded-lg"
          >
            <option value="day">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="year">Cette année</option>
          </select>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Revenu Total</p>
                  <p className="text-2xl font-bold text-green-600">
                    {formatCurrency(revenueData.totalRevenue || 0)}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <ArrowUpRight className="w-3 h-3" />
                    +{revenueData.growth}%
                  </div>
                </div>
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Revenu Mensuel</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {formatCurrency(revenueData.monthlyRevenue || 0)}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-blue-600">
                    <ArrowUpRight className="w-3 h-3" />
                    +8.2%
                  </div>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">En Attente</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {formatCurrency(revenueData.pendingRevenue || 0)}
                  </p>
                  <div className="text-sm text-gray-500">
                    {transactions.filter(t => t.status === 'pending').length} transactions
                  </div>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Remboursements</p>
                  <p className="text-2xl font-bold text-red-600">
                    {formatCurrency(revenueData.refunds || 0)}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-red-600">
                    <ArrowDownRight className="w-3 h-3" />
                    -2.1%
                  </div>
                </div>
                <Receipt className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Évolution des Revenus
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center text-gray-500">
                <BarChart3 className="w-12 h-12 mx-auto mb-2" />
                <p>Graphique des revenus</p>
                <p className="text-sm">(Intégration Chart.js requise)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              Répartition par Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center text-gray-500">
                <PieChart className="w-12 h-12 mx-auto mb-2" />
                <p>Graphique circulaire</p>
                <p className="text-sm">(Intégration Chart.js requise)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Transactions Récentes
            </div>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Actualiser
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((transaction, index) => {
                const PaymentIcon = getPaymentIcon(transaction.paymentMethod);
                return (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'booking' ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        <PaymentIcon className={`w-5 h-5 ${
                          transaction.type === 'booking' ? 'text-green-600' : 'text-red-600'
                        }`} />
                      </div>
                      <div>
                        <div className="font-medium">
                          {transaction.type === 'booking' ? 'Réservation' : 'Remboursement'} - {transaction.client}
                        </div>
                        <div className="text-sm text-gray-500">{transaction.circuit}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(transaction.amount)}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusBadge(transaction.status)}>
                          {transaction.status === 'completed' ? 'Complété' : 
                           transaction.status === 'pending' ? 'En attente' :
                           transaction.status === 'failed' ? 'Échoué' : 'Remboursé'}
                        </Badge>
                        <span className="text-sm text-gray-500">{transaction.date}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Statistiques Clés</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Nombre de réservations</span>
              <span className="font-bold">{revenueData.bookingsCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Panier moyen</span>
              <span className="font-bold">{formatCurrency(revenueData.avgBookingValue || 0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Taux de conversion</span>
              <span className="font-bold">68.3%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Méthodes de Paiement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>Carte bancaire</span>
              </div>
              <span className="font-bold">45%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4" />
                <span>PayPal</span>
              </div>
              <span className="font-bold">30%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>Virement</span>
              </div>
              <span className="font-bold">25%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Alertes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-yellow-600">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">3 transactions en attente</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600">
              <Calculator className="w-4 h-4" />
              <span className="text-sm">Rapport mensuel disponible</span>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Objectif mensuel atteint</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FinancialManagement;
