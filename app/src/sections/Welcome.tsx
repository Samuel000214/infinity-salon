import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Welcome() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const label = labelRef.current;

    if (!section || !bg || !headline || !body || !label) return;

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
        .fromTo(bg,
          { scale: 1.06, opacity: 0.9 },
          { scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(label,
          { y: -30, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.05
        )
        .fromTo(headline,
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.08
        )
        .fromTo(body,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.15
        );

      // EXIT (70-100%)
      scrollTl
        .to(headline,
          { y: '-12vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(body,
          { y: '-6vh', opacity: 0, ease: 'power2.in' },
          0.72
        )
        .to(label,
          { y: -20, opacity: 0, ease: 'power2.in' },
          0.75
        )
        .to(bg,
          { scale: 1.03, opacity: 0.85, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-20 flex items-center justify-center"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cream"
        style={{
          backgroundImage: 'url(/images/welcome_background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-cream/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p
          ref={labelRef}
          className="font-label text-xs uppercase tracking-[0.14em] text-foreground/50 mb-8"
        >
          Welcome
        </p>
        <h2
          ref={headlineRef}
          className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-8"
        >
          Great hair changes everything.
        </h2>
        <p
          ref={bodyRef}
          className="font-body text-lg text-foreground/60 leading-relaxed max-w-xl mx-auto"
        >
          We combine technique with intuition—so every cut, color, and treatment feels effortless.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-label text-xs uppercase tracking-[0.14em] text-foreground/40">
          Scroll to explore
        </span>
        <ChevronDown className="w-5 h-5 text-foreground/40 animate-bounce" />
      </div>
    </section>
  );
}
