import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MessageSquare, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    text: 'Book online in under 60 seconds.',
    icon: Calendar,
  },
  {
    id: 2,
    text: 'Arrive to a consultation and a plan.',
    icon: MessageSquare,
  },
  {
    id: 3,
    text: 'Leave with hair that feels like you.',
    icon: Heart,
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const stepsEl = stepsRef.current;

    if (!section || !image || !text || !stepsEl) return;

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
        );

      const stepElements = stepsEl.querySelectorAll('.step-item');
      scrollTl.fromTo(stepElements,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.04, ease: 'power2.out' },
        0.12
      );

      // EXIT (70-100%)
      scrollTl
        .to(image,
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(text.children,
          { x: '12vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .to(stepElements,
          { y: 15, opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.72
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-[60] flex items-center"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-cream">
        <div className="absolute inset-0 bg-gradient-to-r from-light/50 via-transparent to-light/50" />
      </div>

      {/* Left Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[40vw] h-[72vh] card-luxury"
      >
        <img
          src="/images/experience_wash_basin.jpg"
          alt="The Experience"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Block */}
      <div
        ref={textRef}
        className="absolute left-[54vw] top-[26vh] w-[38vw]"
      >
        <h2 className="font-display text-[clamp(34px,3.6vw,52px)] leading-[1.0] text-foreground mb-6">
          From booking to blowout.
        </h2>
        <div className="w-[72px] h-[1px] bg-gold mb-6" />
        <p className="font-body text-lg text-foreground/60 leading-relaxed mb-10">
          A simple, calm experience—so you leave feeling lighter.
        </p>

        {/* Steps */}
        <div ref={stepsRef} className="space-y-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="step-item flex items-center gap-4"
              >
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-gold" />
                </div>
                <p className="font-body text-foreground/70">{step.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
