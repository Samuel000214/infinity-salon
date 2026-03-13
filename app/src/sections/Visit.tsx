import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone, Mail, ArrowRight, Send } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

export function Visit() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;

    if (!section || !left || !right) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(left,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: left,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(right,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: right,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsContactOpen(false);
      setIsSent(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="visit"
      className="bg-light py-24 lg:py-32 z-[100] relative"
    >
      <div className="px-6 lg:px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Contact Info */}
          <div ref={leftRef}>
            <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
              Come say hello.
            </h2>
            <div className="w-[72px] h-[1px] bg-gold mb-8" />

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-1">Address</p>
                  <p className="font-body text-foreground">Gingoog</p>
                  <p className="font-body text-foreground">Philippines</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-1">Hours</p>
                  <p className="font-body text-foreground">Tue–Fri: 9am–7pm</p>
                  <p className="font-body text-foreground">Sat: 9am–5pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-1">Phone</p>
                  <p className="font-body text-foreground">0995 862 6598</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-1">Email</p>
                  <p className="font-body text-foreground">hello@infinitysalon.ph</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2"
              >
                Get directions
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsContactOpen(true)}
                className="px-6 py-3 border border-border rounded-full font-label text-sm uppercase tracking-[0.14em] text-foreground hover:border-gold hover:text-gold transition-all flex items-center justify-center gap-2"
              >
                Send a message
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right - Map */}
          <div ref={rightRef} className="relative">
            <div className="aspect-[4/3] bg-white rounded-2xl border border-border overflow-hidden">
              {/* Static map representation */}
              <div className="w-full h-full bg-cream flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-30">
                  <svg className="w-full h-full" viewBox="0 0 400 300">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(184,149,106,0.3)" strokeWidth="0.5"/>
                    </pattern>
                    <rect width="400" height="300" fill="url(#grid)" />
                    {/* Streets */}
                    <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(0,0,0,0.08)" strokeWidth="8" />
                    <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(0,0,0,0.08)" strokeWidth="6" />
                    <line x1="100" y1="0" x2="100" y2="300" stroke="rgba(0,0,0,0.04)" strokeWidth="4" />
                    <line x1="300" y1="0" x2="300" y2="300" stroke="rgba(0,0,0,0.04)" strokeWidth="4" />
                  </svg>
                </div>
                {/* Location pin */}
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                    <MapPin className="w-8 h-8 text-gold" />
                  </div>
                  <p className="font-label text-sm uppercase tracking-[0.14em] text-foreground">Beyond Infinity</p>
                  <p className="text-xs text-foreground/50 mt-1">Gingoog, Philippines</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Dialog */}
      <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
        <DialogContent className="bg-white border border-border max-w-md p-6">
          {isSent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">Message Sent!</h3>
              <p className="text-foreground/60">We'll get back to you soon.</p>
            </div>
          ) : (
            <>
              <h3 className="font-display text-xl text-foreground mb-6">Send us a message</h3>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                    Name
                  </Label>
                  <Input
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your name"
                    className="bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold"
                  />
                </div>
                <div>
                  <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                    Email
                  </Label>
                  <Input
                    required
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="your@email.com"
                    className="bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold"
                  />
                </div>
                <div>
                  <Label className="font-label text-xs uppercase tracking-wide text-foreground/50 mb-2 block">
                    Message
                  </Label>
                  <Textarea
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="How can we help?"
                    className="bg-cream border-border text-foreground placeholder:text-foreground/30 focus:border-gold min-h-[120px]"
                  />
                </div>
                <Button type="submit" className="btn-primary w-full">
                  Send Message
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
