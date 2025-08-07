import { Router } from 'express';
import { Value } from '@sinclair/typebox/value';
import { RegisterProviderSchema, LoginSchema } from '@last-stay/api-schema';
import { supabaseAdmin } from '../config/supabase';
import { toUserId, toProviderId } from '@last-stay/shared';
import type { ApiResponse } from '@last-stay/shared';

export const authRouter = Router();

// Register provider
authRouter.post('/register/provider', async (req, res) => {
  try {
    // Validate input
    if (!Value.Check(RegisterProviderSchema, req.body)) {
      const errors = [...Value.Errors(RegisterProviderSchema, req.body)];
      return res.status(400).json({
        success: false,
        error: 'Invalid input',
        details: errors
      });
    }

    const { email, password, businessName, businessType, city, country, phone, address } = req.body;

    // Create auth user
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    });

    if (authError || !authData.user) {
      return res.status(400).json({
        success: false,
        error: authError?.message || 'Failed to create user'
      });
    }

    // Create user record
    const { error: userError } = await supabaseAdmin
      .from('users')
      .insert({
        id: authData.user.id,
        email,
        role: 'provider'
      });

    if (userError) {
      // Rollback auth user if database insert fails
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      return res.status(500).json({
        success: false,
        error: 'Failed to create user record'
      });
    }

    // Create provider record
    const { data: provider, error: providerError } = await supabaseAdmin
      .from('providers')
      .insert({
        user_id: authData.user.id,
        business_name: businessName,
        business_type: businessType,
        city,
        country,
        phone,
        address
      })
      .select()
      .single();

    if (providerError || !provider) {
      // Rollback if provider creation fails
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
      return res.status(500).json({
        success: false,
        error: 'Failed to create provider record'
      });
    }

    // Sign in the user to get a session
    const { data: sessionData, error: sessionError } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password
    });

    if (sessionError || !sessionData.session) {
      return res.status(500).json({
        success: false,
        error: 'Account created but login failed'
      });
    }

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: toUserId(authData.user.id),
          email,
          role: 'provider'
        },
        provider: {
          id: toProviderId(provider.id),
          businessName,
          businessType,
          city,
          country
        },
        session: {
          access_token: sessionData.session.access_token,
          refresh_token: sessionData.session.refresh_token,
          expires_at: sessionData.session.expires_at
        }
      }
    });
  } catch (error) {
    console.error('Provider registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Registration failed'
    });
  }
});

// Login
authRouter.post('/login', async (req, res) => {
  try {
    // Validate input
    if (!Value.Check(LoginSchema, req.body)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    const { email, password } = req.body;

    // Sign in with Supabase
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password
    });

    if (error || !data.session || !data.user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password'
      });
    }

    // Get user details
    const { data: dbUser, error: dbError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (dbError || !dbUser) {
      return res.status(500).json({
        success: false,
        error: 'Failed to get user data'
      });
    }

    // If provider, get provider details
    let providerData = null;
    if (dbUser.role === 'provider') {
      const { data: provider } = await supabaseAdmin
        .from('providers')
        .select('*')
        .eq('user_id', data.user.id)
        .single();
      
      providerData = provider;
    }

    res.json({
      success: true,
      data: {
        user: {
          id: toUserId(dbUser.id),
          email: dbUser.email,
          role: dbUser.role
        },
        provider: providerData ? {
          id: toProviderId(providerData.id),
          businessName: providerData.business_name,
          businessType: providerData.business_type,
          city: providerData.city,
          country: providerData.country
        } : null,
        session: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_at: data.session.expires_at
        }
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: 'Login failed'
    });
  }
});

// Logout
authRouter.post('/logout', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      await supabaseAdmin.auth.admin.signOut(token);
    }

    res.json({
      success: true,
      data: { message: 'Logged out successfully' }
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.json({
      success: true,
      data: { message: 'Logged out' }
    });
  }
});