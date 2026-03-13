import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Mail, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StylistProps {
  onBookClick: () => void;
}

export function Stylist({ onBookClick }: StylistProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const socials = socialsRef.current;

    if (!section || !image || !text || !socials) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(image,
          { x: '-60vw', opacity: 0, scale: 1.04 },
          { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
          0
        )
        .fromTo(text.children,
          { x: '22vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' },
          0.05
        )
        .fromTo(socials.children,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
          0.18
        );

      // EXIT (70-100%)
      scrollTl
        .to(image,
          { x: '-14vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(text.children,
          { x: '14vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .to(socials.children,
          { y: 10, opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-light z-[70] flex items-center"
    >
      {/* Left Portrait Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[12vh] w-[44vw] h-[76vh] card-luxury"
      >
        <img
          src="/images/stylist_portrait.jpg"
          alt="Alex - Lead Stylist"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Block */}
      <div
        ref={textRef}
        className="absolute left-[56vw] top-[22vh] w-[36vw]"
      >
        <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
          Meet your stylist.
        </h2>
        <div className="w-[72px] h-[1px] bg-gold mb-6" />
        <p className="font-body text-lg text-foreground/60 leading-relaxed mb-8">
          With 12 years behind the chair, I focus on low-maintenance color and cuts that grow out beautifully.
        </p>
        <p className="font-body text-foreground/50 leading-relaxed mb-8">
          Every appointment starts with a conversation. I want to understand your lifestyle, your hair goals, and what "easy" means to you.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button onClick={onBookClick} className="btn-primary flex items-center gap-2">
            Book with Alex
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="px-6 py-3 border border-border rounded-full font-label text-sm uppercase tracking-[0.14em] text-foreground hover:border-gold hover:text-gold transition-all">
            Ask a question
          </button>
        </div>

        {/* Social Links */}
        <div ref={socialsRef} className="flex gap-4">
          <a
            href="#"
            className="w-10 h-10 bg-cream rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors group"
          >
            <Instagram className="w-4 h-4 text-foreground/50 group-hover:text-gold transition-colors" />
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-cream rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors group"
          >
            <Mail className="w-4 h-4 text-foreground/50 group-hover:text-gold transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
}
