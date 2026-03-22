import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Settings, Database, Globe, Shield, Bell, Mail,
  Smartphone, CreditCard, Users, FileText, Save,
  RefreshCw, TestTube, AlertCircle, CheckCircle,
  Upload, Download, Trash2, Edit, Plus, Lock,
  Key, Palette, Monitor, Wifi, Cloud
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SystemSettings {
  general: {
    siteName: string;
    siteUrl: string;
    adminEmail: string;
    timezone: string;
    language: string;
  };
  database: {
    host: string;
    port: number;
    database: string;
    status: 'connected' | 'disconnected' | 'error';
  };
  security: {
    sessionTimeout: number;
    passwordMinLength: number;
    twoFactorAuth: boolean;
    sslEnabled: boolean;
  };
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
    adminAlerts: boolean;
  };
  payment: {
    stripeEnabled: boolean;
    paypalEnabled: boolean;
    bankTransferEnabled: boolean;
    currency: string;
  };
  backup: {
    autoBackup: boolean;
    backupFrequency: string;
    lastBackup: string;
    backupSize: string;
  };
}

const SystemSettings = () => {
  const [settings, setSettings] = useState<SystemSettings>({
    general: {
      siteName: 'Madagascar Travel Agency',
      siteUrl: 'https://madagascar-travel.com',
      adminEmail: 'admin@madagascar-travel.com',
      timezone: 'Indian/Antananarivo',
      language: 'fr'
    },
    database: {
      host: 'localhost',
      port: 3306,
      database: 'madagascar_travel',
      status: 'connected'
    },
    security: {
      sessionTimeout: 30,
      passwordMinLength: 8,
      twoFactorAuth: false,
      sslEnabled: true
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      adminAlerts: true
    },
    payment: {
      stripeEnabled: true,
      paypalEnabled: true,
      bankTransferEnabled: true,
      currency: 'EUR'
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'daily',
      lastBackup: '2024-03-20 02:00',
      backupSize: '124.5 MB'
    }
  });

  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const tabs = [
    { id: 'general', label: 'Général', icon: Globe },
    { id: 'database', label: 'Base de données', icon: Database },
    { id: 'security', label: 'Sécurité', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'payment', label: 'Paiements', icon: CreditCard },
    { id: 'backup', label: 'Sauvegardes', icon: Cloud }
  ];

  const handleSave = async () => {
    setSaveStatus('saving');
    // Simuler API call
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1500);
  };

  const handleTestConnection = async (type: string) => {
    setIsLoading(true);
    // Simuler test de connexion
    setTimeout(() => {
      setIsLoading(false);
      alert(`Connexion ${type} réussie !`);
    }, 2000);
  };

  const handleBackup = async () => {
    setIsLoading(true);
    // Simuler backup
    setTimeout(() => {
      setIsLoading(false);
      alert('Sauvegarde créée avec succès !');
      setSettings(prev => ({
        ...prev,
        backup: {
          ...prev.backup,
          lastBackup: new Date().toLocaleString('fr-FR'),
          backupSize: '128.3 MB'
        }
      }));
    }, 3000);
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom du site
          </label>
          <Input
            value={settings.general.siteName}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, siteName: e.target.value }
            }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            URL du site
          </label>
          <Input
            value={settings.general.siteUrl}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, siteUrl: e.target.value }
            }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email admin
          </label>
          <Input
            type="email"
            value={settings.general.adminEmail}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, adminEmail: e.target.value }
            }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Fuseau horaire
          </label>
          <select
            value={settings.general.timezone}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, timezone: e.target.value }
            }))}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="Indian/Antananarivo">Indian/Antananarivo</option>
            <option value="Europe/Paris">Europe/Paris</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderDatabaseSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Hôte
          </label>
          <Input
            value={settings.database.host}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              database: { ...prev.database, host: e.target.value }
            }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Port
          </label>
          <Input
            type="number"
            value={settings.database.port}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              database: { ...prev.database, port: parseInt(e.target.value) }
            }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Base de données
          </label>
          <Input
            value={settings.database.database}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              database: { ...prev.database, database: e.target.value }
            }))}
          />
        </div>
      </div>
      <div className="flex items-center justify-between p-4 border rounded-lg">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${
            settings.database.status === 'connected' ? 'bg-green-500' :
            settings.database.status === 'error' ? 'bg-red-500' : 'bg-yellow-500'
          }`} />
          <span className="font-medium">
            {settings.database.status === 'connected' ? 'Connecté' :
             settings.database.status === 'error' ? 'Erreur' : 'Hors ligne'}
          </span>
        </div>
        <Button 
          variant="outline" 
          onClick={() => handleTestConnection('base de données')}
          disabled={isLoading}
        >
          {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <TestTube className="w-4 h-4" />}
          Tester la connexion
        </Button>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Timeout de session (minutes)
          </label>
          <Input
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
            }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Longueur min. mot de passe
          </label>
          <Input
            type="number"
            value={settings.security.passwordMinLength}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, passwordMinLength: parseInt(e.target.value) }
            }))}
          />
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="font-medium">Authentification à deux facteurs</div>
            <div className="text-sm text-gray-500">Renforce la sécurité des comptes</div>
          </div>
          <button
            onClick={() => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, twoFactorAuth: !prev.security.twoFactorAuth }
            }))}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.security.twoFactorAuth ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
              settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="font-medium">SSL/TLS activé</div>
            <div className="text-sm text-gray-500">Chiffrement des communications</div>
          </div>
          <button
            onClick={() => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, sslEnabled: !prev.security.sslEnabled }
            }))}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.security.sslEnabled ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
              settings.security.sslEnabled ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-4">
      {[
        { key: 'emailNotifications', label: 'Notifications email', icon: Mail },
        { key: 'smsNotifications', label: 'Notifications SMS', icon: Smartphone },
        { key: 'pushNotifications', label: 'Notifications push', icon: Bell },
        { key: 'adminAlerts', label: 'Alertes admin', icon: AlertCircle }
      ].map(({ key, label, icon: Icon }) => (
        <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
          <div className="flex items-center gap-3">
            <Icon className="w-5 h-5 text-gray-600" />
            <div>
              <div className="font-medium">{label}</div>
              <div className="text-sm text-gray-500">
                {key === 'emailNotifications' && 'Recevoir des notifications par email'}
                {key === 'smsNotifications' && 'Recevoir des alertes par SMS'}
                {key === 'pushNotifications' && 'Notifications navigateur'}
                {key === 'adminAlerts' && 'Alertes importantes pour les admins'}
              </div>
            </div>
          </div>
          <button
            onClick={() => setSettings(prev => ({
              ...prev,
              notifications: { ...prev.notifications, [key]: !prev.notifications[key as keyof typeof prev.notifications] }
            }))}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.notifications[key as keyof typeof settings.notifications] ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
              settings.notifications[key as keyof typeof settings.notifications] ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
      ))}
    </div>
  );

  const renderPaymentSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Devise par défaut
          </label>
          <select
            value={settings.payment.currency}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              payment: { ...prev.payment, currency: e.target.value }
            }))}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="EUR">EUR - Euro</option>
            <option value="USD">USD - Dollar américain</option>
            <option value="MGA">MGA - Ariary malgache</option>
          </select>
        </div>
      </div>
      <div className="space-y-4">
        {[
          { key: 'stripeEnabled', label: 'Stripe', description: 'Paiements par carte bancaire' },
          { key: 'paypalEnabled', label: 'PayPal', description: 'Paiements PayPal' },
          { key: 'bankTransferEnabled', label: 'Virement bancaire', description: 'Paiements par virement' }
        ].map(({ key, label, description }) => (
          <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <div className="font-medium">{label}</div>
              <div className="text-sm text-gray-500">{description}</div>
            </div>
            <button
              onClick={() => setSettings(prev => ({
                ...prev,
                payment: { ...prev.payment, [key]: !prev.payment[key as keyof typeof prev.payment] }
              }))}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.payment[key as keyof typeof settings.payment] ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                settings.payment[key as keyof typeof settings.payment] ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBackupSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Fréquence de sauvegarde
          </label>
          <select
            value={settings.backup.backupFrequency}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              backup: { ...prev.backup, backupFrequency: e.target.value }
            }))}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="daily">Quotidienne</option>
            <option value="weekly">Hebdomadaire</option>
            <option value="monthly">Mensuelle</option>
          </select>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="font-medium">Sauvegarde automatique</div>
            <div className="text-sm text-gray-500">Sauvegardes programmées automatiquement</div>
          </div>
          <button
            onClick={() => setSettings(prev => ({
              ...prev,
              backup: { ...prev.backup, autoBackup: !prev.backup.autoBackup }
            }))}
            className={`w-12 h-6 rounded-full transition-colors ${
              settings.backup.autoBackup ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
              settings.backup.autoBackup ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <div className="font-medium">Dernière sauvegarde</div>
            <div className="text-sm text-gray-500">Taille: {settings.backup.backupSize}</div>
            <div className="text-sm text-gray-500">{settings.backup.lastBackup}</div>
          </div>
          <Button 
            onClick={handleBackup}
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Sauvegarder maintenant
          </Button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralSettings();
      case 'database': return renderDatabaseSettings();
      case 'security': return renderSecuritySettings();
      case 'notifications': return renderNotificationSettings();
      case 'payment': return renderPaymentSettings();
      case 'backup': return renderBackupSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Paramètres Système</h2>
          <p className="text-gray-600">Configurez les paramètres de l'application</p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className="flex items-center gap-2"
          >
            {saveStatus === 'saving' ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : saveStatus === 'saved' ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saveStatus === 'saving' ? 'Enregistrement...' : 
             saveStatus === 'saved' ? 'Enregistré' : 'Enregistrer'}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <Card>
        <CardContent className="p-6">
          {renderContent()}
        </CardContent>
      </Card>

      {/* Status Alert */}
      {saveStatus === 'saved' && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg z-50"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Paramètres enregistrés avec succès
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SystemSettings;
