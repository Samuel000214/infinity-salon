import { useState, useEffect } from 'react';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface NavigationProps {
  onBookClick: () => void;
  onLoginClick: () => void;
  user: ReturnType<typeof useAuth>['user'];
}

export function Navigation({ onBookClick, onLoginClick, user }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Work', id: 'featured-work' },
    { label: 'Services', id: 'services' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Contact', id: 'visit' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md py-4 shadow-soft'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group"
          >
            <img src="/images/INFINITY BEYOND.png" alt="Beyond Infinity" className="h-12 w-auto object-contain" />
            <span className="font-label text-lg uppercase tracking-[0.14em] font-semibold text-foreground group-hover:text-gold transition-colors">
              Beyond Infinity
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-label text-xs uppercase tracking-[0.14em] text-foreground/60 hover:text-gold transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-cream rounded-full">
                  <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-gold" />
                  </div>
                  <span className="font-label text-sm text-foreground">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 hover:bg-cream rounded-full transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4 text-foreground/50" />
                </button>
              </div>
            ) : (
              <button onClick={onLoginClick} className="font-label text-xs uppercase tracking-[0.14em] text-foreground/60 hover:text-gold transition-colors">
                Sign In
              </button>
            )}
            <button onClick={onBookClick} className="btn-primary">
              Book
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/98 backdrop-blur-lg md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-label text-lg uppercase tracking-[0.14em] text-foreground hover:text-gold transition-colors"
              >
                {link.label}
              </button>
            ))}
            
            {user ? (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-cream rounded-full">
                  <User className="w-4 h-4 text-gold" />
                  <span className="font-label text-sm">{user.name}</span>
                </div>
                <button onClick={logout} className="text-red-500 font-label text-sm">
                  Sign Out
                </button>
              </div>
            ) : (
              <button onClick={onLoginClick} className="font-label text-lg uppercase tracking-[0.14em] text-foreground hover:text-gold transition-colors">
                Sign In
              </button>
            )}
            
            <button onClick={onBookClick} className="btn-primary mt-4">
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </>
  );
}
