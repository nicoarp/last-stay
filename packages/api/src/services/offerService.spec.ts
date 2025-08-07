import { describe, expect, test, vi } from 'vitest';
import { createOffer } from './offerService';
import { toProviderId } from '@last-stay/shared';
import type { CreateOfferInput } from '@last-stay/shared';

// Mock Supabase
vi.mock('../config/supabase', () => ({
  supabaseAdmin: {
    from: vi.fn(() => ({
      insert: vi.fn(() => ({
        select: vi.fn(() => ({
          single: vi.fn(() => Promise.resolve({
            data: {
              id: 'test-offer-id',
              provider_id: 'test-provider-id',
              title: 'Test Offer',
              description: 'Test description',
              original_price: 100,
              discounted_price: 80,
              discount_percentage: 20,
              room_type: 'Single',
              available_rooms: 2,
              amenities: ['wifi'],
              image_url: null,
              check_in_date: '2025-08-10',
              expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
              status: 'active',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            }
          }))
        }))
      }))
    }))
  }
}));

describe('createOffer', () => {
  test('creates offer with valid input', async () => {
    const providerId = toProviderId('test-provider-id');
    const input: CreateOfferInput = {
      title: 'Test Offer',
      description: 'Test description',
      originalPrice: 100,
      discountedPrice: 80,
      roomType: 'Single',
      availableRooms: 2,
      amenities: ['wifi'],
      checkInDate: '2025-08-10',
      expirationHours: 24
    };

    const offer = await createOffer(providerId, input);

    expect(offer).toMatchObject({
      title: 'Test Offer',
      originalPrice: 100,
      discountedPrice: 80,
      discountPercentage: 20,
      roomType: 'Single',
      availableRooms: 2,
      amenities: ['wifi']
    });
  });

  test('throws error when discounted price >= original price', async () => {
    const providerId = toProviderId('test-provider-id');
    const input: CreateOfferInput = {
      title: 'Invalid Offer',
      originalPrice: 100,
      discountedPrice: 100, // Same as original
      roomType: 'Single',
      availableRooms: 1,
      amenities: [],
      checkInDate: '2025-08-10',
      expirationHours: 24
    };

    await expect(createOffer(providerId, input)).rejects.toThrow(
      'Discounted price must be less than original price'
    );
  });
});