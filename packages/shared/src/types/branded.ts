/**
 * Brand utility type for creating nominal types
 * This ensures type safety for IDs across the application
 */
export type Brand<K, T> = K & { __brand: T };

// User-related branded types
export type UserId = Brand<string, 'UserId'>;
export type ProviderId = Brand<string, 'ProviderId'>;

// Offer and booking branded types
export type OfferId = Brand<string, 'OfferId'>;
export type BookingId = Brand<string, 'BookingId'>;

// Type guards
export const isUserId = (value: string): value is UserId => {
  return typeof value === 'string' && value.length > 0;
};

export const isProviderId = (value: string): value is ProviderId => {
  return typeof value === 'string' && value.length > 0;
};

export const isOfferId = (value: string): value is OfferId => {
  return typeof value === 'string' && value.length > 0;
};

export const isBookingId = (value: string): value is BookingId => {
  return typeof value === 'string' && value.length > 0;
};

// Casting functions (use with caution, only after validation)
export const toUserId = (value: string): UserId => value as UserId;
export const toProviderId = (value: string): ProviderId => value as ProviderId;
export const toOfferId = (value: string): OfferId => value as OfferId;
export const toBookingId = (value: string): BookingId => value as BookingId;