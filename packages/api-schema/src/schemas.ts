import { Type, type Static } from '@sinclair/typebox';

// Auth schemas
export const RegisterProviderSchema = Type.Object({
  email: Type.String({ format: 'email' }),
  password: Type.String({ minLength: 8 }),
  businessName: Type.String({ minLength: 2 }),
  businessType: Type.String({ 
    pattern: '^(hotel|hostel|residence)$' 
  }),
  city: Type.String({ minLength: 2 }),
  country: Type.String({ minLength: 2 }),
  phone: Type.Optional(Type.String()),
  address: Type.Optional(Type.String())
});

export type RegisterProviderInput = Static<typeof RegisterProviderSchema>;

export const LoginSchema = Type.Object({
  email: Type.String({ format: 'email' }),
  password: Type.String()
});

export type LoginInput = Static<typeof LoginSchema>;

// Offer schemas
export const CreateOfferSchema = Type.Object({
  title: Type.String({ minLength: 5, maxLength: 100 }),
  description: Type.Optional(Type.String({ maxLength: 500 })),
  originalPrice: Type.Number({ minimum: 0 }),
  discountedPrice: Type.Number({ minimum: 0 }),
  roomType: Type.String({ minLength: 2 }),
  availableRooms: Type.Integer({ minimum: 1, default: 1 }),
  amenities: Type.Array(Type.String()),
  imageUrl: Type.Optional(Type.String({ format: 'uri' })),
  checkInDate: Type.String({ format: 'date' }),
  expirationHours: Type.Integer({ minimum: 1, maximum: 72, default: 24 })
});

export type CreateOfferInput = Static<typeof CreateOfferSchema>;

export const UpdateOfferSchema = Type.Partial(
  Type.Object({
    title: Type.String({ minLength: 5, maxLength: 100 }),
    description: Type.String({ maxLength: 500 }),
    availableRooms: Type.Integer({ minimum: 0 }),
    status: Type.String({ pattern: '^(active|cancelled)$' })
  })
);

export type UpdateOfferInput = Static<typeof UpdateOfferSchema>;

// Query schemas
export const OfferFiltersSchema = Type.Object({
  city: Type.Optional(Type.String()),
  checkInDate: Type.Optional(Type.String({ format: 'date' })),
  maxPrice: Type.Optional(Type.Number({ minimum: 0 })),
  amenities: Type.Optional(Type.Array(Type.String())),
  limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 20 })),
  offset: Type.Optional(Type.Integer({ minimum: 0, default: 0 }))
});

export type OfferFilters = Static<typeof OfferFiltersSchema>;