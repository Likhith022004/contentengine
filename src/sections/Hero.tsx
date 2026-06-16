import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Blob from '../components/Blob';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      labelRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 }
    )
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.1
      )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.25
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.4
      )
      .fromTo(
        pillsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.55
      );

    return () => {
      tl.kill();
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(250,250,247,0.5) 100%)',
      }}
    >
      <Blob />

      <div className="relative z-10 flex flex-col items-center text-center max-w-[640px]">
        <p
          ref={labelRef}
          className="text-xs font-medium uppercase tracking-[0.08em] text-warm-gray mb-6 opacity-0"
        >
          SAAS Content Studio
        </p>

        <h1
          ref={headlineRef}
          className="text-[32px] sm:text-[40px] lg:text-[64px] font-medium leading-[1.1] tracking-[-0.03em] text-ink opacity-0"
        >
          Founder-led content for SAAS teams.
        </h1>

        <p
          ref={subRef}
          className="mt-6 text-base leading-[1.65] text-warm-gray max-w-[520px] opacity-0"
        >
          Content Engine helps SaaS companies turn expertise into thoughtful content across blogs, LinkedIn, email, and customer stories.
        </p>

        <div ref={ctaRef} className="mt-10 flex flex-wrap items-center justify-center gap-4 opacity-0">
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="bg-ink text-white text-base font-medium px-8 py-3.5 rounded-full hover:bg-[#2D2D44] transition-colors duration-200"
          >
            Contact Us
          </a>
          <a
            href="#services"
            onClick={(e) => handleScrollTo(e, '#services')}
            className="bg-transparent border border-[#D1D5DB] text-ink text-base font-medium px-8 py-3.5 rounded-full hover:border-ink transition-colors duration-200"
          >
            See Services
          </a>
        </div>

        <div ref={pillsRef} className="mt-12 flex flex-wrap items-center justify-center gap-3 opacity-0">
          {['Built for SAAS', 'Founder-focused', 'SEO-aware workflows'].map((text) => (
            <span
              key={text}
              className="text-[13px] font-normal text-warm-gray px-4 py-2 rounded-full"
              style={{
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
