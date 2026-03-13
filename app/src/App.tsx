import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './index.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { BookingModal } from './components/BookingModal';
import { LoginModal } from './components/LoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ArtistDashboard } from './components/ArtistDashboard';
import { Hero } from './sections/Hero';
import { Welcome } from './sections/Welcome';
import { Services } from './sections/Services';
import { FeaturedWork } from './sections/FeaturedWork';
import { WhyInfinity } from './sections/WhyInfinity';
import { Experience } from './sections/Experience';
import { Stylist } from './sections/Stylist';
import { Pricing } from './sections/Pricing';
import { Testimonials } from './sections/Testimonials';
import { Visit } from './sections/Visit';
import { BookingCTA } from './sections/BookingCTA';
import { Footer } from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isArtistOpen, setIsArtistOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Initialize ScrollTrigger
    ScrollTrigger.refresh();

    // Global snap configuration for pinned sections
    const setupGlobalSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    };

    const timer = setTimeout(setupGlobalSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  // Handle dashboard access based on user role
  const handleDashboardClick = () => {
    if (!user) {
      setIsLoginOpen(true);
    } else if (user.role === 'admin') {
      setIsAdminOpen(true);
    } else if (user.role === 'artist') {
      setIsArtistOpen(true);
    }
  };

  return (
    <div className="relative bg-light min-h-screen">
      {/* Navigation */}
      <Navigation 
        onBookClick={() => setIsBookingOpen(true)} 
        onLoginClick={() => setIsLoginOpen(true)}
        user={user}
      />

      {/* Main Content */}
      <main className="relative">
        <Hero onBookClick={() => setIsBookingOpen(true)} />
        <Welcome />
        <Services />
        <FeaturedWork />
        <WhyInfinity />
        <Experience />
        <Stylist onBookClick={() => setIsBookingOpen(true)} />
        <Pricing onBookClick={() => setIsBookingOpen(true)} />
        <Testimonials />
        <Visit />
        <BookingCTA onBookClick={() => setIsBookingOpen(true)} />
        <Footer onDashboardClick={handleDashboardClick} />
      </main>

      {/* Modals */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <AdminDashboard isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
      <ArtistDashboard isOpen={isArtistOpen} onClose={() => setIsArtistOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
