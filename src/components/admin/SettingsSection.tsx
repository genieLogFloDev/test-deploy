import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { Globe, Bell, Shield, Palette, Save, Check, RefreshCw } from 'lucide-react';
import adminApi from '@/services/adminApi';
import PhoneInput from '@/components/PhoneInput';

interface SystemSettings {
  siteName: string;
  siteEmail: string;
  phone: string;
  address: string;
  emailNotifications: boolean;
  bookingAlerts: boolean;
  marketingEmails: boolean;
  autoConfirmBookings: boolean;
}

export default function SettingsSection() {
  const [saved, setSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState<SystemSettings>({
    siteName: 'Madagascar Travel Agency',
    siteEmail: 'contact@madagascartravel.mg',
    phone: '+261 20 22 123 45',
    address: 'Antananarivo, Madagascar',
    emailNotifications: true,
    bookingAlerts: true,
    marketingEmails: false,
    autoConfirmBookings: false,
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const response = await adminApi.getSettings();
      const settingsData = response.data.reduce((acc, setting) => {
        acc[setting.key_name] = setting.value;
        return acc;
      }, {});
      
      setSettings({
        siteName: settingsData.site_name || 'Madagascar Travel Agency',
        siteEmail: settingsData.contact_email || 'contact@madagascartravel.mg',
        phone: settingsData.contact_phone || '+261 20 22 123 45',
        address: settingsData.company_address || 'Antananarivo, Madagascar',
        emailNotifications: settingsData.email_notifications === 'true',
        bookingAlerts: settingsData.booking_alerts === 'true',
        marketingEmails: settingsData.marketing_emails === 'true',
        autoConfirmBookings: settingsData.booking_confirmation_required === 'true',
      });
    } catch (error) {
      console.error('Error fetching settings:', error);
      // Fallback vers valeurs par défaut
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const settingsToUpdate = {
        'site_name': settings.siteName,
        'contact_email': settings.siteEmail,
        'contact_phone': settings.phone,
        'company_address': settings.address,
        'email_notifications': settings.emailNotifications.toString(),
        'booking_alerts': settings.bookingAlerts.toString(),
        'marketing_emails': settings.marketingEmails.toString(),
        'booking_confirmation_required': settings.autoConfirmBookings.toString(),
      };

      await adminApi.updateSettings(settingsToUpdate);
      
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-serif font-semibold text-forest italic">Paramètres</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={fetchSettings} className="flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
          <Button onClick={handleSave} disabled={isLoading} className="bg-forest hover:bg-forest-mid text-cream flex items-center gap-2">
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved ? 'Enregistré' : isLoading ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </div>
      </div>

      {/* General */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card className="bg-white border-border">
          <CardHeader>
            <CardTitle className="text-forest font-serif italic text-lg flex items-center gap-2">
              <Globe className="w-5 h-5 text-forest/50" /> Informations Générales
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <Label className="text-forest font-mono text-xs uppercase tracking-wider">Nom du site</Label>
                <Input value={settings.siteName} onChange={e => setSettings({ ...settings, siteName: e.target.value })} className="mt-1.5 bg-white border-border" />
              </div>
              <div>
                <Label className="text-forest font-mono text-xs uppercase tracking-wider">Email de contact</Label>
                <Input value={settings.siteEmail} onChange={e => setSettings({ ...settings, siteEmail: e.target.value })} className="mt-1.5 bg-white border-border" />
              </div>
              <div>
                <Label className="text-forest font-mono text-xs uppercase tracking-wider">Téléphone</Label>
                <PhoneInput
                  value={settings.phone}
                  onChange={(value) => setSettings({ ...settings, phone: value })}
                  placeholder="Numéro de téléphone"
                />
              </div>
              <div>
                <Label className="text-forest font-mono text-xs uppercase tracking-wider">Adresse</Label>
                <Input value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} className="mt-1.5 bg-white border-border" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
        <Card className="bg-white border-border">
          <CardHeader>
            <CardTitle className="text-forest font-serif italic text-lg flex items-center gap-2">
              <Bell className="w-5 h-5 text-forest/50" /> Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              { key: 'emailNotifications' as const, label: 'Notifications par email', desc: 'Recevoir des emails pour les événements importants' },
              { key: 'bookingAlerts' as const, label: 'Alertes de réservation', desc: 'Notification instantanée pour chaque nouvelle réservation' },
              { key: 'marketingEmails' as const, label: 'Emails marketing', desc: 'Recevoir des conseils et mises à jour produit' },
            ].map(({ key, label, desc }) => (
              <div key={key}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground text-sm">{label}</p>
                    <p className="text-xs text-gray">{desc}</p>
                  </div>
                  <Switch checked={settings[key]} onCheckedChange={v => setSettings({ ...settings, [key]: v })} />
                </div>
                <Separator className="mt-4" />
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Booking Settings */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
        <Card className="bg-white border-border">
          <CardHeader>
            <CardTitle className="text-forest font-serif italic text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-forest/50" /> Réservations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground text-sm">Confirmation automatique</p>
                <p className="text-xs text-gray">Confirmer automatiquement les nouvelles réservations</p>
              </div>
              <Switch checked={settings.autoConfirmBookings} onCheckedChange={v => setSettings({ ...settings, autoConfirmBookings: v })} />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Save */}
      <Button onClick={handleSave} className="bg-forest hover:bg-forest-mid text-cream font-medium px-8">
        {saved ? <><Check className="w-4 h-4 mr-2" /> Sauvegardé</> : <><Save className="w-4 h-4 mr-2" /> Enregistrer les modifications</>}
      </Button>
      <p className="text-gray text-xs font-mono">Mode démo — Les modifications ne sont pas persistées</p>
    </div>
  );
}
