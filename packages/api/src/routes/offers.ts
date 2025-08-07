import { Router } from 'express';
import { Value } from '@sinclair/typebox/value';
import { OfferFiltersSchema } from '@last-stay/api-schema';
import { getActiveOffers } from '../services/offerService';
import { supabaseAdmin } from '../config/supabase';
import type { OfferFilters } from '@last-stay/shared';

export const offersRouter = Router();

// Get active offers (public endpoint)
offersRouter.get('/', async (req, res) => {
  try {
    // Parse and validate query parameters
    const filters: OfferFilters = {
      city: req.query.city as string,
      checkInDate: req.query.checkInDate as string,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
      amenities: req.query.amenities ? (req.query.amenities as string).split(',') : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
      offset: req.query.offset ? parseInt(req.query.offset as string) : 0
    };

    // Validate filters
    if (!Value.Check(OfferFiltersSchema, filters)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid filters'
      });
    }

    const offers = await getActiveOffers(filters);

    res.json({
      success: true,
      data: {
        offers,
        pagination: {
          limit: filters.limit,
          offset: filters.offset,
          hasMore: offers.length === filters.limit
        }
      }
    });
  } catch (error) {
    console.error('Get offers error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch offers'
    });
  }
});

// Get single offer details (public endpoint)
offersRouter.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: offer, error } = await supabaseAdmin
      .from('offers')
      .select(`
        *,
        providers (
          id,
          business_name,
          business_type,
          city,
          country
        )
      `)
      .eq('id', id)
      .eq('status', 'active')
      .gt('expires_at', new Date().toISOString())
      .single();

    if (error || !offer) {
      return res.status(404).json({
        success: false,
        error: 'Offer not found'
      });
    }

    res.json({
      success: true,
      data: {
        id: offer.id,
        title: offer.title,
        description: offer.description,
        originalPrice: offer.original_price,
        discountedPrice: offer.discounted_price,
        discountPercentage: offer.discount_percentage,
        roomType: offer.room_type,
        availableRooms: offer.available_rooms,
        amenities: offer.amenities,
        imageUrl: offer.image_url,
        checkInDate: offer.check_in_date,
        expiresAt: offer.expires_at,
        provider: {
          id: offer.providers.id,
          businessName: offer.providers.business_name,
          businessType: offer.providers.business_type,
          city: offer.providers.city,
          country: offer.providers.country
        }
      }
    });
  } catch (error) {
    console.error('Get offer details error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch offer details'
    });
  }
});