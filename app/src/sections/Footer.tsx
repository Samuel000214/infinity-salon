import { Instagram, Mail, User } from 'lucide-react';

interface FooterProps {
  onDashboardClick: () => void;
}

export function Footer({ onDashboardClick }: FooterProps) {
  return (
    <footer className="bg-white z-[120] relative border-t border-border">
      <div className="px-6 lg:px-[6vw] py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Brand */}
          <div>
            <h3 className="font-label text-2xl uppercase tracking-[0.14em] text-foreground mb-4">
              Beyond Infinity
            </h3>
            <p className="font-body text-foreground/50 leading-relaxed mb-6">
              Hair and beauty salon<br />
              Beauty, cosmetic & personal care
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-cream rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors group"
              >
                <Instagram className="w-4 h-4 text-foreground/50 group-hover:text-gold transition-colors" />
              </a>
              <a
                href="mailto:hello@infinitysalon.ph"
                className="w-10 h-10 bg-cream rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors group"
              >
                <Mail className="w-4 h-4 text-foreground/50 group-hover:text-gold transition-colors" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => document.getElementById('featured-work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-body text-foreground/70 hover:text-gold transition-colors"
                >
                  Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-body text-foreground/70 hover:text-gold transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-body text-foreground/70 hover:text-gold transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-body text-foreground/70 hover:text-gold transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-body text-foreground/70 hover:text-gold transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="font-body text-foreground/70 hover:text-gold transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="font-body text-foreground/70 hover:text-gold transition-colors">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border px-6 lg:px-[6vw] py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-foreground/40">
            © Beyond Infinity Salon. All rights reserved.
          </p>
          <button
            onClick={onDashboardClick}
            className="flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] text-foreground/30 hover:text-foreground/60 transition-colors"
          >
            <User className="w-4 h-4" />
            Staff Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
