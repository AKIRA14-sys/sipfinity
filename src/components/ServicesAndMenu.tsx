import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Recycle, Sparkles, Droplets, Play, Image as ImageIcon } from 'lucide-react';
import { MediaAsset, ProductItem } from '../types/booking';
import { formatNaira } from '../utils/pricing';

interface ServicesAndMenuProps {
  products: ProductItem[];
  media: MediaAsset[];
}

const PILLARS = [
  {
    icon: Droplets,
    title: 'Cold-Pressed Daily',
    desc: 'Freshly pressed Tigernut (Kunun Aya) and slow-steeped Hibiscus Zobo with zero artificial sweeteners.',
  },
  {
    icon: Sparkles,
    title: 'Thick Greek Parfaits',
    desc: 'Creamy probiotic yogurt layered with honey-toasted granola, chia seeds, and ripe Nigerian tropical fruits.',
  },
  {
    icon: Recycle,
    title: 'Zero Waste Philosophy',
    desc: 'Served in sanitized reusable glass bottles & eco-cups—with upcycled tigernut fiber and bottle return perks.',
  },
  {
    icon: Leaf,
    title: 'Owambe & Office Ready',
    desc: 'From 50-pack office wellness boxes to 500-guest luxury wedding drink & parfait bars across Nigeria.',
  },
];

const CATEGORIES = ['All', 'Tigernut', 'Zobo', 'Parfait', 'Yogurt'] as const;

export function ServicesAndMenu({ products, media }: ServicesAndMenuProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Zero Waste & Craft Pillars */}
      <section id="experiences" className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
              Endless Taste, Zero Waste
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium mt-3 text-[#FAF8F5]">
              Artisanal Goodness,{' '}
              <span className="italic gold-gradient-text">Mindfully Crafted</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] mt-4">
              Every bottle of Tigernut, Zobo, Parfait, and Yogurt is made from 100% natural
              Nigerian ingredients—respecting both your palate and the planet.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group rounded-2xl glass-panel-subtle hover:border-[#D4AF37]/40 p-6 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#FAF8F5] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Menu Section (Synced with Supabase `products`) */}
      <section id="menu" className="py-20 sm:py-28 bg-[#0E0E12] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="max-w-xl"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
                Freshly Crafted Menu
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium mt-2 text-[#FAF8F5]">
                Tigernut, Zobo,{' '}
                <span className="italic gold-gradient-text">Parfait &amp; Yogurt</span>
              </h2>
            </motion.div>

            {/* Animated Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-[#09090B]' : 'text-[#A1A1AA] hover:text-[#FAF8F5]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menuCategoryPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full gold-shimmer-bg"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`rounded-2xl bg-gradient-to-br ${item.accent} border border-white/10 hover:border-[#D4AF37]/40 overflow-hidden flex flex-col justify-between transition-colors`}
                >
                  {item.imageUrl && (
                    <div className="h-44 w-full overflow-hidden border-b border-white/10">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                          {item.category} · {item.sizeLabel}
                        </span>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[11px] font-medium text-[#F3E5AB]">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
                          {item.name}
                        </h3>
                        <span className="font-display text-2xl font-semibold gold-gradient-text shrink-0">
                          {formatNaira(item.priceNgn)}
                        </span>
                      </div>

                      <p className="text-sm text-[#E7E2D8]/80 italic mt-2">
                        “{item.tastingNotes}”
                      </p>
                    </div>

                    <p className="text-xs text-[#A1A1AA] mt-5 pt-4 border-t border-white/10 leading-relaxed">
                      {item.ingredients}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Gallery & Video Showcase (Managed from Admin Dashboard via `media_assets`) */}
      <section id="gallery" className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
              Visual Showcase
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium mt-2 text-[#FAF8F5]">
              Behind the <span className="italic gold-gradient-text">Pour &amp; Layers</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {media.map((asset, i) => (
              <motion.div
                key={asset.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl glass-panel-subtle overflow-hidden border border-white/10 hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="relative h-56 bg-gradient-to-br from-[#191714] via-[#121216] to-[#09090B] flex items-center justify-center overflow-hidden">
                  {asset.url ? (
                    asset.mediaType === 'video' ? (
                      <video
                        src={asset.url}
                        poster={asset.thumbnailUrl}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={asset.url}
                        alt={asset.title}
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <div className="text-center p-6">
                      <div className="w-12 h-12 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center mx-auto mb-3">
                        {asset.mediaType === 'video' ? (
                          <Play className="w-5 h-5" />
                        ) : (
                          <ImageIcon className="w-5 h-5" />
                        )}
                      </div>
                      <p className="text-xs text-[#A1A1AA]">
                        Upload photo/video from Admin Portal
                      </p>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-[#FAF8F5]">
                    {asset.title}
                  </h3>
                  {asset.caption && (
                    <p className="text-xs text-[#A1A1AA] mt-1">{asset.caption}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
