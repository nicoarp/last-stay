import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, DollarSign, Home, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Last-Stay
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Ofertas de última hora en alojamientos
            </p>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-80">
              Conectamos viajeros con hoteles, hostales y residencias que tienen habitaciones vacías. 
              ¡Encuentra descuentos reales de hasta 70% OFF!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/explore">
                <Button size="lg" variant="secondary">
                  Explorar Ofertas
                </Button>
              </Link>
              <Link href="/provider/login">
                <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Soy Proveedor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            ¿Cómo funciona?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Ofertas limitadas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Las ofertas tienen un tiempo límite. Cuando expiran, desaparecen para siempre.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Descuentos reales</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Ahorra hasta 70% en habitaciones de última hora por cancelaciones o baja ocupación.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Home className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Variedad de opciones</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Desde hoteles boutique hasta hostales económicos. Encuentra el lugar perfecto.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Win-Win</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Los viajeros ahorran dinero y los alojamientos llenan sus habitaciones vacías.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿Tienes un hotel, hostal o residencia?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Únete a Last-Stay y convierte tus habitaciones vacías en ingresos. 
            Es gratis y fácil de usar.
          </p>
          <Link href="/provider/register">
            <Button size="lg">
              Registrar mi negocio
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm">
              © 2025 Last-Stay. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}