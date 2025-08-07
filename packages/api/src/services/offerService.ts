import { supabaseAdmin } from '../config/supabase';
import type { 
  Offer, 
  OfferId, 
  ProviderId, 
  CreateOfferInput,
  UpdateOfferInput,
  OfferFilters 
} from '@last-stay/shared';
import { toOfferId } from '@last-stay/shared';

export const createOffer = async (
  providerId: ProviderId,
  input: CreateOfferInput
): Promise<Offer> => {
  // Calculate expiration date
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + input.expirationHours);

  // Validate discount
  if (input.discountedPrice >= input.originalPrice) {
    throw new Error('Discounted price must be less than original price');
  }

  const { data, error } = await supabaseAdmin
    .from('offers')
    .insert({
      provider_id: providerId,
      title: input.title,
      description: input.description,
      original_price: input.originalPrice,
      discounted_price: input.discountedPrice,
      room_type: input.roomType,
      available_rooms: input.availableRooms,
      amenities: input.amenities,
      image_url: input.imageUrl,
      check_in_date: input.checkInDate,
      expires_at: expiresAt.toISOString(),
      status: 'active'
    })
    .select()
    .single();

  if (error || !data) {
    throw new Error('Failed to create offer');
  }

  return {
    id: toOfferId(data.id),
    providerId: providerId,
    title: data.title,
    description: data.description,
    originalPrice: data.original_price,
    discountedPrice: data.discounted_price,
    discountPercentage: data.discount_percentage,
    roomType: data.room_type,
    availableRooms: data.available_rooms,
    amenities: data.amenities,
    imageUrl: data.image_url,
    checkInDate: new Date(data.check_in_date),
    expiresAt: new Date(data.expires_at),
    status: data.status,
    createdAt: new Date(data.created_at),
    updatedAt: new Date(data.updated_at)
  };
};

export const updateOffer = async (
  offerId: OfferId,
  providerId: ProviderId,
  input: UpdateOfferInput
): Promise<Offer> => {
  const { data, error } = await supabaseAdmin
    .from('offers')
    .update({
      ...input,
      updated_at: new Date().toISOString()
    })
    .eq('id', offerId)
    .eq('provider_id', providerId)
    .select()
    .single();

  if (error || !data) {
    throw new Error('Failed to update offer');
  }

  return {
    id: toOfferId(data.id),
    providerId: providerId,
    title: data.title,
    description: data.description,
    originalPrice: data.original_price,
    discountedPrice: data.discounted_price,
    discountPercentage: data.discount_percentage,
    roomType: data.room_type,
    availableRooms: data.available_rooms,
    amenities: data.amenities,
    imageUrl: data.image_url,
    checkInDate: new Date(data.check_in_date),
    expiresAt: new Date(data.expires_at),
    status: data.status,
    createdAt: new Date(data.created_at),
    updatedAt: new Date(data.updated_at)
  };
};

export const getProviderOffers = async (
  providerId: ProviderId,
  includeExpired = false
): Promise<Offer[]> => {
  let query = supabaseAdmin
    .from('offers')
    .select('*')
    .eq('provider_id', providerId)
    .order('created_at', { ascending: false });

  if (!includeExpired) {
    query = query.in('status', ['active', 'sold_out']);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error('Failed to fetch offers');
  }

  return (data || []).map(offer => ({
    id: toOfferId(offer.id),
    providerId: providerId,
    title: offer.title,
    description: offer.description,
    originalPrice: offer.original_price,
    discountedPrice: offer.discounted_price,
    discountPercentage: offer.discount_percentage,
    roomType: offer.room_type,
    availableRooms: offer.available_rooms,
    amenities: offer.amenities,
    imageUrl: offer.image_url,
    checkInDate: new Date(offer.check_in_date),
    expiresAt: new Date(offer.expires_at),
    status: offer.status,
    createdAt: new Date(offer.created_at),
    updatedAt: new Date(offer.updated_at)
  }));
};

export const getActiveOffers = async (filters: OfferFilters): Promise<Offer[]> => {
  let query = supabaseAdmin
    .from('offers')
    .select('*, providers!inner(city, country)')
    .eq('status', 'active')
    .gt('expires_at', new Date().toISOString())
    .order('created_at', { ascending: false });

  // Apply filters
  if (filters.city) {
    query = query.ilike('providers.city', `%${filters.city}%`);
  }

  if (filters.checkInDate) {
    query = query.eq('check_in_date', filters.checkInDate);
  }

  if (filters.maxPrice) {
    query = query.lte('discounted_price', filters.maxPrice);
  }

  if (filters.amenities && filters.amenities.length > 0) {
    query = query.contains('amenities', filters.amenities);
  }

  // Pagination
  const limit = filters.limit || 20;
  const offset = filters.offset || 0;
  query = query.range(offset, offset + limit - 1);

  const { data, error } = await query;

  if (error) {
    throw new Error('Failed to fetch active offers');
  }

  return (data || []).map(offer => ({
    id: toOfferId(offer.id),
    providerId: toProviderId(offer.provider_id),
    title: offer.title,
    description: offer.description,
    originalPrice: offer.original_price,
    discountedPrice: offer.discounted_price,
    discountPercentage: offer.discount_percentage,
    roomType: offer.room_type,
    availableRooms: offer.available_rooms,
    amenities: offer.amenities,
    imageUrl: offer.image_url,
    checkInDate: new Date(offer.check_in_date),
    expiresAt: new Date(offer.expires_at),
    status: offer.status,
    createdAt: new Date(offer.created_at),
    updatedAt: new Date(offer.updated_at)
  }));
};

export const updateExpiredOffers = async (): Promise<number> => {
  const { data, error } = await supabaseAdmin
    .from('offers')
    .update({ 
      status: 'expired',
      updated_at: new Date().toISOString()
    })
    .eq('status', 'active')
    .lt('expires_at', new Date().toISOString())
    .select();

  if (error) {
    throw new Error('Failed to update expired offers');
  }

  return data?.length || 0;
};