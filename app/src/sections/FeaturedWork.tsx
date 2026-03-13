import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const caption = captionRef.current;

    if (!section || !image || !text || !caption) return;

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
          { x: '60vw', opacity: 0, scale: 1.04 },
          { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
          0
        )
        .fromTo(text.children,
          { x: '-18vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' },
          0.05
        )
        .fromTo(caption,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.18
        );

      // EXIT (70-100%)
      scrollTl
        .to(image,
          { x: '-22vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(text.children,
          { x: '-10vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .to(caption,
          { y: 10, opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="featured-work"
      className="section-pinned bg-light z-40 flex items-center"
    >
      {/* Left Text Panel */}
      <div
        ref={textRef}
        className="absolute left-[6vw] top-[18vh] w-[30vw]"
      >
        <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
          Featured Work
        </h2>
        <div className="w-[72px] h-[1px] bg-gold mb-6" />
        <p className="font-body text-lg text-foreground/60 leading-relaxed mb-8">
          A few recent transformations—clean lines, soft color, and healthy finish.
        </p>
        <button className="flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] text-gold hover:text-gold-dark transition-colors group">
          Open the full portfolio
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Right Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[42vw] top-[12vh] w-[52vw] h-[76vh] card-luxury"
      >
        <img
          src="/images/portfolio_color_cut.jpg"
          alt="Featured Work"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Caption */}
      <p
        ref={captionRef}
        className="absolute left-[42vw] top-[90vh] font-label text-xs uppercase tracking-[0.14em] text-foreground/40"
      >
        Color + Cut · Beyond Infinity
      </p>
    </section>
  );
}
