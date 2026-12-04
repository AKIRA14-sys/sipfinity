export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface BookingAddon {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  basePrice: number;
  pricePerGuest: number;
  durationHours: number;
  bartenders: number;
  featured?: boolean;
  features: string[];
}

export interface DrinkItem {
  id: string;
  name: string;
  category: 'Signature Cocktails' | 'Artisanal Mocktails' | 'Champagne & Bubbles';
  notes: string;
  ingredients: string;
  badge?: string;
  accent: string;
}

export interface Booking {
  id: string;
  reference: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  guestCount: number;
  packageId: string;
  packageName: string;
  addonIds: string[];
  totalEstimate: number;
  status: BookingStatus;
  specialRequests?: string;
  internalNotes?: string;
  createdAt: string;
}
