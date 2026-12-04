-- ============================================================================
-- SIPFINITY & MORE — Shared Supabase Schema (Public Website + Admin Dashboard)
-- Motto: "Endless Taste, Zero Waste"
-- Currency: Nigerian Naira (NGN / ₦)
-- ============================================================================

-- 1. Site Settings (singleton row id = 1, editable from Admin Dashboard)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'SIPFINITY & MORE',
  motto text not null default 'Endless Taste, Zero Waste',
  hero_badge text not null default 'Artisanal Tigernut • Zobo • Parfait • Yogurt',
  hero_headline text not null default 'Pure Nigerian Craft, Endless Taste, Zero Waste.',
  hero_subheadline text not null default 'Cold-pressed Tigernut (Kunun Aya), spiced Hibiscus Zobo, layered Greek Parfaits, and creamy Artisanal Yogurt—crafted fresh in Lagos for everyday indulgence and unforgettable Owambes.',
  hero_image_url text,
  hero_video_url text,
  phone text not null default '+234 809 555 0142',
  whatsapp_number text not null default '2348095550142',
  email text not null default 'orders@sipfinityandmore.com',
  address text not null default 'Lekki Phase 1, Lagos, Nigeria',
  instagram_handle text not null default '@sipfinityandmore',
  updated_at timestamptz not null default now()
);

-- 2. Products / Menu Items (Tigernut, Zobo, Parfait, Yogurt)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Tigernut', 'Zobo', 'Parfait', 'Yogurt')),
  price_ngn integer not null,
  size_label text not null default '500ml',
  tasting_notes text not null,
  ingredients text not null,
  badge text,
  image_url text,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Event & Bulk Catering Packages
create table if not exists public.packages (
  id text primary key,
  name text not null,
  tagline text not null,
  base_price_ngn integer not null,
  price_per_guest_ngn integer not null,
  duration_hours integer not null default 4,
  servers_count integer not null default 2,
  featured boolean not null default false,
  features jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Booking Add-ons
create table if not exists public.addons (
  id text primary key,
  name text not null,
  price_ngn integer not null,
  description text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0
);

-- 5. Media Assets (Gallery Photos & Promo Videos managed from Admin)
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text,
  media_type text not null check (media_type in ('image', 'video')),
  url text not null,
  thumbnail_url text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Client Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  role_or_event text not null,
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- 7. Bookings (Submitted from Public Website, managed in Admin Dashboard)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  client_name text not null,
  client_email text not null,
  client_phone text not null,
  event_type text not null,
  event_date date not null,
  event_time text not null,
  state_or_city text not null default 'Lagos',
  venue text not null,
  guest_count integer not null,
  package_id text not null,
  package_name text not null,
  addon_ids jsonb not null default '[]'::jsonb,
  total_estimate_ngn integer not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  special_requests text,
  internal_notes text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================
alter table public.site_settings enable row level security;
alter table public.products enable row level security;
alter table public.packages enable row level security;
alter table public.addons enable row level security;
alter table public.media_assets enable row level security;
alter table public.testimonials enable row level security;
alter table public.bookings enable row level security;

-- Public READ access for website content
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read products" on public.products for select using (true);
create policy "Public read packages" on public.packages for select using (true);
create policy "Public read addons" on public.addons for select using (true);
create policy "Public read media_assets" on public.media_assets for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);

-- Public INSERT access for website booking submissions
create policy "Public insert bookings" on public.bookings for insert with check (true);

-- Authenticated Admin FULL access on all tables
create policy "Admin all site_settings" on public.site_settings for all using (auth.role() = 'authenticated');
create policy "Admin all products" on public.products for all using (auth.role() = 'authenticated');
create policy "Admin all packages" on public.packages for all using (auth.role() = 'authenticated');
create policy "Admin all addons" on public.addons for all using (auth.role() = 'authenticated');
create policy "Admin all media_assets" on public.media_assets for all using (auth.role() = 'authenticated');
create policy "Admin all testimonials" on public.testimonials for all using (auth.role() = 'authenticated');
create policy "Admin all bookings" on public.bookings for all using (auth.role() = 'authenticated');

-- ============================================================================
-- Storage Buckets (run in Supabase Dashboard SQL Editor)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('images', 'images', true), ('videos', 'videos', true)
on conflict (id) do nothing;
