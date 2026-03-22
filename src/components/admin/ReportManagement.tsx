import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  FileText, Download, Calendar, Filter, Search, RefreshCw,
  BarChart3, PieChart, TrendingUp, Eye, Edit, Trash2,
  Printer, Mail, Share2, FileSpreadsheet, FileBarChart,
  Clock, CheckCircle, AlertCircle, Users, DollarSign
} from 'lucide-react';
import { motion } from 'framer-motion';

interface Report {
  id: number;
  title: string;
  type: 'financial' | 'booking' | 'user' | 'custom';
  status: 'generating' | 'completed' | 'failed';
  createdAt: string;
  size: string;
  downloadUrl?: string;
  generatedBy: string;
  period: string;
}

const ReportManagement = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setIsLoading(true);
    // Simuler API call
    setTimeout(() => {
      setReports([
        {
          id: 1,
          title: 'Rapport Mensuel - Mars 2024',
          type: 'financial',
          status: 'completed',
          createdAt: '2024-03-20',
          size: '2.4 MB',
          downloadUrl: '/reports/march-2024.pdf',
          generatedBy: 'Admin',
          period: 'Mars 2024'
        },
        {
          id: 2,
          title: 'Analyse des Réservations Q1 2024',
          type: 'booking',
          status: 'completed',
          createdAt: '2024-03-15',
          size: '1.8 MB',
          downloadUrl: '/reports/q1-2024.pdf',
          generatedBy: 'Admin',
          period: 'Q1 2024'
        },
        {
          id: 3,
          title: 'Rapport Utilisateurs Actifs',
          type: 'user',
          status: 'generating',
          createdAt: '2024-03-20',
          size: 'En cours...',
          generatedBy: 'Admin',
          period: 'Mars 2024'
        }
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.generatedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || report.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTypeBadge = (type: string) => {
    const colors = {
      financial: 'bg-green-100 text-green-800',
      booking: 'bg-blue-100 text-blue-800',
      user: 'bg-purple-100 text-purple-800',
      custom: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      generating: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      financial: DollarSign,
      booking: Calendar,
      user: Users,
      custom: FileText
    };
    return icons[type] || FileText;
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      completed: CheckCircle,
      generating: Clock,
      failed: AlertCircle
    };
    return icons[status] || Clock;
  };

  const handleGenerateReport = (type: string, title: string) => {
    const newReport: Report = {
      id: reports.length + 1,
      title,
      type: type as any,
      status: 'generating',
      createdAt: new Date().toISOString().split('T')[0],
      size: 'En cours...',
      generatedBy: 'Admin',
      period: 'Période actuelle'
    };

    setReports([newReport, ...reports]);
    setShowGenerateModal(false);

    // Simuler la génération du rapport
    setTimeout(() => {
      setReports(prev => prev.map(r => 
        r.id === newReport.id 
          ? { ...r, status: 'completed', size: '1.2 MB', downloadUrl: `/reports/${newReport.id}.pdf` }
          : r
      ));
    }, 3000);
  };

  const handleDeleteReport = (reportId: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce rapport ?')) {
      setReports(reports.filter(r => r.id !== reportId));
    }
  };

  const reportTemplates = [
    {
      type: 'financial',
      title: 'Rapport Financier Mensuel',
      description: 'Revenus, dépenses et profitabilité',
      icon: DollarSign
    },
    {
      type: 'booking',
      title: 'Analyse des Réservations',
      description: 'Statistiques et tendances des réservations',
      icon: Calendar
    },
    {
      type: 'user',
      title: 'Rapport Utilisateurs',
      description: 'Croissance et engagement des utilisateurs',
      icon: Users
    },
    {
      type: 'custom',
      title: 'Rapport Personnalisé',
      description: 'Créez un rapport sur mesure',
      icon: FileText
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Rapports</h2>
          <p className="text-gray-600">Générez et consultez tous vos rapports</p>
        </div>
        <Button onClick={() => setShowGenerateModal(true)} className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Générer un rapport
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Rapports</p>
                <p className="text-2xl font-bold">{reports.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Complétés</p>
                <p className="text-2xl font-bold">{reports.filter(r => r.status === 'completed').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">En cours</p>
                <p className="text-2xl font-bold">{reports.filter(r => r.status === 'generating').length}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Espace utilisé</p>
                <p className="text-2xl font-bold">6.2 MB</p>
              </div>
              <FileSpreadsheet className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher un rapport..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Tous les types</option>
              <option value="financial">Financier</option>
              <option value="booking">Réservations</option>
              <option value="user">Utilisateurs</option>
              <option value="custom">Personnalisé</option>
            </select>
            <Button variant="outline" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Actualiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Rapports Disponibles</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReports.map((report, index) => {
                const TypeIcon = getTypeIcon(report.type);
                const StatusIcon = getStatusIcon(report.status);
                
                return (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <TypeIcon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{report.title}</div>
                        <div className="text-sm text-gray-500">
                          Généré par {report.generatedBy} • {report.createdAt}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTypeBadge(report.type)}>
                            {report.type === 'financial' ? 'Financier' :
                             report.type === 'booking' ? 'Réservations' :
                             report.type === 'user' ? 'Utilisateurs' : 'Personnalisé'}
                          </Badge>
                          <Badge className={getStatusBadge(report.status)} variant="outline">
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {report.status === 'completed' ? 'Complété' :
                             report.status === 'generating' ? 'En cours' : 'Échoué'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">{report.size}</span>
                      {report.status === 'completed' && (
                        <>
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Mail className="w-3 h-3" />
                          </Button>
                        </>
                      )}
                      <Button size="sm" variant="outline">
                        <Share2 className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteReport(report.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Générer un Nouveau Rapport</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reportTemplates.map((template, index) => {
                  const Icon = template.icon;
                  return (
                    <motion.div
                      key={template.type}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
                      onClick={() => handleGenerateReport(template.type, template.title)}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <h3 className="font-medium">{template.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{template.description}</p>
                    </motion.div>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setShowGenerateModal(false)}>
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ReportManagement;
