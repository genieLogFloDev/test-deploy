import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Mail, Send, Users, Target, TrendingUp, Calendar, Filter,
  Search, RefreshCw, Edit, Trash2, Plus, Eye, BarChart3,
  Clock, CheckCircle, AlertCircle, FileText, Image, Link,
  Zap, Gift, Star, Megaphone, Mailbox
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Campaign {
  id: number;
  name: string;
  subject: string;
  type: 'newsletter' | 'promotion' | 'announcement' | 'welcome';
  status: 'draft' | 'scheduled' | 'sent' | 'paused';
  targetAudience: string;
  sentCount?: number;
  openRate?: number;
  clickRate?: number;
  createdAt: string;
  scheduledFor?: string;
  template?: string;
}

interface Subscriber {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  status: 'active' | 'unsubscribed' | 'bounced';
  subscribedAt: string;
  lastOpen?: string;
  segment: string;
  preferences: string[];
}

const EmailMarketing = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [activeTab, setActiveTab] = useState('campaigns');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setCampaigns([
        {
          id: 1,
          name: 'Newsletter Mars 2024',
          subject: 'Découvrez nos nouvelles aventures',
          type: 'newsletter',
          status: 'sent',
          targetAudience: 'Tous les abonnés',
          sentCount: 1250,
          openRate: 68.5,
          clickRate: 12.3,
          createdAt: '2024-03-01'
        },
        {
          id: 2,
          name: 'Promotion Printemps',
          subject: '-20% sur tous les circuits',
          type: 'promotion',
          status: 'scheduled',
          targetAudience: 'Clients actifs',
          scheduledFor: '2024-03-25 10:00',
          createdAt: '2024-03-20'
        },
        {
          id: 3,
          name: 'Nouveaux Circuits',
          subject: 'Explorez nos destinations inédites',
          type: 'announcement',
          status: 'draft',
          targetAudience: 'Tous les abonnés',
          createdAt: '2024-03-20'
        }
      ]);

      setSubscribers([
        {
          id: 1,
          email: 'jean.dupont@email.com',
          firstName: 'Jean',
          lastName: 'Dupont',
          status: 'active',
          subscribedAt: '2024-01-15',
          lastOpen: '2024-03-19',
          segment: 'Clients fidèles',
          preferences: ['newsletter', 'promotions']
        },
        {
          id: 2,
          email: 'marie.razaf@email.com',
          firstName: 'Marie',
          lastName: 'Razafindrabe',
          status: 'active',
          subscribedAt: '2024-02-10',
          segment: 'Nouveaux clients',
          preferences: ['newsletter']
        },
        {
          id: 3,
          email: 'pierre.rakoto@email.com',
          firstName: 'Pierre',
          lastName: 'Rakoto',
          status: 'unsubscribed',
          subscribedAt: '2023-12-20',
          segment: 'Anciens clients',
          preferences: []
        }
      ]);

      setIsLoading(false);
    }, 1000);
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || campaign.type === selectedType;
    return matchesSearch && matchesType;
  });

  const filteredSubscribers = subscribers.filter(subscriber => {
    const matchesSearch = subscriber.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subscriber.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subscriber.lastName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getTypeBadge = (type: string) => {
    const colors = {
      newsletter: 'bg-blue-100 text-blue-800',
      promotion: 'bg-green-100 text-green-800',
      announcement: 'bg-purple-100 text-purple-800',
      welcome: 'bg-yellow-100 text-yellow-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      draft: 'bg-gray-100 text-gray-800',
      scheduled: 'bg-blue-100 text-blue-800',
      sent: 'bg-green-100 text-green-800',
      paused: 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      draft: FileText,
      scheduled: Clock,
      sent: CheckCircle,
      paused: AlertCircle
    };
    return icons[status] || FileText;
  };

  const handleCreateCampaign = (campaignType: string) => {
    const newCampaign: Campaign = {
      id: campaigns.length + 1,
      name: `Nouvelle campagne ${campaignType}`,
      subject: 'Sujet à définir',
      type: campaignType as any,
      status: 'draft',
      targetAudience: 'Tous les abonnés',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setCampaigns([newCampaign, ...campaigns]);
    setShowCreateModal(false);
  };

  const campaignTemplates = [
    {
      type: 'newsletter',
      name: 'Newsletter mensuelle',
      description: 'Informations et actualités',
      icon: Mail
    },
    {
      type: 'promotion',
      name: 'Promotion spéciale',
      description: 'Offres et réductions',
      icon: Gift
    },
    {
      type: 'announcement',
      name: 'Annonce importante',
      description: 'Nouveautés et changements',
      icon: Megaphone
    },
    {
      type: 'welcome',
      name: 'Email de bienvenue',
      description: 'Pour nouveaux abonnés',
      icon: Star
    }
  ];

  const renderCampaigns = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total campagnes</p>
                <p className="text-2xl font-bold">{campaigns.length}</p>
              </div>
              <Mailbox className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Envoyées</p>
                <p className="text-2xl font-bold">{campaigns.filter(c => c.status === 'sent').length}</p>
              </div>
              <Send className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Taux d'ouverture</p>
                <p className="text-2xl font-bold">68.5%</p>
              </div>
              <Eye className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Taux de clic</p>
                <p className="text-2xl font-bold">12.3%</p>
              </div>
              <Link className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaigns List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Campagnes Email
            </div>
            <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Nouvelle campagne
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <AnimatePresence>
              {filteredCampaigns.map((campaign, index) => {
                const StatusIcon = getStatusIcon(campaign.status);
                
                return (
                  <motion.div
                    key={campaign.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className="border rounded-lg p-4 hover:bg-gray-50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <StatusIcon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium">{campaign.name}</h3>
                            <Badge className={getTypeBadge(campaign.type)}>
                              {campaign.type === 'newsletter' ? 'Newsletter' :
                               campaign.type === 'promotion' ? 'Promotion' :
                               campaign.type === 'announcement' ? 'Annonce' : 'Bienvenue'}
                            </Badge>
                            <Badge className={getStatusBadge(campaign.status)}>
                              {campaign.status === 'draft' ? 'Brouillon' :
                               campaign.status === 'scheduled' ? 'Programmée' :
                               campaign.status === 'sent' ? 'Envoyée' : 'En pause'}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-2">{campaign.subject}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>{campaign.targetAudience}</span>
                            <span>Créée: {campaign.createdAt}</span>
                            {campaign.scheduledFor && <span>Programmée: {campaign.scheduledFor}</span>}
                          </div>
                          {campaign.status === 'sent' && (
                            <div className="flex items-center gap-4 mt-2 text-sm">
                              <span className="text-green-600">
                                {campaign.sentCount} envoyés
                              </span>
                              <span className="text-blue-600">
                                {campaign.openRate}% ouverture
                              </span>
                              <span className="text-orange-600">
                                {campaign.clickRate}% clics
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSubscribers = () => (
    <div className="space-y-6">
      {/* Subscribers Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total abonnés</p>
                <p className="text-2xl font-bold">{subscribers.length}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Actifs</p>
                <p className="text-2xl font-bold">{subscribers.filter(s => s.status === 'active').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Désinscrits</p>
                <p className="text-2xl font-bold">{subscribers.filter(s => s.status === 'unsubscribed').length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Nouveaux</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Zap className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscribers List */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Abonnés</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <AnimatePresence>
              {filteredSubscribers.map((subscriber, index) => (
                <motion.div
                  key={subscriber.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
                      {subscriber.firstName[0]}{subscriber.lastName[0]}
                    </div>
                    <div>
                      <div className="font-medium">{subscriber.firstName} {subscriber.lastName}</div>
                      <div className="text-sm text-gray-500">{subscriber.email}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={
                          subscriber.status === 'active' ? 'bg-green-100 text-green-800' :
                          subscriber.status === 'unsubscribed' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                        }>
                          {subscriber.status === 'active' ? 'Actif' :
                           subscriber.status === 'unsubscribed' ? 'Désinscrit' : 'Erreur'}
                        </Badge>
                        <span className="text-xs text-gray-500">{subscriber.segment}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Abonné le {subscriber.subscribedAt}</div>
                    {subscriber.lastOpen && (
                      <div className="text-xs text-green-600">Dernière ouverture: {subscriber.lastOpen}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Email Marketing</h2>
          <p className="text-gray-600">Gérez vos campagnes email et abonnés</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('campaigns')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'campaigns'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Campagnes
          </button>
          <button
            onClick={() => setActiveTab('subscribers')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'subscribers'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Abonnés
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'campaigns' ? renderCampaigns() : renderSubscribers()}

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Créer une Campagne</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {campaignTemplates.map((template, index) => {
                  const Icon = template.icon;
                  return (
                    <motion.div
                      key={template.type}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
                      onClick={() => handleCreateCampaign(template.type)}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <h3 className="font-medium">{template.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{template.description}</p>
                    </motion.div>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setShowCreateModal(false)}>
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

export default EmailMarketing;
