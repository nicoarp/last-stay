'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api/client';
import type { ProviderStats, Offer } from '@last-stay/shared';
import { 
  TrendingUp, 
  Package, 
  DollarSign, 
  BarChart,
  Plus,
  Clock,
  Home
} from 'lucide-react';

export default function ProviderDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<ProviderStats | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        // Check if user is authenticated
        const user = localStorage.getItem('user');
        if (!user) {
          router.push('/provider/login');
          return;
        }

        // Load dashboard data
        const [statsResponse, offersResponse] = await Promise.all([
          apiClient.getProviderDashboard(),
          apiClient.getProviderOffers()
        ]);

        if (statsResponse.success && statsResponse.data) {
          setStats(statsResponse.data as ProviderStats);
        }

        if (offersResponse.success && offersResponse.data) {
          setOffers(offersResponse.data as Offer[]);
        }
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, [router]);

  const handleLogout = () => {
    apiClient.clearToken();
    localStorage.removeItem('user');
    localStorage.removeItem('provider');
    router.push('/provider/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard de Proveedor</h1>
            <Button variant="outline" onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Ofertas Totales
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalOffers || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Ofertas Activas
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.activeOffers || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Reservas Totales
              </CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalBookings || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Ingresos
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${stats?.revenue.toLocaleString('es-CL') || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Offers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Ofertas Recientes</CardTitle>
              <CardDescription>
                Gestiona tus ofertas activas
              </CardDescription>
            </div>
            <Link href="/provider/offers/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nueva Oferta
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {offers.length === 0 ? (
              <div className="text-center py-8">
                <Home className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-4 text-gray-600">
                  No tienes ofertas aún. ¡Crea tu primera oferta!
                </p>
                <Link href="/provider/offers/new">
                  <Button className="mt-4">
                    <Plus className="mr-2 h-4 w-4" />
                    Crear Oferta
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Título</th>
                      <th className="text-left py-2">Precio</th>
                      <th className="text-left py-2">Habitaciones</th>
                      <th className="text-left py-2">Estado</th>
                      <th className="text-left py-2">Expira</th>
                      <th className="text-left py-2">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offers.slice(0, 5).map((offer) => (
                      <tr key={offer.id} className="border-b">
                        <td className="py-2">{offer.title}</td>
                        <td className="py-2">
                          <span className="line-through text-gray-400">
                            ${offer.originalPrice}
                          </span>{' '}
                          <span className="font-semibold">
                            ${offer.discountedPrice}
                          </span>
                        </td>
                        <td className="py-2">{offer.availableRooms}</td>
                        <td className="py-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            offer.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {offer.status}
                          </span>
                        </td>
                        <td className="py-2 text-sm">
                          {new Date(offer.expiresAt).toLocaleDateString('es-CL')}
                        </td>
                        <td className="py-2">
                          <Link href={`/provider/offers/${offer.id}`}>
                            <Button variant="outline" size="sm">
                              Editar
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {offers.length > 5 && (
                  <div className="mt-4 text-center">
                    <Link href="/provider/offers">
                      <Button variant="outline">
                        Ver todas las ofertas
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}