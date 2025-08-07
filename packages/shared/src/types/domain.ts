import type { UserId, ProviderId, OfferId, BookingId } from './branded';

// User types
export type UserRole = 'traveler' | 'provider';

export interface User {
  id: UserId;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// Provider types
export type BusinessType = 'hotel' | 'hostel' | 'residence';

export interface Provider {
  id: ProviderId;
  userId: UserId;
  businessName: string;
  businessType: BusinessType;
  phone?: string;
  address?: string;
  city: string;
  country: string;
  createdAt: Date;
}

// Offer types
export type OfferStatus = 'active' | 'expired' | 'sold_out' | 'cancelled';
export type Amenity = 'wifi' | 'breakfast' | 'parking' | 'pool' | 'gym' | 'pet_friendly' | 'air_conditioning';

export interface Offer {
  id: OfferId;
  providerId: ProviderId;
  title: string;
  description?: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  roomType: string;
  availableRooms: number;
  amenities: Amenity[];
  imageUrl?: string;
  checkInDate: string; // <- string, no Date
  expiresAt: Date;
  status: OfferStatus;
  createdAt: Date;
  updatedAt: Date;
  city: string; // <- faltaba
  price: number; // <- faltaba
}


// Booking types
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Booking {
  id: BookingId;
  offerId: OfferId;
  userId: UserId;
  status: BookingStatus;
  guests: number;
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Provider Dashboard types
export interface ProviderStats {
  totalOffers: number;
  activeOffers: number;
  totalBookings: number;
  occupancyRate: number;
  revenue: number;
}

// ... todo el contenido existente ...

// Asegúrate de que estas líneas estén al final del archivo:
export type {
  UserRole,
  User,
  BusinessType,
  Provider,
  OfferStatus,
  Amenity,
  Offer,
  BookingStatus,
  Booking,
  ApiResponse,
  ProviderStats
};