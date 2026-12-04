# SIPFINITY & MORE — Business Website & Booking Management System

A luxury business website and interactive booking management system for **SIPFINITY & MORE** (Mobile Bar, Artisanal Cocktails & Bespoke Event Experiences), built with **React 19, TypeScript, Tailwind CSS v4, and Framer Motion**, configured for one-click **Vercel** deployment.

## Features

- **Premium Luxury UI/UX**: Obsidian & champagne-gold design system with `Cormorant Garamond` display typography and `Plus Jakarta Sans` UI typography.
- **Desktop & Mobile Animations**:
  - Scroll-linked parallax hero & ambient gold glow orbs
  - Scroll progress bar & glassmorphic sticky header
  - Animated mobile slide-over drawer with staggered links
  - Shared-element `layoutId` filter pills for the Drink Menu and Admin Portal
  - Hover micro-interactions on desktop and tactile tap feedback on mobile
- **Interactive Multi-Step Booking Wizard**:
  - Event type, date/time, venue, and guest count slider
  - Package selection (*The Essence*, *The Signature*, *Royal Infinite*) + bespoke add-ons
  - Live real-time quote estimator & instant booking reference generation
- **Booking Management Portal (Admin Dashboard)**:
  - Live KPI cards (Total Bookings, Confirmed Revenue, Pending Requests, Confirmed Events)
  - Search & status filtering (`Pending`, `Confirmed`, `Completed`, `Cancelled`)
  - Responsive desktop table & mobile cards with slide-over booking detail drawer
  - Status updates, internal staff notes, manual booking creation, and `localStorage` persistence

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this repository to GitHub (or merge the PR into `main`).
2. Go to [vercel.com/new](https://vercel.com/new) and import `AKIRA14-sys/sipfinity`.
3. Vercel automatically detects Vite and `vercel.json` (`npm run build` → `dist`). Click **Deploy**.
