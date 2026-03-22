import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Calendar, Search, RefreshCw, Users, Eye } from 'lucide-react';
import adminApi from '@/services/adminApi';

interface Client {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone: string;
  nationality: string;
  loyalty_points: number;
  is_verified: boolean;
  last_login: string;
  created_at: string;
}

const mockClients: Client[] = [
  { id: 1, email: 'jean.dupont@email.com', first_name: 'Jean', last_name: 'Dupont', full_name: 'Jean Dupont', phone: '+261 34 12 345 67', nationality: 'France', loyalty_points: 250, is_verified: true, last_login: '2024-03-20', created_at: '2024-01-15' },
  { id: 2, email: 'marie.martin@email.com', first_name: 'Marie', last_name: 'Martin', full_name: 'Marie Martin', phone: '+33 6 12 34 56 78', nationality: 'France', loyalty_points: 150, is_verified: true, last_login: '2024-03-19', created_at: '2024-02-20' },
  { id: 3, email: 'pierre.bernard@email.com', first_name: 'Pierre', last_name: 'Bernard', full_name: 'Pierre Bernard', phone: '+261 33 98 765 43', nationality: 'Madagascar', loyalty_points: 500, is_verified: true, last_login: '2024-03-18', created_at: '2023-11-05' },
];

export default function ClientsManagement() {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchClients();
  }, [searchTerm]);

  const fetchClients = async () => {
    setIsLoading(true);
    try {
      const response = await adminApi.getClients({ search: searchTerm });
      setClients(response.data.clients);
    } catch (error) {
      console.error('Error fetching clients:', error);
      // Fallback vers données mockées
      setClients(mockClients);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredClients = clients.filter(client =>
    client.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-serif font-semibold text-forest italic">Gestion des Clients</h2>
        <Badge variant="outline" className="bg-forest/5 text-forest border-forest/20 font-mono text-xs">
          {filteredClients.length} clients
        </Badge>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Rechercher un client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" onClick={fetchClients} className="flex items-center gap-2">
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          Actualiser
        </Button>
      </div>

      <div className="grid gap-4">
        {filteredClients.map((client, i) => (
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
                        {client.first_name[0]}{client.last_name[0]}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-forest italic">{client.full_name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray mt-0.5">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {client.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {client.phone}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {client.nationality}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray">
                        <Calendar className="w-3 h-3" />
                        Inscrit le {new Date(client.created_at).toLocaleDateString('fr-FR')}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={client.is_verified ? 'default' : 'secondary'} className="text-xs">
                          {client.is_verified ? 'Vérifié' : 'Non vérifié'}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {client.loyalty_points} pts
                        </Badge>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      Détails
                    </Button>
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
