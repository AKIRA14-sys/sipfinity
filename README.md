# SIPFINITY & MORE — *"Endless Taste, Zero Waste"*

A luxury Nigerian business website and Supabase-connected booking system for **SIPFINITY & MORE** — artisanal **Tigernut (Kunun Aya), Zobo, Parfait, and Yogurt**, built with **React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Supabase**, configured for **Vercel** deployment.

## Features

- **Authentic Nigerian Brand & Localization**:
  - Motto: *"Endless Taste, Zero Waste"*
  - Categories: **Tigernut**, **Zobo**, **Parfait**, **Yogurt**
  - Pricing in **Nigerian Naira (`₦` / NGN)**
  - Nigerian event types (Owambe & Traditional Weddings, White Weddings, Corporate & Office Catering, Birthdays, Bulk Packs), Nigerian cities, `+234` phone numbers, and WhatsApp quick-order/booking links.
- **Supabase-Powered Dynamic Content & Bookings**:
  - Reads `site_settings`, `products`, `packages`, `addons`, `media_assets` (photos & videos), and `testimonials` directly from Supabase so your separate **Admin Dashboard** repo can edit prices, images, videos, and text live.
  - Submits event/bulk bookings directly to the Supabase `bookings` table (with graceful local fallback if Supabase env vars aren't configured yet).
  - Includes `supabase/schema.sql` with all tables, Storage buckets (`images`, `videos`), and Row Level Security (RLS) policies.
- **Desktop & Mobile Animations**:
  - Scroll-linked parallax hero, ambient glow orbs, and top scroll progress bar
  - Animated mobile slide-over navigation drawer with staggered links
  - Shared-element `layoutId` category tabs and tactile hover/tap micro-interactions

## Connect to Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the **SQL Editor** of your Supabase project.
3. Add these environment variables in `.env` (locally) and in **Vercel → Project Settings → Environment Variables**:
   ```bash
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

## Local Development

```bash
npm install
npm run dev
```
