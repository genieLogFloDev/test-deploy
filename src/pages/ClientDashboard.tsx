import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import MyBookings from '@/components/client/MyBookings';
import BookCircuit from '@/components/client/BookCircuit';
import { Calendar, Plus } from 'lucide-react';

export default function ClientDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      // Allow access without authentication: don't redirect if no user
      setUser(user ?? null);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-forest font-serif text-xl italic">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="bg-gradient-to-br from-forest to-forest-mid py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-cream font-serif text-4xl font-bold italic">Mon Espace</h1>
          <p className="text-cream/60 mt-2">Gérez vos réservations et découvrez de nouveaux circuits</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-6">
        <Tabs defaultValue="bookings">
          <TabsList className="bg-white border border-border p-1 rounded-xl shadow-sm">
            <TabsTrigger value="bookings" className="data-[state=active]:bg-forest data-[state=active]:text-cream text-gray rounded-lg px-5 py-2 text-sm">
              <Calendar className="w-4 h-4 mr-2" /> Mes Réservations
            </TabsTrigger>
            <TabsTrigger value="new-booking" className="data-[state=active]:bg-forest data-[state=active]:text-cream text-gray rounded-lg px-5 py-2 text-sm">
              <Plus className="w-4 h-4 mr-2" /> Réserver
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="mt-6">
            <MyBookings />
          </TabsContent>
          <TabsContent value="new-booking" className="mt-6">
            <BookCircuit />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
