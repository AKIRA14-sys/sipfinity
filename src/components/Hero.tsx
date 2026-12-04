import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Leaf, Star, Recycle, ShieldCheck, Sparkles } from 'lucide-react';
import { SiteSettings } from '../types/booking';

interface HeroProps {
  settings: SiteSettings;
}

export function Hero({ settings }: HeroProps) {
  const { scrollY } = useScroll();
  const yGlow = useTransform(scrollY, [0, 600], [0, 140]);
  const yCard = useTransform(scrollY, [0, 600], [0, -45]);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Ambient Animated Background Orbs */}
      <motion.div
        style={{ y: yGlow }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] sm:w-[620px] sm:h-[620px] rounded-full bg-[#D4AF37]/15 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute bottom-0 -right-24 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full bg-emerald-600/15 blur-[120px]"
      />

      {/* Subtle Architectural Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.18em] text-[#F3E5AB]"
            >
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              {settings.heroBadge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.04] tracking-tight text-[#FAF8F5]"
            >
              {settings.heroHeadline.includes('Endless Taste') ? (
                <>
                  Pure Nigerian Craft,{' '}
                  <span className="italic gold-gradient-text font-semibold">
                    Endless Taste,
                  </span>{' '}
                  Zero Waste.
                </>
              ) : (
                settings.heroHeadline
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed"
            >
              {settings.heroSubheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#booking')}
                className="px-7 py-4 rounded-full gold-shimmer-bg text-[#09090B] font-semibold text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-xl shadow-[#D4AF37]/20 cursor-pointer"
              >
                Book Event or Bulk Order
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('#menu')}
                className="px-7 py-4 rounded-full glass-panel text-[#FAF8F5] hover:border-[#D4AF37]/50 font-medium text-sm tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Explore Fresh Menu
              </motion.button>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/10 max-w-lg"
            >
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold gold-gradient-text">
                  100%
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">Natural &amp; Fresh</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold gold-gradient-text">
                  Zero
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">Preservatives &amp; Waste</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold gold-gradient-text flex items-center gap-1">
                  4.9 <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">Lagos Favorite</p>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Luxury Showcase Card (Supports Admin-uploaded Image/Video) */}
          <motion.div
            style={{ y: yCard }}
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl glass-panel p-6 sm:p-8 overflow-hidden shadow-2xl shadow-black/60">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

              <div className="flex items-center justify-between mb-6">
                <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
                  {settings.motto}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
                  Fresh Daily • Lagos
                </span>
              </div>

              {/* Dynamic Hero Media from Supabase Admin or Signature Emblem */}
              <div className="relative h-56 sm:h-64 rounded-2xl bg-gradient-to-br from-[#1C1914] via-[#121216] to-[#09090B] border border-[#D4AF37]/20 flex flex-col items-center justify-center p-6 text-center overflow-hidden mb-6">
                {settings.heroVideoUrl ? (
                  <video
                    src={settings.heroVideoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : settings.heroImageUrl ? (
                  <img
                    src={settings.heroImageUrl}
                    alt={settings.brandName}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                      className="absolute w-56 h-56 rounded-full border border-dashed border-[#D4AF37]/20"
                    />
                    <motion.div
                      animate={{ y: [-4, 4, -4] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-16 h-16 rounded-2xl gold-shimmer-bg flex items-center justify-center text-[#09090B] shadow-lg shadow-[#D4AF37]/30 mb-4"
                    >
                      <Sparkles className="w-8 h-8" />
                    </motion.div>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#FAF8F5]">
                      Tigernut, Zobo &amp; Parfait
                    </h3>
                    <p className="text-xs text-[#A1A1AA] mt-1.5 max-w-xs">
                      Cold-pressed Kunun Aya, spiced Hibiscus Zobo, and thick Greek Parfaits in
                      reusable glass.
                    </p>
                  </>
                )}
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-3">
                    <Recycle className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs sm:text-sm text-[#E7E2D8]">
                      Eco Glass Bottle Return Program
                    </span>
                  </div>
                  <span className="text-xs text-emerald-300 font-medium">Zero Waste</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-xs sm:text-sm text-[#E7E2D8]">
                      Owambe, Corporate &amp; Same-Day Delivery
                    </span>
                  </div>
                  <span className="text-xs text-[#D4AF37] font-medium">Nigeria</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
