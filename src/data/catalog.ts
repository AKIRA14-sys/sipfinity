import {
  BookingAddon,
  MediaAsset,
  PackageTier,
  ProductItem,
  SiteSettings,
  TestimonialItem,
} from '../types/booking';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: 'SIPFINITY & MORE',
  motto: 'Endless Taste, Zero Waste',
  heroBadge: 'Artisanal Tigernut • Zobo • Parfait • Yogurt',
  heroHeadline: 'Pure Nigerian Craft, Endless Taste, Zero Waste.',
  heroSubheadline:
    'Cold-pressed Tigernut (Kunun Aya), spiced Hibiscus Zobo, layered Greek Parfaits, and creamy Artisanal Yogurt—crafted fresh in Lagos for everyday indulgence, office orders, and unforgettable Owambes.',
  phone: '+234 809 555 0142',
  whatsappNumber: '2348095550142',
  email: 'orders@sipfinityandmore.com',
  address: 'Lekki Phase 1, Lagos, Nigeria',
  instagramHandle: '@sipfinityandmore',
};

export const NIGERIAN_LOCATIONS = [
  'Lagos — Lekki / VI / Ikoyi',
  'Lagos — Ikeja / Mainland',
  'Abuja (FCT)',
  'Port Harcourt',
  'Ibadan',
  'Other Nigerian City',
];

export const EVENT_TYPES = [
  'Owambe & Traditional Wedding',
  'White Wedding Reception',
  'Corporate & Office Catering',
  'Birthday Soirée',
  'Bridal / Baby Shower',
  'Bulk Family & Party Packs',
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'p-tigernut-classic',
    name: 'Royal Kunun Aya (Classic Tigernut)',
    category: 'Tigernut',
    priceNgn: 3500,
    sizeLabel: '500ml Glass Bottle',
    tastingNotes: 'Naturally sweet, nutty, silky smooth with zero refined sugar',
    ingredients: 'Fresh Cold-Pressed Tigernuts, Medjool Dates, Fresh Coconut, Ginger Root',
    badge: 'Best Seller',
    isAvailable: true,
    accent: 'from-amber-500/20 to-yellow-700/5',
  },
  {
    id: 'p-tigernut-spiced',
    name: 'Spiced Ginger & Clove Tigernut',
    category: 'Tigernut',
    priceNgn: 3800,
    sizeLabel: '500ml Glass Bottle',
    tastingNotes: 'Warm aromatic kick with creamy coconut finish',
    ingredients: 'Tigernuts, Dates, Coconut Milk, Nigerian Ginger, Cloves, Cinnamon',
    badge: 'Immunity Boost',
    isAvailable: true,
    accent: 'from-orange-500/20 to-amber-800/5',
  },
  {
    id: 'p-zobo-pineapple',
    name: 'Pineapple & Ginger Reserve Zobo',
    category: 'Zobo',
    priceNgn: 2500,
    sizeLabel: '500ml Glass Bottle',
    tastingNotes: 'Ruby-rich, bright tropical sweetness, crisp spiced finish',
    ingredients: 'Sun-Dried Hibiscus Petals, Fresh Sweet Pineapple, Ginger, Cloves, Mint',
    badge: 'House Favorite',
    isAvailable: true,
    accent: 'from-rose-600/20 to-red-900/10',
  },
  {
    id: 'p-zobo-citrus',
    name: 'Citrus & Rosemary Sparkling Zobo',
    category: 'Zobo',
    priceNgn: 3000,
    sizeLabel: '500ml Glass Bottle',
    tastingNotes: 'Refreshing, botanical, lightly effervescent',
    ingredients: 'Cold-Steeped Hibiscus, Sweet Orange Peel, Lemon Zest, Fresh Rosemary',
    isAvailable: true,
    accent: 'from-pink-500/20 to-rose-800/5',
  },
  {
    id: 'p-parfait-signature',
    name: 'Sipfinity Signature Greek Parfait',
    category: 'Parfait',
    priceNgn: 6500,
    sizeLabel: '450ml Eco Cup',
    tastingNotes: 'Thick, luscious layers of crunch, honey, and fresh tropical fruit',
    ingredients: 'Thick Greek Yogurt, Honey-Toasted Granola, Mango, Grapes, Apple, Chia, Coconut Flakes',
    badge: 'Most Ordered',
    isAvailable: true,
    accent: 'from-emerald-500/20 to-teal-800/5',
  },
  {
    id: 'p-yogurt-vanilla',
    name: 'Creamy Artisanal Vanilla Bean Yogurt',
    category: 'Yogurt',
    priceNgn: 4500,
    sizeLabel: '500ml Glass Jar',
    tastingNotes: 'Velvety, probiotic-rich, lightly sweetened with pure honey',
    ingredients: 'Cultured Whole Milk, Live Probiotics, Natural Vanilla Bean, Pure Nigerian Honey',
    badge: 'Zero Waste Jar',
    isAvailable: true,
    accent: 'from-yellow-300/20 to-amber-500/5',
  },
];

export const DEFAULT_PACKAGES: PackageTier[] = [
  {
    id: 'essentials',
    name: 'The Fresh Pack',
    tagline: 'Ideal for intimate birthdays, showers & office treats',
    basePriceNgn: 85000,
    pricePerGuestNgn: 3200,
    durationHours: 3,
    serversCount: 1,
    features: [
      'Chilled Tigernut & Spiced Zobo Dispenser Bar',
      '1 Uniformed Sipfinity Host for 3 Hours',
      'Choice of 2 Signature Drinks + Mini Yogurt Cups',
      '100% Natural — Zero Preservatives, Zero Refined Sugar',
      'Eco-Friendly Reusable Glassware & Zero-Waste Cleanup',
    ],
  },
  {
    id: 'owambe-signature',
    name: 'Owambe Signature Bar',
    tagline: 'Our #1 package for Nigerian weddings & milestone celebrations',
    basePriceNgn: 165000,
    pricePerGuestNgn: 4500,
    durationHours: 5,
    serversCount: 2,
    featured: true,
    features: [
      'Luxury Illuminated Sipfinity Drink & Parfait Bar',
      '2 Dedicated Servers + 1 Parfait Barista for 5 Hours',
      'Unlimited Tigernut (2 Flavors) & Reserve Zobo (2 Flavors)',
      'Live Build-Your-Own Greek Parfait & Yogurt Station',
      'Custom Event-Branded Menu & Eco Bottle Souvenirs',
      'Full Zero-Waste Bottle Collection & Recycling',
    ],
  },
  {
    id: 'royal-banquet',
    name: 'Royal Infinite Banquet',
    tagline: 'Grand corporate galas, royal weddings & VIP hospitality',
    basePriceNgn: 320000,
    pricePerGuestNgn: 6000,
    durationHours: 6,
    serversCount: 4,
    features: [
      '360° Custom Branded Wellness & Artisanal Drink Lounge',
      '4 Sipfinity Hospitality Staff + Dedicated Event Lead',
      'Full Menu: Tigernut, Zobo, Parfaits & Artisanal Yogurt',
      'VIP Take-Home Glass Bottle Favors with Custom Labels',
      'Fresh Fruit Carving & Tropical Garnish Display',
      'Complimentary Pre-Event Tasting Box Delivered in Lagos',
    ],
  },
];

export const DEFAULT_ADDONS: BookingAddon[] = [
  {
    id: 'branded-bottles',
    name: 'Custom Event-Branded Glass Bottles (50 pcs)',
    priceNgn: 75000,
    description: 'Personalized labels with couple initials, birthday celebrant, or company logo.',
  },
  {
    id: 'parfait-wall',
    name: 'Chilled Parfait Display Wall',
    priceNgn: 95000,
    description: 'Instagram-worthy illuminated display holding 60 layered Greek parfaits.',
  },
  {
    id: 'zero-waste-return',
    name: 'Zero-Waste Bottle Return Station',
    priceNgn: 25000,
    description: 'Dedicated eco-collection station—all glass bottles sanitized & reused.',
  },
  {
    id: 'extra-hour',
    name: 'Extended Service (+1 Hour)',
    priceNgn: 45000,
    description: 'Keep the chilled Tigernut, Zobo, and Parfaits flowing for an extra hour.',
  },
];

export const DEFAULT_MEDIA: MediaAsset[] = [
  {
    id: 'm1',
    title: 'Cold-Pressed Tigernut Pour',
    caption: 'Freshly pressed Kunun Aya bottled in reusable glass.',
    mediaType: 'image',
    url: '',
  },
  {
    id: 'm2',
    title: 'Layered Greek Parfait Craft',
    caption: 'Honey-toasted granola, tropical fruits, and thick Greek yogurt.',
    mediaType: 'image',
    url: '',
  },
  {
    id: 'm3',
    title: 'Owambe Wellness Drink Bar',
    caption: 'Zero-waste luxury hospitality at Lagos weddings & corporate events.',
    mediaType: 'image',
    url: '',
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    clientName: 'Tolu & Seyi Adewale',
    roleOrEvent: 'Traditional Wedding, Lekki — 250 Guests',
    quote:
      'Guests could not stop talking about the chilled Tigernut and Pineapple Zobo! The live Parfait station was empty before the reception ended—pure luxury with zero plastic waste.',
    rating: 5,
  },
  {
    id: 't2',
    clientName: 'Ngozi Eze',
    roleOrEvent: 'People & Culture Lead, Victoria Island',
    quote:
      'We order SIPFINITY & MORE every Friday for our office wellness sessions. Their Greek Parfait and creamy yogurt are unmatched in Lagos, and we love their bottle return program.',
    rating: 5,
  },
  {
    id: 't3',
    clientName: 'Damilola Balogun',
    roleOrEvent: '30th Birthday Soirée, Ikoyi',
    quote:
      'From booking online to the custom-labeled glass bottles, everything was seamless. Endless taste, zero waste is not just a motto—they truly live it.',
    rating: 5,
  },
];
