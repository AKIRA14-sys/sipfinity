import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Users,
  MapPin,
  Clock,
  Sparkles,
  Check,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import { EVENT_TYPES, NIGERIAN_LOCATIONS } from '../data/catalog';
import { BookingAddon, BookingPayload, PackageTier, SiteSettings } from '../types/booking';
import {
  calculateEstimateNgn,
  formatNaira,
  generateBookingReference,
} from '../utils/pricing';
import { submitBooking } from '../services/siteData';

interface BookingWizardProps {
  settings: SiteSettings;
  packages: PackageTier[];
  addons: BookingAddon[];
  selectedPackageId: string;
  onSelectPackage: (id: string) => void;
}

const STEPS = [
  { id: 1, label: 'Event Details' },
  { id: 2, label: 'Package & Add-ons' },
  { id: 3, label: 'Your Details' },
];

export function BookingWizard({
  settings,
  packages,
  addons,
  selectedPackageId,
  onSelectPackage,
}: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState('2026-12-28');
  const [eventTime, setEventTime] = useState('14:00');
  const [stateOrCity, setStateOrCity] = useState(NIGERIAN_LOCATIONS[0]);
  const [venue, setVenue] = useState('');
  const [guestCount, setGuestCount] = useState(100);
  const [addonIds, setAddonIds] = useState<string[]>([]);

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingPayload | null>(null);

  useEffect(() => {
    setError('');
  }, [step]);

  const currentPkg =
    packages.find((p) => p.id === selectedPackageId) ?? packages[1] ?? packages[0];
  const liveEstimate = calculateEstimateNgn(currentPkg, guestCount, addons, addonIds);

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step === 1) {
      if (!eventDate || !venue.trim()) {
        setError('Please select an event date and enter your venue or address.');
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !clientPhone.trim()) {
      setError('Please complete your full name, email, and Nigerian phone/WhatsApp number.');
      return;
    }

    setSubmitting(true);
    setError('');

    const payload: BookingPayload = {
      reference: generateBookingReference(),
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientPhone: clientPhone.trim(),
      eventType,
      eventDate,
      eventTime,
      stateOrCity,
      venue: venue.trim(),
      guestCount,
      packageId: currentPkg.id,
      packageName: currentPkg.name,
      addonIds,
      totalEstimateNgn: liveEstimate,
      status: 'pending',
      specialRequests: specialRequests.trim() || undefined,
    };

    await submitBooking(payload);
    setSubmitting(false);
    setConfirmedBooking(payload);
  };

  const resetForm = () => {
    setConfirmedBooking(null);
    setStep(1);
    setVenue('');
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setSpecialRequests('');
  };

  const buildWhatsappConfirmUrl = (bk: BookingPayload) => {
    const msg = `Hello SIPFINITY & MORE! I just submitted booking ${bk.reference} for ${bk.eventType} on ${bk.eventDate} (${bk.guestCount} guests, ${bk.packageName} — Est. ${formatNaira(bk.totalEstimateNgn)}). Venue: ${bk.venue}, ${bk.stateOrCity}.`;
    return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="booking" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#D4AF37]/8 blur-[140px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
            Instant Nigerian Event Booking
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium mt-3 text-[#FAF8F5]">
            Reserve Your <span className="italic gold-gradient-text">Sipfinity Bar</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] mt-3">
            Book Tigernut, Zobo, Parfait &amp; Yogurt catering for your Owambe, wedding, or
            corporate event with instant Naira (₦) pricing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main Wizard Card */}
          <div className="lg:col-span-8 rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl">
            {confirmedBooking ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>

                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                    Booking Request Received
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#FAF8F5] mt-1">
                    Thank you, {confirmedBooking.clientName.split(' ')[0]}!
                  </h3>
                  <p className="text-sm text-[#A1A1AA] mt-2">
                    Your booking reference is{' '}
                    <span className="font-mono font-semibold text-[#F3E5AB]">
                      {confirmedBooking.reference}
                    </span>
                    . Our Lagos team will contact you shortly.
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 text-left grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Event</p>
                    <p className="text-[#FAF8F5] font-medium">{confirmedBooking.eventType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Date &amp; Location</p>
                    <p className="text-[#FAF8F5] font-medium">
                      {confirmedBooking.eventDate} · {confirmedBooking.stateOrCity}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Package &amp; Guests</p>
                    <p className="text-[#FAF8F5] font-medium">
                      {confirmedBooking.packageName} ({confirmedBooking.guestCount} guests)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Estimated Total</p>
                    <p className="text-[#F3E5AB] font-semibold">
                      {formatNaira(confirmedBooking.totalEstimateNgn)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={buildWhatsappConfirmUrl(confirmedBooking)}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-full bg-emerald-500 text-[#09090B] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Fast-Track on WhatsApp
                  </a>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 rounded-full border border-white/15 text-[#E7E2D8] hover:bg-white/5 text-sm font-medium cursor-pointer"
                  >
                    Book Another Event
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Step Indicator */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                  {STEPS.map((s, i) => {
                    const active = step === s.id;
                    const completed = step > s.id;
                    return (
                      <div key={s.id} className="flex items-center gap-2.5 flex-1">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                            active
                              ? 'gold-shimmer-bg text-[#09090B]'
                              : completed
                              ? 'bg-[#D4AF37]/20 text-[#F3E5AB] border border-[#D4AF37]/50'
                              : 'bg-white/5 text-[#A1A1AA] border border-white/10'
                          }`}
                        >
                          {completed ? <Check className="w-4 h-4" /> : s.id}
                        </div>
                        <span
                          className={`text-xs sm:text-sm font-medium hidden sm:inline ${
                            active ? 'text-[#FAF8F5]' : 'text-[#A1A1AA]'
                          }`}
                        >
                          {s.label}
                        </span>
                        {i < STEPS.length - 1 && (
                          <div className="h-[1px] flex-1 bg-white/10 mx-2 hidden sm:block" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {error && (
                  <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                            Event / Order Type
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {EVENT_TYPES.map((type) => (
                              <button
                                type="button"
                                key={type}
                                onClick={() => setEventType(type)}
                                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-left transition-all cursor-pointer border ${
                                  eventType === type
                                    ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3E5AB]'
                                    : 'bg-white/[0.03] border-white/10 text-[#E7E2D8] hover:border-white/25'
                                }`}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> Event Date
                            </label>
                            <input
                              type="date"
                              value={eventDate}
                              onChange={(e) => setEventDate(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                            />
                          </div>
                          <div>
                            <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> Start Time
                            </label>
                            <input
                              type="time"
                              value={eventTime}
                              onChange={(e) => setEventTime(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> City / Area
                            </label>
                            <select
                              value={stateOrCity}
                              onChange={(e) => setStateOrCity(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                            >
                              {NIGERIAN_LOCATIONS.map((loc) => (
                                <option key={loc} value={loc}>
                                  {loc}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                              Venue Name / Address
                            </label>
                            <input
                              type="text"
                              placeholder="e.g., Landmark Centre, VI"
                              value={venue}
                              onChange={(e) => setVenue(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5] placeholder:text-[#52525B]"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#A1A1AA]">
                              <Users className="w-3.5 h-3.5 text-[#D4AF37]" /> Estimated Guests
                            </label>
                            <span className="font-display text-2xl font-semibold gold-gradient-text">
                              {guestCount} Guests
                            </span>
                          </div>
                          <input
                            type="range"
                            min={20}
                            max={500}
                            step={10}
                            value={guestCount}
                            onChange={(e) => setGuestCount(Number(e.target.value))}
                            className="w-full accent-[#D4AF37] cursor-pointer"
                          />
                          <div className="flex justify-between text-[11px] text-[#71717A] mt-1">
                            <span>20 (Intimate)</span>
                            <span>200 (Owambe)</span>
                            <span>500 (Grand Gala)</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-3">
                            Choose Package
                          </label>
                          <div className="grid sm:grid-cols-3 gap-3">
                            {packages.map((pkg) => {
                              const active = selectedPackageId === pkg.id;
                              return (
                                <button
                                  type="button"
                                  key={pkg.id}
                                  onClick={() => onSelectPackage(pkg.id)}
                                  className={`p-4 rounded-2xl text-left transition-all cursor-pointer border ${
                                    active
                                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]'
                                      : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                                  }`}
                                >
                                  <p className="font-display text-xl font-semibold text-[#FAF8F5]">
                                    {pkg.name}
                                  </p>
                                  <p className="text-xs text-[#D4AF37] mt-1">
                                    {formatNaira(pkg.basePriceNgn)} +{' '}
                                    {formatNaira(pkg.pricePerGuestNgn)}/guest
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-3">
                            Optional Add-ons
                          </label>
                          <div className="space-y-2.5">
                            {addons.map((addon) => {
                              const checked = addonIds.includes(addon.id);
                              return (
                                <button
                                  type="button"
                                  key={addon.id}
                                  onClick={() => toggleAddon(addon.id)}
                                  className={`w-full p-4 rounded-2xl text-left flex items-center justify-between gap-4 transition-all cursor-pointer border ${
                                    checked
                                      ? 'bg-[#D4AF37]/12 border-[#D4AF37]/60'
                                      : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                                  }`}
                                >
                                  <div>
                                    <p className="text-sm font-medium text-[#FAF8F5]">
                                      {addon.name}
                                    </p>
                                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                                      {addon.description}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-3 shrink-0">
                                    <span className="text-sm font-semibold text-[#F3E5AB]">
                                      +{formatNaira(addon.priceNgn)}
                                    </span>
                                    <span
                                      className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                                        checked
                                          ? 'bg-[#D4AF37] border-[#D4AF37] text-[#09090B]'
                                          : 'border-white/25'
                                      }`}
                                    >
                                      {checked && <Check className="w-3.5 h-3.5" />}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            placeholder="e.g., Chisom Okafor"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                              Email Address
                            </label>
                            <input
                              type="email"
                              placeholder="you@example.com"
                              value={clientEmail}
                              onChange={(e) => setClientEmail(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                              Phone / WhatsApp (+234)
                            </label>
                            <input
                              type="tel"
                              placeholder="+234 809 000 0000"
                              value={clientPhone}
                              onChange={(e) => setClientPhone(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                            Flavor Preferences or Notes (Optional)
                          </label>
                          <textarea
                            rows={3}
                            placeholder="Extra ginger in Tigernut, unsweetened Greek yogurt, event color theme..."
                            value={specialRequests}
                            onChange={(e) => setSpecialRequests(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-[#09090B]/70 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className="px-5 py-2.5 rounded-full border border-white/15 text-sm text-[#E7E2D8] hover:bg-white/5 flex items-center gap-2 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 3 ? (
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={handleNext}
                        className="px-7 py-3 rounded-full gold-shimmer-bg text-[#09090B] text-sm font-semibold flex items-center gap-2 cursor-pointer shadow-lg shadow-[#D4AF37]/20"
                      >
                        Continue <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    ) : (
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        disabled={submitting}
                        type="submit"
                        className="px-7 py-3 rounded-full gold-shimmer-bg text-[#09090B] text-sm font-semibold flex items-center gap-2 cursor-pointer shadow-lg shadow-[#D4AF37]/20 disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" /> Confirm Booking Request
                          </>
                        )}
                      </motion.button>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Live Quote Summary Sidebar */}
          <div className="lg:col-span-4 rounded-3xl glass-panel-subtle p-6 sm:p-7 sticky top-28 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                Live Quote (NGN)
              </span>
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">Package</span>
                <span className="text-[#FAF8F5] font-medium">{currentPkg.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">Base Setup</span>
                <span className="text-[#FAF8F5]">{formatNaira(currentPkg.basePriceNgn)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">
                  Guests ({guestCount} × {formatNaira(currentPkg.pricePerGuestNgn)})
                </span>
                <span className="text-[#FAF8F5]">
                  {formatNaira(guestCount * currentPkg.pricePerGuestNgn)}
                </span>
              </div>

              {addonIds.length > 0 && (
                <div className="pt-2 border-t border-white/10 space-y-2">
                  <p className="text-xs uppercase tracking-wider text-[#A1A1AA]">Add-ons</p>
                  {addonIds.map((id) => {
                    const addon = addons.find((a) => a.id === id);
                    if (!addon) return null;
                    return (
                      <div key={id} className="flex justify-between text-xs">
                        <span className="text-[#E7E2D8]">{addon.name}</span>
                        <span className="text-[#F3E5AB]">+{formatNaira(addon.priceNgn)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Estimated Total
                </span>
                <motion.span
                  key={liveEstimate}
                  initial={{ scale: 1.06, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-display text-3xl sm:text-4xl font-semibold gold-gradient-text"
                >
                  {formatNaira(liveEstimate)}
                </motion.span>
              </div>
              <p className="text-[11px] text-[#71717A] mt-2">
                No payment required today. Bank transfer / Paystack invoice sent upon confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
