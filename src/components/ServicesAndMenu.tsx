import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, GlassWater, Crown, Martini } from 'lucide-react';
import { DRINK_MENU } from '../data/catalog';

const SERVICES = [
  {
    icon: Crown,
    title: 'Luxury Mobile Bars',
    desc: 'Architectural illuminated marble, brass, and floral bars tailored to your venue aesthetic.',
  },
  {
    icon: Flame,
    title: 'Theatrical Mixology',
    desc: 'Tableside oak-smoke cloches, dry-ice pours, edible gold leaf, and custom monogrammed ice.',
  },
  {
    icon: GlassWater,
    title: 'Zero-Proof Apothecary',
    desc: 'Distilled botanical elixirs and artisanal mocktails crafted with the same depth as fine spirits.',
  },
  {
    icon: Sparkles,
    title: 'White-Glove Staffing',
    desc: 'Master mixologists, barbacks, and champagne concierges delivering seamless hospitality.',
  },
];

const CATEGORIES = [
  'All',
  'Signature Cocktails',
  'Artisanal Mocktails',
  'Champagne & Bubbles',
] as const;

export function ServicesAndMenu() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredDrinks =
    activeCategory === 'All'
      ? DRINK_MENU
      : DRINK_MENU.filter((d) => d.category === activeCategory);

  return (
    <>
      {/* Experiences Section */}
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
              The Sipfinity Standard
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium mt-3 text-[#FAF8F5]">
              Bespoke Experiences,{' '}
              <span className="italic gold-gradient-text">Elevated</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] mt-4">
              Every detail—from glassware weight to aromatic garnish—is orchestrated to leave a
              lasting impression on your guests.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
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
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{service.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Menu Section */}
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
                Curated Libations
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium mt-2 text-[#FAF8F5]">
                Signature <span className="italic gold-gradient-text">Drink Menu</span>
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
              {filteredDrinks.map((drink) => (
                <motion.div
                  layout
                  key={drink.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`rounded-2xl bg-gradient-to-br ${drink.accent} border border-white/10 hover:border-[#D4AF37]/40 p-6 flex flex-col justify-between transition-colors`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-[#09090B]/60 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                        <Martini className="w-4 h-4" />
                      </div>
                      {drink.badge && (
                        <span className="px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[11px] font-medium text-[#F3E5AB]">
                          {drink.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                      {drink.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
                      {drink.name}
                    </h3>
                    <p className="text-sm text-[#E7E2D8]/80 italic mt-2">“{drink.notes}”</p>
                  </div>

                  <p className="text-xs text-[#A1A1AA] mt-5 pt-4 border-t border-white/10 leading-relaxed">
                    {drink.ingredients}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
