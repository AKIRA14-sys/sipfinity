import {
  DEFAULT_ADDONS,
  DEFAULT_MEDIA,
  DEFAULT_PACKAGES,
  DEFAULT_PRODUCTS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from '../data/catalog';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  BookingAddon,
  BookingPayload,
  MediaAsset,
  PackageTier,
  ProductItem,
  SiteSettings,
  TestimonialItem,
} from '../types/booking';

export interface SiteBundle {
  settings: SiteSettings;
  products: ProductItem[];
  packages: PackageTier[];
  addons: BookingAddon[];
  media: MediaAsset[];
  testimonials: TestimonialItem[];
  source: 'supabase' | 'default';
}

const ACCENTS_BY_CATEGORY: Record<string, string> = {
  Tigernut: 'from-amber-500/20 to-yellow-700/5',
  Zobo: 'from-rose-600/20 to-red-900/10',
  Parfait: 'from-emerald-500/20 to-teal-800/5',
  Yogurt: 'from-yellow-300/20 to-amber-500/5',
};

export async function fetchSiteBundle(): Promise<SiteBundle> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      products: DEFAULT_PRODUCTS,
      packages: DEFAULT_PACKAGES,
      addons: DEFAULT_ADDONS,
      media: DEFAULT_MEDIA,
      testimonials: DEFAULT_TESTIMONIALS,
      source: 'default',
    };
  }

  try {
    const [settingsRes, productsRes, packagesRes, addonsRes, mediaRes, testimonialsRes] =
      await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase
          .from('products')
          .select('*')
          .eq('is_available', true)
          .order('sort_order', { ascending: true }),
        supabase.from('packages').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('addons')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabase.from('media_assets').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('testimonials')
          .select('*')
          .eq('is_visible', true)
          .order('created_at', { ascending: false }),
      ]);

    const settings: SiteSettings = settingsRes.data
      ? {
          brandName: settingsRes.data.brand_name ?? DEFAULT_SITE_SETTINGS.brandName,
          motto: settingsRes.data.motto ?? DEFAULT_SITE_SETTINGS.motto,
          heroBadge: settingsRes.data.hero_badge ?? DEFAULT_SITE_SETTINGS.heroBadge,
          heroHeadline: settingsRes.data.hero_headline ?? DEFAULT_SITE_SETTINGS.heroHeadline,
          heroSubheadline:
            settingsRes.data.hero_subheadline ?? DEFAULT_SITE_SETTINGS.heroSubheadline,
          heroImageUrl: settingsRes.data.hero_image_url ?? undefined,
          heroVideoUrl: settingsRes.data.hero_video_url ?? undefined,
          phone: settingsRes.data.phone ?? DEFAULT_SITE_SETTINGS.phone,
          whatsappNumber:
            settingsRes.data.whatsapp_number ?? DEFAULT_SITE_SETTINGS.whatsappNumber,
          email: settingsRes.data.email ?? DEFAULT_SITE_SETTINGS.email,
          address: settingsRes.data.address ?? DEFAULT_SITE_SETTINGS.address,
          instagramHandle:
            settingsRes.data.instagram_handle ?? DEFAULT_SITE_SETTINGS.instagramHandle,
        }
      : DEFAULT_SITE_SETTINGS;

    const products: ProductItem[] =
      productsRes.data && productsRes.data.length > 0
        ? productsRes.data.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.category,
            priceNgn: p.price_ngn,
            sizeLabel: p.size_label,
            tastingNotes: p.tasting_notes,
            ingredients: p.ingredients,
            badge: p.badge ?? undefined,
            imageUrl: p.image_url ?? undefined,
            isAvailable: p.is_available,
            accent: ACCENTS_BY_CATEGORY[p.category] ?? 'from-amber-500/20 to-yellow-700/5',
          }))
        : DEFAULT_PRODUCTS;

    const packages: PackageTier[] =
      packagesRes.data && packagesRes.data.length > 0
        ? packagesRes.data.map((pkg) => ({
            id: pkg.id,
            name: pkg.name,
            tagline: pkg.tagline,
            basePriceNgn: pkg.base_price_ngn,
            pricePerGuestNgn: pkg.price_per_guest_ngn,
            durationHours: pkg.duration_hours,
            serversCount: pkg.servers_count,
            featured: pkg.featured,
            features: Array.isArray(pkg.features) ? pkg.features : [],
          }))
        : DEFAULT_PACKAGES;

    const addons: BookingAddon[] =
      addonsRes.data && addonsRes.data.length > 0
        ? addonsRes.data.map((a) => ({
            id: a.id,
            name: a.name,
            priceNgn: a.price_ngn,
            description: a.description,
          }))
        : DEFAULT_ADDONS;

    const media: MediaAsset[] =
      mediaRes.data && mediaRes.data.length > 0
        ? mediaRes.data.map((m) => ({
            id: m.id,
            title: m.title,
            caption: m.caption ?? undefined,
            mediaType: m.media_type,
            url: m.url,
            thumbnailUrl: m.thumbnail_url ?? undefined,
            featured: m.featured,
          }))
        : DEFAULT_MEDIA;

    const testimonials: TestimonialItem[] =
      testimonialsRes.data && testimonialsRes.data.length > 0
        ? testimonialsRes.data.map((t) => ({
            id: t.id,
            clientName: t.client_name,
            roleOrEvent: t.role_or_event,
            quote: t.quote,
            rating: t.rating ?? 5,
          }))
        : DEFAULT_TESTIMONIALS;

    return {
      settings,
      products,
      packages,
      addons,
      media,
      testimonials,
      source: 'supabase',
    };
  } catch {
    return {
      settings: DEFAULT_SITE_SETTINGS,
      products: DEFAULT_PRODUCTS,
      packages: DEFAULT_PACKAGES,
      addons: DEFAULT_ADDONS,
      media: DEFAULT_MEDIA,
      testimonials: DEFAULT_TESTIMONIALS,
      source: 'default',
    };
  }
}

export async function submitBooking(
  payload: BookingPayload
): Promise<{ savedTo: 'supabase' | 'local'; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('bookings').insert({
      reference: payload.reference,
      client_name: payload.clientName,
      client_email: payload.clientEmail,
      client_phone: payload.clientPhone,
      event_type: payload.eventType,
      event_date: payload.eventDate,
      event_time: payload.eventTime,
      state_or_city: payload.stateOrCity,
      venue: payload.venue,
      guest_count: payload.guestCount,
      package_id: payload.packageId,
      package_name: payload.packageName,
      addon_ids: payload.addonIds,
      total_estimate_ngn: payload.totalEstimateNgn,
      status: payload.status,
      special_requests: payload.specialRequests ?? null,
    });

    if (error) {
      return { savedTo: 'local', error: error.message };
    }
    return { savedTo: 'supabase' };
  }

  // Fallback local storage when Supabase env vars are not yet connected
  try {
    const existing = JSON.parse(localStorage.getItem('sipfinity_ng_bookings') || '[]');
    existing.unshift({ ...payload, createdAt: new Date().toISOString() });
    localStorage.setItem('sipfinity_ng_bookings', JSON.stringify(existing));
  } catch {
    // ignore
  }
  return { savedTo: 'local' };
}
