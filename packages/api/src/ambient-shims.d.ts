/* packages/api/src/ambient-shims.d.ts */

/** —— @last-stay/shared —— */
declare module '@last-stay/shared' {
  export type Brand<T, B extends string> = T & { readonly __brand: B };
  export type UserId = Brand<string, 'UserId'>;
  export type ProviderId = Brand<string, 'ProviderId'>;
  export type OfferId = Brand<string, 'OfferId'>;

  export const toUserId: (v: string) => UserId;
  export const toProviderId: (v: string) => ProviderId;
  export const toOfferId: (v: string) => OfferId;

  export interface User {
    id: string;              // si usas UserId, cámbialo a UserId
    email: string;
    role: 'provider' | 'traveler' | 'admin';
    /** lo usas en auth.ts */
    createdAt?: Date | string;
  }

  export interface ProviderStats {
    totalOffers: number;
    activeOffers: number;
    lastLoginAt?: string;
    /** lo usas en provider.ts */
    totalBookings?: number;
  }

  /** lo estás importando desde shared en offerService.ts */
  export interface Offer {
    id: OfferId;
    providerId: ProviderId;
    title: string;
    city: string;
    price: number;
    amenities: string[];
    checkInDate: string;
  }

  /** Si realmente quieres estos “Input” desde shared, declara mínimos */
  export interface CreateOfferInput {
    title: string;
    city: string;
    price: number;
    amenities?: string[];
    checkInDate: string;
  }
  export interface UpdateOfferInput extends Partial<CreateOfferInput> {
    id: OfferId;
  }
}

/** —— @last-stay/api-schema —— */
declare module '@last-stay/api-schema' {
  // Para destrabar, any está bien; luego refinamos con zod.infer
  export const RegisterProviderSchema: any;
  export const LoginSchema: any;
  export const CreateOfferSchema: any;
  export const UpdateOfferSchema: any;
  export const OfferFiltersSchema: any;
}
