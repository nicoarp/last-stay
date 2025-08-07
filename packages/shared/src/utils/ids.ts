import type { ProviderId, OfferId } from '../types/branded';

export function toProviderId(value: string): ProviderId {
  return value as ProviderId;
}

export function toOfferId(value: string): OfferId {
  return value as OfferId;
}
