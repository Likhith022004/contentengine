import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the company, audience, and content goals.',
  },
  {
    number: '02',
    title: 'Create',
    description: 'Develop content across multiple formats with a consistent voice.',
  },
  {
    number: '03',
    title: 'Refine',
    description: 'Gather feedback and iterate to ensure alignment.',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];

    // Animate steps
    stepsRef.current.forEach((step, i) => {
      if (!step) return;
      const st = ScrollTrigger.create({
        trigger: step,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            step,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.15 }
          );
        },
        once: true,
      });
      triggers.push(st);
    });

    // Animate connecting line
    if (lineRef.current) {
      const st = ScrollTrigger.create({
        trigger: lineRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            lineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: 'power2.inOut' }
          );
        },
        once: true,
      });
      triggers.push(st);
    }

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-surface py-[80px] lg:py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-warm-gray text-center">
          How It Works
        </p>
        <h2 className="mt-4 text-[28px] sm:text-[32px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.03em] text-ink text-center">
          A simple, proven process.
        </h2>

        <div className="mt-16 relative">
          {/* Connecting line - desktop only */}
          <div
            ref={lineRef}
            className="hidden lg:block absolute top-[60px] left-[16.67%] right-[16.67%] h-px bg-[#E5E7EB] origin-left"
            style={{ transform: 'scaleX(0)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-12">
            {steps.map((step, i) => (
              <div
                key={step.number}
                ref={(el) => { stepsRef.current[i] = el; }}
                className="flex flex-col items-center text-center opacity-0"
              >
                <span className="text-5xl font-medium text-terracotta/40">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl lg:text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-[1.65] text-warm-gray max-w-[320px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
