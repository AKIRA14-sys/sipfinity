import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesAndMenu } from './components/ServicesAndMenu';
import { PackagesSection } from './components/PackagesSection';
import { BookingWizard } from './components/BookingWizard';
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter';
import { AdminDashboard } from './components/AdminDashboard';
import { INITIAL_BOOKINGS } from './data/catalog';
import { Booking, BookingStatus } from './types/booking';

const STORAGE_KEY = 'sipfinity_bookings_v1';

export default function App() {
  const [activeView, setActiveView] = useState<'website' | 'admin'>('website');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('signature');
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial bookings
    }
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const handleCreateBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const handleUpdateNotes = (id: string, internalNotes: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, internalNotes } : b))
    );
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const pendingCount = bookings.filter((b) => b.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAF8F5]">
      <Navbar
        activeView={activeView}
        onSwitchView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        pendingCount={pendingCount}
      />

      <AnimatePresence mode="wait">
        {activeView === 'website' ? (
          <motion.main
            key="website"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Hero />
            <ServicesAndMenu />
            <PackagesSection
              selectedPackageId={selectedPackageId}
              onSelectPackage={setSelectedPackageId}
            />
            <BookingWizard
              selectedPackageId={selectedPackageId}
              onSelectPackage={setSelectedPackageId}
              onCreateBooking={handleCreateBooking}
              onOpenAdmin={() => {
                setActiveView('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <TestimonialsAndFooter />
          </motion.main>
        ) : (
          <motion.div
            key="admin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <AdminDashboard
              bookings={bookings}
              onUpdateStatus={handleUpdateStatus}
              onUpdateNotes={handleUpdateNotes}
              onDeleteBooking={handleDeleteBooking}
              onCreateBooking={handleCreateBooking}
              onBackToWebsite={() => {
                setActiveView('website');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
