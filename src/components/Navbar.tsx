import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sparkles, CalendarCheck, LayoutDashboard, ArrowRight } from 'lucide-react';

interface NavbarProps {
  activeView: 'website' | 'admin';
  onSwitchView: (view: 'website' | 'admin') => void;
  pendingCount: number;
}

const NAV_LINKS = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Menu', href: '#menu' },
  { label: 'Packages', href: '#packages' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar({ activeView, onSwitchView, pendingCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (activeView !== 'website') {
      onSwitchView('website');
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#09090B]/85 backdrop-blur-xl border-b border-[#D4AF37]/15 py-3 shadow-2xl shadow-black/40'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => {
              onSwitchView('website');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group text-left cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 12, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full gold-shimmer-bg flex items-center justify-center text-[#09090B] shadow-lg shadow-[#D4AF37]/25"
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-wider text-[#FAF8F5] block leading-none">
                SIPFINITY <span className="gold-gradient-text">&amp; MORE</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#A1A1AA] hidden sm:block mt-0.5">
                Luxury Mobile Bar
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="relative text-sm text-[#E7E2D8]/80 hover:text-[#F3E5AB] transition-colors py-1 group cursor-pointer"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSwitchView(activeView === 'admin' ? 'website' : 'admin')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer border ${
                activeView === 'admin'
                  ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3E5AB]'
                  : 'bg-white/5 border-white/10 text-[#E7E2D8] hover:border-[#D4AF37]/50'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {activeView === 'admin' ? 'View Website' : 'Admin Portal'}
              {pendingCount > 0 && activeView !== 'admin' && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-[#D4AF37] text-[#09090B]">
                  {pendingCount}
                </span>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleNavClick('#booking')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full gold-shimmer-bg text-[#09090B] text-xs font-semibold tracking-wide shadow-lg shadow-[#D4AF37]/20 cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              Book Event
            </motion.button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => onSwitchView(activeView === 'admin' ? 'website' : 'admin')}
              className={`relative p-2.5 rounded-full border ${
                activeView === 'admin'
                  ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F3E5AB]'
                  : 'bg-white/5 border-white/10 text-[#FAF8F5]'
              }`}
              aria-label="Toggle Booking Management Portal"
            >
              <LayoutDashboard className="w-4 h-4" />
              {pendingCount > 0 && activeView !== 'admin' && (
                <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold rounded-full bg-[#D4AF37] text-[#09090B] flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-[#FAF8F5]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        {activeView === 'website' && (
          <motion.div
            style={{ scaleX }}
            className="h-[2px] bg-gradient-to-r from-[#A6821F] via-[#F3E5AB] to-[#D4AF37] origin-left absolute bottom-0 inset-x-0"
          />
        )}
      </motion.header>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-[82%] max-w-xs z-50 bg-[#121216] border-l border-[#D4AF37]/20 p-6 flex flex-col justify-between md:hidden shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-display text-xl font-semibold tracking-wider">
                    SIPFINITY <span className="gold-gradient-text">&amp; MORE</span>
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-full bg-white/5 text-[#A1A1AA]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.button
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * idx + 0.08 }}
                      onClick={() => handleNavClick(link.href)}
                      className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-[#D4AF37]/10 border border-white/5 text-left text-base font-medium text-[#FAF8F5]"
                    >
                      {link.label}
                      <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/10">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onSwitchView(activeView === 'admin' ? 'website' : 'admin');
                  }}
                  className="w-full py-3 px-4 rounded-xl border border-[#D4AF37]/40 text-[#F3E5AB] text-sm font-medium flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {activeView === 'admin' ? 'Back to Website' : `Booking Portal (${pendingCount} Pending)`}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleNavClick('#booking')}
                  className="w-full py-3.5 px-4 rounded-xl gold-shimmer-bg text-[#09090B] text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Your Event
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
