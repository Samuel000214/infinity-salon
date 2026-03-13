import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pricingItems = [
  { name: 'Cut & Style', price: 'from ₱250', duration: '60 min' },
  { name: 'Root Tint', price: 'from ₱800', duration: '90 min' },
  { name: 'Balayage + Toner', price: 'from ₱2,500', duration: '180 min' },
  { name: 'Treatment Add-on', price: 'from ₱500', duration: '30 min' },
  { name: 'Blowout', price: 'from ₱300', duration: '45 min' },
  { name: 'Bridal & Events', price: 'from ₱3,000', duration: 'Varies' },
];

interface PricingProps {
  onBookClick: () => void;
}

export function Pricing({ onBookClick }: PricingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const list = listRef.current;

    if (!section || !intro || !list) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(intro,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: intro,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      const rows = list.querySelectorAll('.pricing-row');
      gsap.fromTo(rows,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: list,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="bg-light py-24 lg:py-32 z-[80] relative"
    >
      <div className="px-6 lg:px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Intro */}
          <div ref={introRef} className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
              Simple, transparent pricing.
            </h2>
            <div className="w-[72px] h-[1px] bg-gold mb-6" />
            <p className="font-body text-lg text-foreground/60 leading-relaxed mb-8">
              No surprise add-ons. If your service needs extra time, we'll confirm before we begin.
            </p>
            <button onClick={onBookClick} className="btn-primary flex items-center gap-2">
              Book a consultation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Pricing List */}
          <div ref={listRef} className="space-y-1">
            {pricingItems.map((item, index) => (
              <div
                key={index}
                className="pricing-row group p-5 bg-white rounded-xl border border-border hover:border-gold/40 hover:shadow-soft transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-label text-sm uppercase tracking-[0.14em] text-foreground group-hover:text-gold transition-colors mb-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-foreground/40">{item.duration}</p>
                  </div>
                  <span className="font-label text-gold">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
