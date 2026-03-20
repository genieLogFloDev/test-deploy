import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

const mockClients = [
  { id: '1', name: 'Jean Dupont', email: 'jean@email.com', phone: '+261 34 12 345 67', city: 'Antananarivo', bookings: 3, joined: '2024-01-15', status: 'active' },
  { id: '2', name: 'Marie Martin', email: 'marie@email.com', phone: '+33 6 12 34 56 78', city: 'Paris', bookings: 1, joined: '2024-02-20', status: 'active' },
  { id: '3', name: 'Pierre Bernard', email: 'pierre@email.com', phone: '+261 33 98 765 43', city: 'Toamasina', bookings: 5, joined: '2023-11-05', status: 'active' },
  { id: '4', name: 'Sophie Rakoto', email: 'sophie@email.com', phone: '+261 32 11 222 33', city: 'Antsirabe', bookings: 2, joined: '2024-03-01', status: 'inactive' },
  { id: '5', name: 'Luc Rasolofo', email: 'luc@email.com', phone: '+261 34 55 666 77', city: 'Mahajanga', bookings: 4, joined: '2023-09-12', status: 'active' },
];

export default function ClientsManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-serif font-semibold text-forest italic">Gestion des Clients</h2>
        <Badge variant="outline" className="bg-forest/5 text-forest border-forest/20 font-mono text-xs">
          {mockClients.length} clients
        </Badge>
      </div>

      <div className="grid gap-4">
        {mockClients.map((client, i) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="bg-white border-border hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-5">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-forest to-moss flex items-center justify-center flex-shrink-0">
                      <span className="text-cream font-serif font-bold text-sm">
                        {client.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-forest italic">{client.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray mt-0.5">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {client.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {client.phone}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {client.city}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="font-serif text-xl font-bold text-forest">{client.bookings}</p>
                      <p className="text-xs text-gray font-mono uppercase tracking-wider">Réservations</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-foreground flex items-center gap-1"><Calendar className="w-3 h-3 text-gray" /> {new Date(client.joined).toLocaleDateString('fr-FR')}</p>
                      <p className="text-xs text-gray font-mono uppercase tracking-wider">Inscrit</p>
                    </div>
                    <Badge variant="outline" className={client.status === 'active' ? 'bg-jungle/10 text-jungle border-jungle/20' : 'bg-muted text-gray border-border'}>
                      {client.status === 'active' ? 'Actif' : 'Inactif'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
