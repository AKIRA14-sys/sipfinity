import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { PackageTier } from '../types/booking';
import { formatNaira } from '../utils/pricing';

interface PackagesSectionProps {
  packages: PackageTier[];
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
}

export function PackagesSection({
  packages,
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  const handleSelect = (id: string) => {
    onSelectPackage(id);
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="packages" className="py-20 sm:py-28 bg-[#0E0E12] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
            Transparent Naira Pricing
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium mt-3 text-[#FAF8F5]">
            Owambe &amp; Event <span className="italic gold-gradient-text">Packages</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] mt-4">
            Select a tier to customize your guest count and add-ons in our instant Naira (₦)
            booking estimator below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, idx) => {
            const isSelected = selectedPackageId === pkg.id;
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                  pkg.featured
                    ? 'bg-gradient-to-b from-[#1E1A12] to-[#121216] border-2 border-[#D4AF37]/60 shadow-2xl shadow-[#D4AF37]/10'
                    : 'glass-panel-subtle border border-white/10 hover:border-[#D4AF37]/35'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gold-shimmer-bg text-[#09090B] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="w-3 h-3" /> Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-3xl font-semibold text-[#FAF8F5]">
                      {pkg.name}
                    </h3>
                    <span className="text-xs text-[#A1A1AA] bg-white/5 px-2.5 py-1 rounded-full">
                      {pkg.durationHours} hrs
                    </span>
                  </div>
                  <p className="text-sm text-[#A1A1AA] mt-2">{pkg.tagline}</p>

                  <div className="mt-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl sm:text-5xl font-semibold gold-gradient-text">
                        {formatNaira(pkg.basePriceNgn)}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">base setup</span>
                    </div>
                    <p className="text-xs text-[#E7E2D8]/80 mt-1.5">
                      + {formatNaira(pkg.pricePerGuestNgn)} per guest · {pkg.serversCount}{' '}
                      {pkg.serversCount > 1 ? 'Servers' : 'Server'}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#E7E2D8]/90">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelect(pkg.id)}
                  className={`mt-8 w-full py-3.5 px-5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    pkg.featured || isSelected
                      ? 'gold-shimmer-bg text-[#09090B] shadow-lg shadow-[#D4AF37]/20'
                      : 'bg-white/5 hover:bg-white/10 text-[#FAF8F5] border border-white/15'
                  }`}
                >
                  {isSelected ? 'Selected — Customize Below' : `Select ${pkg.name}`}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
