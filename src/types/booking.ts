export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type ProductCategory = 'Tigernut' | 'Zobo' | 'Parfait' | 'Yogurt';

export interface SiteSettings {
  brandName: string;
  motto: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageUrl?: string;
  heroVideoUrl?: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  instagramHandle: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  priceNgn: number;
  sizeLabel: string;
  tastingNotes: string;
  ingredients: string;
  badge?: string;
  imageUrl?: string;
  isAvailable: boolean;
  accent: string;
}

export interface BookingAddon {
  id: string;
  name: string;
  priceNgn: number;
  description: string;
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  basePriceNgn: number;
  pricePerGuestNgn: number;
  durationHours: number;
  serversCount: number;
  featured?: boolean;
  features: string[];
}

export interface MediaAsset {
  id: string;
  title: string;
  caption?: string;
  mediaType: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrEvent: string;
  quote: string;
  rating: number;
}

export interface BookingPayload {
  reference: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  stateOrCity: string;
  venue: string;
  guestCount: number;
  packageId: string;
  packageName: string;
  addonIds: string[];
  totalEstimateNgn: number;
  status: BookingStatus;
  specialRequests?: string;
}
