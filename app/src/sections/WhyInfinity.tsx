import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Leaf, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    id: 'consultation',
    title: 'Consultation-first',
    description: 'We listen, then design a plan that fits your routine.',
    icon: MessageCircle,
  },
  {
    id: 'clean-products',
    title: 'Clean products',
    description: 'High-performance color and care, responsibly chosen.',
    icon: Leaf,
  },
  {
    id: 'relaxed-pace',
    title: 'Relaxed pace',
    description: 'Enough time to do it right—without the rush.',
    icon: Clock,
  },
];

export function WhyInfinity() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const pillarsEl = pillarsRef.current;

    if (!section || !header || !pillarsEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(header,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      const pillarElements = pillarsEl.querySelectorAll('.pillar');
      gsap.fromTo(pillarElements,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pillarsEl,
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
      className="bg-cream py-24 lg:py-32 z-50 relative"
    >
      <div className="px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
            The details matter.
          </h2>
          <div className="w-[72px] h-[1px] bg-gold mx-auto" />
        </div>

        {/* Pillars */}
        <div
          ref={pillarsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="pillar text-center"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-label text-sm uppercase tracking-[0.14em] text-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-foreground/50 leading-relaxed max-w-xs mx-auto">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
