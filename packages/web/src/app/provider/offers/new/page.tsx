'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api/client';
import type { Amenity } from '@last-stay/shared';
import { ArrowLeft } from 'lucide-react';

const amenityOptions: { value: Amenity; label: string }[] = [
  { value: 'wifi', label: 'WiFi' },
  { value: 'breakfast', label: 'Desayuno incluido' },
  { value: 'parking', label: 'Estacionamiento' },
  { value: 'pool', label: 'Piscina' },
  { value: 'gym', label: 'Gimnasio' },
  { value: 'pet_friendly', label: 'Acepta mascotas' },
  { value: 'air_conditioning', label: 'Aire acondicionado' },
];

export default function CreateOfferPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string || undefined,
      originalPrice: parseFloat(formData.get('originalPrice') as string),
      discountedPrice: parseFloat(formData.get('discountedPrice') as string),
      roomType: formData.get('roomType') as string,
      availableRooms: parseInt(formData.get('availableRooms') as string),
      amenities: selectedAmenities,
      imageUrl: formData.get('imageUrl') as string || undefined,
      checkInDate: formData.get('checkInDate') as string,
      expirationHours: parseInt(formData.get('expirationHours') as string),
    };

    try {
      const response = await apiClient.createOffer(data);
      
      if (response.success) {
        router.push('/provider/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear la oferta');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAmenity = (amenity: Amenity) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Link href="/provider/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Crear Nueva Oferta</CardTitle>
            <CardDescription>
              Publica una oferta de última hora para llenar tus habitaciones vacías
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                  Título de la oferta *
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  minLength={5}
                  maxLength={100}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Ej: Habitación doble con vista al mar - 50% OFF"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                  Descripción
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  maxLength={500}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Describe tu oferta..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="originalPrice" className="text-sm font-medium">
                    Precio original (CLP) *
                  </label>
                  <input
                    id="originalPrice"
                    name="originalPrice"
                    type="number"
                    required
                    min="0"
                    step="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="50000"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="discountedPrice" className="text-sm font-medium">
                    Precio con descuento (CLP) *
                  </label>
                  <input
                    id="discountedPrice"
                    name="discountedPrice"
                    type="number"
                    required
                    min="0"
                    step="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="25000"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="roomType" className="text-sm font-medium">
                    Tipo de habitación *
                  </label>
                  <input
                    id="roomType"
                    name="roomType"
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Ej: Doble, Suite, Individual"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="availableRooms" className="text-sm font-medium">
                    Habitaciones disponibles *
                  </label>
                  <input
                    id="availableRooms"
                    name="availableRooms"
                    type="number"
                    required
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="1"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="checkInDate" className="text-sm font-medium">
                    Fecha de check-in *
                  </label>
                  <input
                    id="checkInDate"
                    name="checkInDate"
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="expirationHours" className="text-sm font-medium">
                    Duración de la oferta *
                  </label>
                  <select
                    id="expirationHours"
                    name="expirationHours"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="6">6 horas</option>
                    <option value="12">12 horas</option>
                    <option value="24" selected>24 horas</option>
                    <option value="48">48 horas</option>
                    <option value="72">72 horas</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Amenidades
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {amenityOptions.map(({ value, label }) => (
                    <label
                      key={value}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(value)}
                        onChange={() => toggleAmenity(value)}
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="imageUrl" className="text-sm font-medium">
                  URL de imagen
                </label>
                <input
                  id="imageUrl"
                  name="imageUrl"
                  type="url"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
                <p className="text-xs text-gray-500">
                  Opcional: Agrega una imagen atractiva de tu habitación
                </p>
              </div>
            </CardContent>
            <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
              <Link href="/provider/dashboard">
                <Button variant="outline" type="button">
                  Cancelar
                </Button>
              </Link>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Creando...' : 'Crear Oferta'}
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}