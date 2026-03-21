import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, MapPin, Calendar, Shield, CheckCircle, Camera } from 'lucide-react';
import PhoneInput from '@/components/PhoneInput';

interface ClientProfileProps {
  user: any;
}

export default function ClientProfile({ user }: ClientProfileProps) {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: user?.email || 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    address: 'Paris, France',
    birthDate: '1990-05-15',
  });

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="bg-card border-border overflow-hidden">
          <div className="h-28 bg-gradient-to-r from-primary via-forest-mid to-jungle relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
          </div>
          <CardContent className="px-6 pb-6 -mt-12 relative">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-5">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center border-4 border-card shadow-lg">
                  <span className="text-primary-foreground font-serif text-3xl font-bold italic">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </span>
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                  <Camera className="w-3 h-3 text-muted-foreground" />
                </button>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h2 className="font-serif text-2xl font-bold text-primary italic">{profile.firstName} {profile.lastName}</h2>
                  <Badge className="bg-jungle/10 text-jungle border-jungle/20 text-[10px] font-mono">
                    <CheckCircle className="w-3 h-3 mr-1" /> Vérifié
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">Membre depuis Mars 2024 · 3 voyages effectués</p>
              </div>
              <Button
                variant={editing ? 'default' : 'outline'}
                onClick={() => setEditing(!editing)}
                className={editing ? 'bg-primary text-primary-foreground' : 'border-border'}
              >
                {editing ? 'Sauvegarder' : 'Modifier le profil'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Profile Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-card border-border">
            <CardContent className="p-6 space-y-5">
              <h3 className="font-serif text-lg text-primary font-semibold italic">Informations personnelles</h3>
              {[
                { icon: User, label: 'Prénom', field: 'firstName', value: profile.firstName },
                { icon: User, label: 'Nom', field: 'lastName', value: profile.lastName },
                { icon: Mail, label: 'Email', field: 'email', value: profile.email, type: 'email' },
                { icon: Phone, label: 'Téléphone', field: 'phone', value: profile.phone },
                { icon: MapPin, label: 'Adresse', field: 'address', value: profile.address },
                { icon: Calendar, label: 'Date de naissance', field: 'birthDate', value: profile.birthDate, type: 'date' },
              ].map((item) => (
                <div key={item.field}>
                  <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1 mb-1.5">
                    <item.icon className="w-3 h-3" /> {item.label}
                  </Label>
                  {editing ? (
                    item.field === 'phone' ? (
                      <PhoneInput
                        value={item.value}
                        onChange={(value) => setProfile({ ...profile, [item.field]: value })}
                        placeholder="Numéro de téléphone"
                      />
                    ) : (
                      <Input
                        type={item.type || 'text'}
                        value={item.value}
                        onChange={(e) => setProfile({ ...profile, [item.field]: e.target.value })}
                        className="bg-background border-border h-10 rounded-lg"
                      />
                    )
                  ) : (
                    <p className="text-sm font-medium text-foreground py-2">{item.value}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-6">
          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-serif text-lg text-primary font-semibold italic mb-4">Mes statistiques</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Voyages', value: '3', sub: 'effectués' },
                    { label: 'Pays visité', value: '1', sub: 'Madagascar' },
                    { label: 'Jours voyage', value: '15', sub: 'au total' },
                    { label: 'Points fidélité', value: '1 250', sub: 'cumulés' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-secondary/30 rounded-xl p-3 text-center">
                      <p className="font-serif text-2xl font-bold text-primary">{stat.value}</p>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg text-primary font-semibold italic flex items-center gap-2">
                  <Shield className="w-5 h-5" /> Sécurité
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-foreground">Mot de passe</p>
                      <p className="text-xs text-muted-foreground">Dernière modification il y a 3 mois</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-border text-xs">Modifier</Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-foreground">Email vérifié</p>
                      <p className="text-xs text-jungle flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Confirmé</p>
                    </div>
                    <Badge className="bg-jungle/10 text-jungle border-jungle/20 text-[10px]">Actif</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
