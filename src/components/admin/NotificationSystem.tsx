import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Bell, Mail, Smartphone, MessageSquare, AlertCircle,
  CheckCircle, Info, Settings, Send, Users, Calendar,
  DollarSign, Package, Trash2, Edit, Plus, Filter,
  Search, RefreshCw, Clock, Globe, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  channel: 'email' | 'sms' | 'push' | 'inapp';
  target: 'all' | 'clients' | 'admins' | 'guides' | 'drivers';
  status: 'draft' | 'scheduled' | 'sent' | 'failed';
  createdAt: string;
  scheduledFor?: string;
  readBy?: number;
  deliveredCount?: number;
}

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setIsLoading(true);
    // Simuler API call
    setTimeout(() => {
      setNotifications([
        {
          id: 1,
          title: 'Nouveau circuit disponible',
          message: 'Découvrez notre nouveau circuit "Aventure Tsingy"',
          type: 'info',
          channel: 'email',
          target: 'all',
          status: 'sent',
          createdAt: '2024-03-20',
          readBy: 145,
          deliveredCount: 180
        },
        {
          id: 2,
          title: 'Promotion spéciale',
          message: '-20% sur tous les circuits ce mois-ci',
          type: 'success',
          channel: 'push',
          target: 'clients',
          status: 'sent',
          createdAt: '2024-03-19',
          readBy: 89,
          deliveredCount: 120
        },
        {
          id: 3,
          title: 'Maintenance système',
          message: 'Le système sera en maintenance demain',
          type: 'warning',
          channel: 'email',
          target: 'all',
          status: 'scheduled',
          createdAt: '2024-03-20',
          scheduledFor: '2024-03-21 02:00'
        }
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || notification.type === selectedType;
    const matchesChannel = selectedChannel === 'all' || notification.channel === selectedChannel;
    return matchesSearch && matchesType && matchesChannel;
  });

  const getTypeBadge = (type: string) => {
    const colors = {
      info: 'bg-blue-100 text-blue-800',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      error: 'bg-red-100 text-red-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      draft: 'bg-gray-100 text-gray-800',
      scheduled: 'bg-blue-100 text-blue-800',
      sent: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getChannelIcon = (channel: string) => {
    const icons = {
      email: Mail,
      sms: Smartphone,
      push: Bell,
      inapp: MessageSquare
    };
    return icons[channel] || Bell;
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      info: Info,
      success: CheckCircle,
      warning: AlertCircle,
      error: AlertCircle
    };
    return icons[type] || Info;
  };

  const getTargetLabel = (target: string) => {
    const labels = {
      all: 'Tous les utilisateurs',
      clients: 'Clients uniquement',
      admins: 'Administrateurs',
      guides: 'Guides',
      drivers: 'Chauffeurs'
    };
    return labels[target] || target;
  };

  const handleSendNotification = (notificationData: Partial<Notification>) => {
    const newNotification: Notification = {
      id: notifications.length + 1,
      title: notificationData.title || '',
      message: notificationData.message || '',
      type: notificationData.type || 'info',
      channel: notificationData.channel || 'email',
      target: notificationData.target || 'all',
      status: 'draft',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setNotifications([newNotification, ...notifications]);
    setShowComposeModal(false);
  };

  const handleDeleteNotification = (notificationId: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette notification ?')) {
      setNotifications(notifications.filter(n => n.id !== notificationId));
    }
  };

  const notificationTemplates = [
    {
      type: 'info',
      title: 'Nouveau circuit',
      message: 'Un nouveau circuit est maintenant disponible',
      icon: Package
    },
    {
      type: 'success',
      title: 'Réservation confirmée',
      message: 'Votre réservation a été confirmée avec succès',
      icon: CheckCircle
    },
    {
      type: 'warning',
      title: 'Rappel de paiement',
      message: 'N\'oubliez pas de finaliser votre paiement',
      icon: AlertCircle
    },
    {
      type: 'error',
      title: 'Problème de réservation',
      message: 'Un problème est survenu avec votre réservation',
      icon: AlertCircle
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Système de Notifications</h2>
          <p className="text-gray-600">Gérez toutes les notifications de la plateforme</p>
        </div>
        <Button onClick={() => setShowComposeModal(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nouvelle notification
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total envoyées</p>
                <p className="text-2xl font-bold">{notifications.filter(n => n.status === 'sent').length}</p>
              </div>
              <Send className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Programmées</p>
                <p className="text-2xl font-bold">{notifications.filter(n => n.status === 'scheduled').length}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Taux de lecture</p>
                <p className="text-2xl font-bold">78%</p>
              </div>
              <Users className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Échecs</p>
                <p className="text-2xl font-bold">{notifications.filter(n => n.status === 'failed').length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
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
                  placeholder="Rechercher une notification..."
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
              <option value="info">Information</option>
              <option value="success">Succès</option>
              <option value="warning">Avertissement</option>
              <option value="error">Erreur</option>
            </select>
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Tous les canaux</option>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
              <option value="push">Push</option>
              <option value="inapp">In-app</option>
            </select>
            <Button variant="outline" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Actualiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {filteredNotifications.map((notification, index) => {
                  const ChannelIcon = getChannelIcon(notification.channel);
                  const TypeIcon = getTypeIcon(notification.type);
                  
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            notification.type === 'info' ? 'bg-blue-100' :
                            notification.type === 'success' ? 'bg-green-100' :
                            notification.type === 'warning' ? 'bg-yellow-100' : 'bg-red-100'
                          }`}>
                            <TypeIcon className={`w-5 h-5 ${
                              notification.type === 'info' ? 'text-blue-600' :
                              notification.type === 'success' ? 'text-green-600' :
                              notification.type === 'warning' ? 'text-yellow-600' : 'text-red-600'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium">{notification.title}</h3>
                              <Badge className={getTypeBadge(notification.type)}>
                                {notification.type === 'info' ? 'Info' :
                                 notification.type === 'success' ? 'Succès' :
                                 notification.type === 'warning' ? 'Avertissement' : 'Erreur'}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-2">{notification.message}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <ChannelIcon className="w-3 h-3" />
                                {notification.channel === 'email' ? 'Email' :
                                 notification.channel === 'sms' ? 'SMS' :
                                 notification.channel === 'push' ? 'Push' : 'In-app'}
                              </div>
                              <div className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {getTargetLabel(notification.target)}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {notification.createdAt}
                              </div>
                              {notification.scheduledFor && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  Programmé pour {notification.scheduledFor}
                                </div>
                              )}
                            </div>
                            {notification.status === 'sent' && (
                              <div className="flex items-center gap-4 mt-2 text-sm">
                                <span className="text-green-600">
                                  ✓ {notification.deliveredCount} envoyés
                                </span>
                                <span className="text-blue-600">
                                  {notification.readBy} lus
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusBadge(notification.status)}>
                            {notification.status === 'draft' ? 'Brouillon' :
                             notification.status === 'scheduled' ? 'Programmé' :
                             notification.status === 'sent' ? 'Envoyé' : 'Échoué'}
                          </Badge>
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteNotification(notification.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Compose Modal */}
      {showComposeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Composer une Notification</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de notification
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {notificationTemplates.map((template, index) => {
                      const Icon = template.icon;
                      return (
                        <button
                          key={template.type}
                          className="p-3 border rounded-lg hover:bg-gray-50 text-center"
                          onClick={() => handleSendNotification({
                            type: template.type as any,
                            title: template.title,
                            message: template.message
                          })}
                        >
                          <Icon className="w-5 h-5 mx-auto mb-1" />
                          <div className="text-xs">{template.title}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setShowComposeModal(false)}>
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

export default NotificationSystem;
