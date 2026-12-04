import { motion } from 'framer-motion';
import { Star, Leaf, Mail, Phone, MapPin, Instagram } from 'lucide-react';
import { SiteSettings, TestimonialItem } from '../types/booking';

interface TestimonialsAndFooterProps {
  settings: SiteSettings;
  testimonials: TestimonialItem[];
}

export function TestimonialsAndFooter({
  settings,
  testimonials,
}: TestimonialsAndFooterProps) {
  return (
    <>
      {/* Testimonials */}
      <section id="reviews" className="py-20 sm:py-28 bg-[#0E0E12] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
              Nigerian Client Stories
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium mt-3 text-[#FAF8F5]">
              Loved Across <span className="italic gold-gradient-text">Lagos &amp; Beyond</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl glass-panel-subtle p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#E7E2D8]/90 leading-relaxed italic">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <p className="font-display text-xl font-semibold text-[#FAF8F5]">
                    {t.clientName}
                  </p>
                  <p className="text-xs text-[#D4AF37] mt-0.5">{t.roleOrEvent}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#070709] border-t border-white/10 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full gold-shimmer-bg flex items-center justify-center text-[#09090B]">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-display text-2xl font-semibold tracking-wider block leading-none">
                    SIPFINITY <span className="gold-gradient-text">&amp; MORE</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    {settings.motto}
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#A1A1AA] max-w-md leading-relaxed">
                Nigerian artisanal Tigernut (Kunun Aya), Hibiscus Zobo, layered Greek Parfaits,
                and creamy Yogurt—freshly crafted with zero preservatives and zero waste.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                Contact
              </h4>
              <div className="space-y-2.5 text-sm text-[#A1A1AA]">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D4AF37]" /> {settings.phone}
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D4AF37]" /> {settings.email}
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" /> {settings.address}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                Follow Us
              </h4>
              <p className="text-sm text-[#A1A1AA]">
                Fresh pours, parfait layers &amp; Owambe highlights.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 text-sm text-[#F3E5AB] hover:text-[#D4AF37] transition-colors"
              >
                <Instagram className="w-4 h-4" /> {settings.instagramHandle}
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
            <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
            <p>{settings.motto} • Crafted in Nigeria.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
