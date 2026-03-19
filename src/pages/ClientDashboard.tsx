import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import MyBookings from '@/components/client/MyBookings';
import BookCircuit from '@/components/client/BookCircuit';

export default function ClientDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          window.location.href = '/';
          return;
        }
        setUser(user);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">My Dashboard</h1>
          <p className="text-slate-400">Manage your bookings and reservations</p>
        </div>

        <Tabs defaultValue="bookings" className="mt-8">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="bookings" className="text-slate-200">My Bookings</TabsTrigger>
            <TabsTrigger value="new-booking" className="text-slate-200">Book Circuit</TabsTrigger>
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
