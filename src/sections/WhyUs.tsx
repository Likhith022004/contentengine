import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  'Built for SAAS teams',
  'Founder-first approach',
  'Consistent editorial workflows',
  'Content across multiple channels',
  'Flexible collaboration',
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];

    // Left column animation
    if (leftRef.current) {
      const st = ScrollTrigger.create({
        trigger: leftRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            leftRef.current,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggers.push(st);
    }

    // Right column items animation
    itemsRef.current.forEach((item, i) => {
      if (!item) return;
      const st = ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            item,
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.1 }
          );
        },
        once: true,
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="bg-warm-white py-[80px] lg:py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12 lg:gap-16">
          {/* Left column */}
          <div ref={leftRef} className="lg:w-[40%] opacity-0">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-warm-gray">
              Why Content Engine
            </p>
            <h2 className="mt-4 text-[28px] sm:text-[32px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.03em] text-ink">
              Built for teams that value quality.
            </h2>
            <p className="mt-6 text-base leading-[1.65] text-warm-gray">
              We focus on what matters: understanding your business, capturing your voice, and creating content that resonates with your audience.
            </p>
          </div>

          {/* Right column */}
          <div className="lg:w-[55%] flex flex-col gap-6">
            {reasons.map((reason, i) => (
              <div
                key={reason}
                ref={(el) => { itemsRef.current[i] = el; }}
                className="flex items-start gap-4 opacity-0"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-terracotta/10 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-terracotta" strokeWidth={2.5} />
                </span>
                <span className="text-base font-normal text-ink">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
