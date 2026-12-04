import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  X,
  Trash2,
  Users,
  MapPin,
  Mail,
  Phone,
  ArrowLeft,
} from 'lucide-react';
import { Booking, BookingStatus } from '../types/booking';
import { ADDONS, EVENT_TYPES, PACKAGES } from '../data/catalog';
import {
  calculateEstimate,
  formatCurrency,
  generateBookingReference,
} from '../utils/pricing';

interface AdminDashboardProps {
  bookings: Booking[];
  onUpdateStatus: (id: string, status: BookingStatus) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDeleteBooking: (id: string) => void;
  onCreateBooking: (booking: Booking) => void;
  onBackToWebsite: () => void;
}

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  confirmed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  completed: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  cancelled: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

const FILTERS: ('all' | BookingStatus)[] = [
  'all',
  'pending',
  'confirmed',
  'completed',
  'cancelled',
];

export function AdminDashboard({
  bookings,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteBooking,
  onCreateBooking,
  onBackToWebsite,
}: AdminDashboardProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);

  // Manual booking modal state
  const [mName, setMName] = useState('');
  const [mEmail, setMEmail] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mType, setMType] = useState(EVENT_TYPES[0]);
  const [mDate, setMDate] = useState('2026-12-30');
  const [mTime, setMTime] = useState('19:00');
  const [mVenue, setMVenue] = useState('');
  const [mGuests, setMGuests] = useState(100);
  const [mPkgId, setMPkgId] = useState('signature');

  const selectedBooking = bookings.find((b) => b.id === selectedId) ?? null;

  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      b.clientName.toLowerCase().includes(q) ||
      b.reference.toLowerCase().includes(q) ||
      b.eventType.toLowerCase().includes(q) ||
      b.venue.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const confirmedRevenue = bookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalEstimate, 0);
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;

  const handleManualCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mName.trim() || !mVenue.trim()) return;
    const pkg = PACKAGES.find((p) => p.id === mPkgId) ?? PACKAGES[1];
    const newBk: Booking = {
      id: `bk-${Date.now()}`,
      reference: generateBookingReference(),
      clientName: mName.trim(),
      clientEmail: mEmail.trim() || 'concierge@sipfinityandmore.com',
      clientPhone: mPhone.trim() || '+234 800 000 0000',
      eventType: mType,
      eventDate: mDate,
      eventTime: mTime,
      venue: mVenue.trim(),
      guestCount: mGuests,
      packageId: pkg.id,
      packageName: pkg.name,
      addonIds: [],
      totalEstimate: calculateEstimate(pkg.id, mGuests, []),
      status: 'confirmed',
      internalNotes: 'Logged manually via Admin Portal.',
      createdAt: new Date().toISOString(),
    };
    onCreateBooking(newBk);
    setShowNewModal(false);
    setMName('');
    setMEmail('');
    setMPhone('');
    setMVenue('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <button
            onClick={onBackToWebsite}
            className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Public Website
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F5]">
            Booking Management <span className="gold-gradient-text">Portal</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
            Real-time event pipeline synced with your website booking wizard.
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowNewModal(true)}
          className="px-5 py-3 rounded-full gold-shimmer-bg text-[#09090B] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> New Manual Booking
        </motion.button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: 'Total Bookings',
            value: bookings.length,
            icon: Calendar,
            accent: 'text-[#F3E5AB]',
          },
          {
            label: 'Confirmed Revenue',
            value: formatCurrency(confirmedRevenue),
            icon: DollarSign,
            accent: 'text-emerald-400',
          },
          {
            label: 'Pending Requests',
            value: pendingCount,
            icon: Clock,
            accent: 'text-amber-300',
          },
          {
            label: 'Confirmed Events',
            value: confirmedCount,
            icon: CheckCircle2,
            accent: 'text-sky-300',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl glass-panel-subtle p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-[#A1A1AA]">{kpi.label}</span>
                <Icon className={`w-4 h-4 ${kpi.accent}`} />
              </div>
              <p className={`font-display text-2xl sm:text-3xl font-semibold ${kpi.accent}`}>
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, reference, venue..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = statusFilter === f;
            return (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium capitalize cursor-pointer transition-colors ${
                  active ? 'text-[#09090B]' : 'text-[#A1A1AA] hover:text-[#FAF8F5]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="adminFilterPill"
                    className="absolute inset-0 rounded-full gold-shimmer-bg"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block rounded-2xl glass-panel-subtle overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-[#A1A1AA] bg-white/[0.02]">
              <th className="py-3.5 px-5">Reference &amp; Client</th>
              <th className="py-3.5 px-5">Event &amp; Date</th>
              <th className="py-3.5 px-5">Package</th>
              <th className="py-3.5 px-5">Estimate</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {filtered.map((b) => (
              <tr
                key={b.id}
                onClick={() => setSelectedId(b.id)}
                className="hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <td className="py-4 px-5">
                  <p className="font-medium text-[#FAF8F5]">{b.clientName}</p>
                  <p className="text-xs font-mono text-[#D4AF37]">{b.reference}</p>
                </td>
                <td className="py-4 px-5">
                  <p className="text-[#E7E2D8]">{b.eventType}</p>
                  <p className="text-xs text-[#A1A1AA]">
                    {b.eventDate} · {b.guestCount} guests
                  </p>
                </td>
                <td className="py-4 px-5 text-[#E7E2D8]">{b.packageName}</td>
                <td className="py-4 px-5 font-semibold text-[#F3E5AB]">
                  {formatCurrency(b.totalEstimate)}
                </td>
                <td className="py-4 px-5">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium capitalize border ${STATUS_STYLES[b.status]}`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="py-4 px-5 text-right">
                  <span className="text-xs text-[#D4AF37] hover:underline">Manage →</span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-[#A1A1AA]">
                  No bookings match your current filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-3 md:hidden">
        {filtered.map((b) => (
          <motion.div
            key={b.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedId(b.id)}
            className="rounded-2xl glass-panel-subtle p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-[#FAF8F5]">{b.clientName}</p>
                <p className="text-xs font-mono text-[#D4AF37]">{b.reference}</p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium capitalize border ${STATUS_STYLES[b.status]}`}
              >
                {b.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
              <span>
                {b.eventType} · {b.eventDate}
              </span>
              <span className="text-sm font-semibold text-[#F3E5AB]">
                {formatCurrency(b.totalEstimate)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Booking Detail Drawer / Bottom Sheet */}
      <AnimatePresence>
        {selectedBooking && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md z-50 bg-[#121216] border-l border-[#D4AF37]/20 p-6 overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-[#D4AF37]">
                    {selectedBooking.reference}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
                    {selectedBooking.clientName}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedId(null)}
                  className="p-2 rounded-full bg-white/5 text-[#A1A1AA] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                {/* Status Switcher */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                    Update Status
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['pending', 'confirmed', 'completed', 'cancelled'] as BookingStatus[]).map(
                      (st) => (
                        <button
                          key={st}
                          onClick={() => onUpdateStatus(selectedBooking.id, st)}
                          className={`py-2 px-3 rounded-xl text-xs font-medium capitalize border transition-all cursor-pointer ${
                            selectedBooking.status === st
                              ? STATUS_STYLES[st]
                              : 'bg-white/[0.02] border-white/10 text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Event Details */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5 text-sm">
                  <p className="flex items-center gap-2 text-[#E7E2D8]">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" />
                    {selectedBooking.eventDate} at {selectedBooking.eventTime}
                  </p>
                  <p className="flex items-center gap-2 text-[#E7E2D8]">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                    {selectedBooking.venue}
                  </p>
                  <p className="flex items-center gap-2 text-[#E7E2D8]">
                    <Users className="w-4 h-4 text-[#D4AF37]" />
                    {selectedBooking.guestCount} Guests · {selectedBooking.packageName}
                  </p>
                  <p className="flex items-center gap-2 text-[#A1A1AA] text-xs">
                    <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {selectedBooking.clientEmail}
                  </p>
                  <p className="flex items-center gap-2 text-[#A1A1AA] text-xs">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {selectedBooking.clientPhone}
                  </p>
                </div>

                {selectedBooking.addonIds.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                      Selected Add-ons
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedBooking.addonIds.map((id) => {
                        const addon = ADDONS.find((a) => a.id === id);
                        return (
                          <span
                            key={id}
                            className="px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-xs text-[#F3E5AB]"
                          >
                            {addon?.name ?? id}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectedBooking.specialRequests && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Client Requests
                    </p>
                    <p className="text-sm text-[#E7E2D8] bg-white/[0.02] p-3 rounded-xl border border-white/10">
                      {selectedBooking.specialRequests}
                    </p>
                  </div>
                )}

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Internal Staff Notes
                  </label>
                  <textarea
                    rows={3}
                    value={selectedBooking.internalNotes ?? ''}
                    onChange={(e) => onUpdateNotes(selectedBooking.id, e.target.value)}
                    placeholder="Deposit status, tasting notes, staffing..."
                    className="w-full p-3 rounded-xl bg-[#09090B]/80 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-sm text-[#FAF8F5]"
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Total Estimate</p>
                    <p className="font-display text-2xl font-semibold gold-gradient-text">
                      {formatCurrency(selectedBooking.totalEstimate)}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onDeleteBooking(selectedBooking.id);
                      setSelectedId(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-1.5 hover:bg-rose-500/20 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* New Manual Booking Modal */}
      <AnimatePresence>
        {showNewModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewModal(false)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-lg mx-auto z-50 rounded-3xl bg-[#121216] border border-[#D4AF37]/25 p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-2xl font-semibold text-[#FAF8F5]">
                  Add Manual Booking
                </h3>
                <button
                  onClick={() => setShowNewModal(false)}
                  className="p-2 rounded-full bg-white/5 text-[#A1A1AA] cursor-pointer"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleManualCreate} className="space-y-4 text-sm">
                <input
                  required
                  placeholder="Client Name"
                  value={mName}
                  onChange={(e) => setMName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Email"
                    value={mEmail}
                    onChange={(e) => setMEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  />
                  <input
                    placeholder="Phone"
                    value={mPhone}
                    onChange={(e) => setMPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={mType}
                    onChange={(e) => setMType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <select
                    value={mPkgId}
                    onChange={(e) => setMPkgId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  >
                    {PACKAGES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={mDate}
                    onChange={(e) => setMDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  />
                  <input
                    type="time"
                    value={mTime}
                    onChange={(e) => setMTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    required
                    placeholder="Venue"
                    value={mVenue}
                    onChange={(e) => setMVenue(e.target.value)}
                    className="col-span-2 px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  />
                  <input
                    type="number"
                    min={10}
                    value={mGuests}
                    onChange={(e) => setMGuests(Number(e.target.value))}
                    placeholder="Guests"
                    className="px-3 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-[#FAF8F5]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full gold-shimmer-bg text-[#09090B] font-semibold cursor-pointer"
                >
                  Save Confirmed Booking
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
