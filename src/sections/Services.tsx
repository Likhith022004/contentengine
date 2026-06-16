import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FileText,
  Linkedin,
  Mail,
  Users,
  RefreshCw,
  CalendarDays,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: FileText,
    title: 'SEO Blog Writing',
    description:
      'Long-form articles designed to educate, inform, and support organic growth efforts.',
  },
  {
    icon: Linkedin,
    title: 'Founder LinkedIn Content',
    description:
      'Thoughtful LinkedIn content tailored to the voice and expertise of founders and executives.',
  },
  {
    icon: Mail,
    title: 'Email Newsletters',
    description:
      'Regular newsletters that help companies stay connected with customers and prospects.',
  },
  {
    icon: Users,
    title: 'Customer Stories & Case Studies',
    description:
      'Structured stories that showcase customer experiences and product impact.',
  },
  {
    icon: RefreshCw,
    title: 'Content Repurposing',
    description:
      'Transform conversations, interviews, and existing materials into multiple content formats.',
  },
  {
    icon: CalendarDays,
    title: 'Editorial Planning',
    description:
      'Content calendars and topic planning aligned with company goals and audience interests.',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const st = ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.08 }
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
      id="services"
      ref={sectionRef}
      className="bg-warm-white py-[80px] lg:py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-warm-gray text-center">
          Services
        </p>
        <h2 className="mt-4 text-[28px] sm:text-[32px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.03em] text-ink text-center">
          Thoughtful content, every channel.
        </h2>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="bg-surface border border-black/[0.06] rounded-2xl p-8 lg:p-10 opacity-0 transition-all duration-300 hover:border-terracotta/30 hover:shadow-lg hover:-translate-y-1"
              >
                <Icon className="w-10 h-10 text-terracotta mb-6" strokeWidth={1.5} />
                <h3 className="text-xl lg:text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-ink mb-3">
                  {service.title}
                </h3>
                <p className="text-base leading-[1.65] text-warm-gray">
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
