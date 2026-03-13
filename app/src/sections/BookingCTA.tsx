import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BookingCTAProps {
  onBookClick: () => void;
}

export function BookingCTA({ onBookClick }: BookingCTAProps) {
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
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(image,
          { x: '-60vw', opacity: 0, scale: 1.03 },
          { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
          0
        )
        .fromTo(text.children,
          { x: '18vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' },
          0.05
        )
        .fromTo(cta,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.18
        );

      // EXIT (70-100%)
      scrollTl
        .to(image,
          { opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(text.children,
          { y: -20, opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .to(cta,
          { y: -15, opacity: 0, ease: 'power2.in' },
          0.72
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-cream z-[110] flex items-center"
    >
      {/* Left Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[40vw] h-[72vh] card-luxury"
      >
        <img
          src="/images/booking_cta_portrait.jpg"
          alt="Book Your Appointment"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Block */}
      <div
        ref={textRef}
        className="absolute left-[54vw] top-[26vh] w-[38vw]"
      >
        <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
          Ready when you are.
        </h2>
        <div className="w-[72px] h-[1px] bg-gold mb-6" />
        <p className="font-body text-lg text-foreground/60 leading-relaxed mb-10">
          Pick a time that works. We'll confirm within minutes.
        </p>
      </div>

      {/* CTA */}
      <div
        ref={ctaRef}
        className="absolute left-[54vw] top-[58vh]"
      >
        <button onClick={onBookClick} className="btn-primary mb-4 flex items-center gap-2">
          Book Appointment
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href="mailto:hello@infinitysalon.ph"
          className="flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] text-foreground/50 hover:text-gold transition-colors"
        >
          <Mail className="w-4 h-4" />
          Or email us
        </a>
      </div>
    </section>
  );
}
