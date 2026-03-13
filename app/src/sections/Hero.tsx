import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const cta = ctaRef.current;

    if (!section || !image || !text || !cta) return;

    const ctx = gsap.context(() => {
      const loadTl = gsap.timeline();
      
      loadTl
        .fromTo(image, 
          { x: '-60vw', opacity: 0, scale: 0.98 },
          { x: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
        )
        .fromTo(text.children,
          { x: '18vw', opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08 },
          '-=0.6'
        )
        .fromTo(cta,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
          '-=0.3'
        );

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set(image, { x: 0, opacity: 1, scale: 1 });
            gsap.set(text.children, { x: 0, opacity: 1 });
            gsap.set(cta, { y: 0, opacity: 1 });
          }
        }
      });

      scrollTl
        .fromTo(image,
          { x: 0, opacity: 1 },
          { x: '-35vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(text.children,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .fromTo(cta,
          { y: 0, opacity: 1 },
          { y: 18, opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-light flex items-center z-10"
    >
      {/* Left Photo Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[40vw] h-[72vh] card-luxury"
      >
        <img
          src="/images/hero_salon_portrait.jpg"
          alt="Beyond Infinity Salon"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Block */}
      <div
        ref={textRef}
        className="absolute left-[54vw] top-[22vh] w-[38vw]"
      >
        <p className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-6">
          Hair &amp; Beauty Salon | Gingoog
        </p>
        <h1 className="font-display text-[clamp(40px,4.5vw,64px)] leading-[1.0] tracking-[-0.01em] text-foreground mb-6">
          Beyond Infinity
        </h1>
        <div className="w-[72px] h-[1px] bg-gold mb-6" />

      </div>

      {/* CTA */}
      <div
        ref={ctaRef}
        className="absolute left-[54vw] top-[60vh]"
      >
        <button onClick={onBookClick} className="btn-primary mb-4 flex items-center gap-2">
          Book Appointment
          <ArrowRight className="w-4 h-4" />
        </button>
        <button 
          onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          className="block font-label text-xs uppercase tracking-[0.14em] text-foreground/50 hover:text-gold transition-colors"
        >
          View Services
        </button>
      </div>
    </section>
  );
}
