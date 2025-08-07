// Input types for API operations
export interface RegisterProviderInput {
  email: string;
  password: string;
  businessName: string;
  businessType: 'hotel' | 'hostel' | 'residence';
  city: string;
  country: string;
  phone?: string;
  address?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface CreateOfferInput {
  title: string;
  description?: string;
  originalPrice: number;
  discountedPrice: number;
  roomType: string;
  availableRooms: number;
  amenities: string[];
  imageUrl?: string;
  checkInDate: string;
  expirationHours: number;
}

export interface UpdateOfferInput {
  title?: string;
  description?: string;
  availableRooms?: number;
  status?: 'active' | 'cancelled';
}

export interface OfferFilters {
  city?: string;
  checkInDate?: string;
  maxPrice?: number;
  amenities?: string[];
  limit?: number;
  offset?: number;
}