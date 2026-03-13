import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scissors, Palette, Droplets, Wind, Layers, Crown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 'precision-cut',
    name: 'Precision Cut',
    description: 'Shape tailored to your features and lifestyle.',
    icon: Scissors,
  },
  {
    id: 'lived-in-color',
    name: 'Lived-In Color',
    description: 'Balayage, gloss, and root melts.',
    icon: Palette,
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments',
    description: 'Bond repair, hydration, scalp care.',
    icon: Droplets,
  },
  {
    id: 'styling-finish',
    name: 'Styling & Finish',
    description: 'Blowouts, waves, event styling.',
    icon: Wind,
  },
  {
    id: 'extensions',
    name: 'Extensions',
    description: 'Volume, length, natural blend.',
    icon: Layers,
  },
  {
    id: 'bridal-events',
    name: 'Bridal & Events',
    description: 'Trials, on-site styling, timelines.',
    icon: Crown,
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(header,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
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

      const cardElements = cards.querySelectorAll('.service-card');
      gsap.fromTo(cardElements,
        { y: 60, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards,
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
      id="services"
      className="bg-light py-24 lg:py-32 z-30 relative"
    >
      <div className="px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
            What we do best.
          </h2>
          <p className="font-body text-lg text-foreground/60 max-w-xl leading-relaxed">
            Cuts that grow out beautifully. Color that feels like you. Treatments that repair while you relax.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="service-card group p-6 bg-white rounded-2xl border border-border hover:border-gold/40 hover:shadow-luxury transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-label text-sm uppercase tracking-[0.14em] text-foreground mb-2 group-hover:text-gold transition-colors">
                  {service.name}
                </h3>
                <p className="font-body text-sm text-foreground/50 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
