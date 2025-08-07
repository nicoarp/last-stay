import { Router } from 'express';
import { Value } from '@sinclair/typebox/value';
import { CreateOfferSchema, UpdateOfferSchema } from '@last-stay/api-schema';
import { authenticateUser, requireProvider, AuthRequest } from '../middleware/auth';
import { createOffer, updateOffer, getProviderOffers } from '../services/offerService';
import { supabaseAdmin } from '../config/supabase';
import { toProviderId, toOfferId } from '@last-stay/shared';
import type { ProviderStats } from '@last-stay/shared';

export const providerRouter = Router();

// All provider routes require authentication
providerRouter.use(authenticateUser, requireProvider);

// Get provider dashboard stats
providerRouter.get('/dashboard', async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Get provider ID
    const { data: provider } = await supabaseAdmin
      .from('providers')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!provider) {
      return res.status(404).json({ success: false, error: 'Provider not found' });
    }

    const providerId = toProviderId(provider.id);

    // Get statistics
    const [
      { count: totalOffers },
      { count: activeOffers },
      { data: bookings }
    ] = await Promise.all([
      supabaseAdmin
        .from('offers')
        .select('*', { count: 'exact', head: true })
        .eq('provider_id', providerId),
      supabaseAdmin
        .from('offers')
        .select('*', { count: 'exact', head: true })
        .eq('provider_id', providerId)
        .eq('status', 'active'),
      supabaseAdmin
        .from('bookings')
        .select('total_price, offers!inner(provider_id)')
        .eq('offers.provider_id', providerId)
        .eq('status', 'confirmed')
    ]);

    const totalBookings = bookings?.length || 0;
    const revenue = bookings?.reduce((sum, b) => sum + (b.total_price || 0), 0) || 0;

    // Simple occupancy calculation (confirmed bookings / total rooms offered)
    const occupancyRate = totalOffers && totalOffers > 0 
      ? Math.round((totalBookings / (totalOffers * 2)) * 100) // Assuming avg 2 rooms per offer
      : 0;

    const stats: ProviderStats = {
      totalOffers: totalOffers || 0,
      activeOffers: activeOffers || 0,
      totalBookings,
      occupancyRate,
      revenue
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard data'
    });
  }
});

// Get provider's offers
providerRouter.get('/offers', async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Get provider ID
    const { data: provider } = await supabaseAdmin
      .from('providers')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!provider) {
      return res.status(404).json({ success: false, error: 'Provider not found' });
    }

    const includeExpired = req.query.includeExpired === 'true';
    const offers = await getProviderOffers(toProviderId(provider.id), includeExpired);

    res.json({
      success: true,
      data: offers
    });
  } catch (error) {
    console.error('Get provider offers error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch offers'
    });
  }
});

// Create new offer
providerRouter.post('/offers', async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Validate input
    if (!Value.Check(CreateOfferSchema, req.body)) {
      const errors = [...Value.Errors(CreateOfferSchema, req.body)];
      return res.status(400).json({
        success: false,
        error: 'Invalid input',
        details: errors
      });
    }

    // Get provider ID
    const { data: provider } = await supabaseAdmin
      .from('providers')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!provider) {
      return res.status(404).json({ success: false, error: 'Provider not found' });
    }

    const offer = await createOffer(toProviderId(provider.id), req.body);

    res.status(201).json({
      success: true,
      data: offer
    });
  } catch (error) {
    console.error('Create offer error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create offer'
    });
  }
});

// Update offer
providerRouter.put('/offers/:id', async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    const offerId = toOfferId(req.params.id!);

    // Validate input
    if (!Value.Check(UpdateOfferSchema, req.body)) {
      const errors = [...Value.Errors(UpdateOfferSchema, req.body)];
      return res.status(400).json({
        success: false,
        error: 'Invalid input',
        details: errors
      });
    }

    // Get provider ID
    const { data: provider } = await supabaseAdmin
      .from('providers')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!provider) {
      return res.status(404).json({ success: false, error: 'Provider not found' });
    }

    const offer = await updateOffer(offerId, toProviderId(provider.id), req.body);

    res.json({
      success: true,
      data: offer
    });
  } catch (error) {
    console.error('Update offer error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update offer'
    });
  }
});