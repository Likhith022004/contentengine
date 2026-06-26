import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fieldsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggers: ScrollTrigger[] = [];

    fieldsRef.current.forEach((field, i) => {
      if (!field) return;
      const st = ScrollTrigger.create({
        trigger: field,
        start: 'top 90%',
        onEnter: () => {
          gsap.fromTo(
            field,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: i * 0.06 }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (!accessKey) {
      setError('Missing Web3Forms access key.');
      return;
    }

    setSending(true);
    setError('');

    const formData = new FormData(formRef.current);
    formData.append('access_key', accessKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        formRef.current.reset();
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-surface py-[80px] lg:py-[120px] px-6"
    >
      <div className="max-w-[800px] mx-auto text-center">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-warm-gray">
          Contact
        </p>
        <h2 className="mt-4 text-[28px] sm:text-[32px] lg:text-[40px] font-medium leading-[1.2] tracking-[-0.03em] text-ink">
          Let's start a conversation.
        </h2>
        <p className="mt-4 text-base leading-[1.65] text-warm-gray max-w-[560px] mx-auto">
          Whether you're exploring founder content, SEO, or customer stories, we'd be happy to learn more about your business and goals.
        </p>

        {submitted ? (
          <div className="mt-12 p-8 bg-warm-white rounded-2xl border border-black/[0.06]">
            <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-ink">Thank you</h3>
            <p className="mt-2 text-warm-gray">We'll be in touch soon.</p>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-12 max-w-[600px] mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div
                ref={(el) => { fieldsRef.current[0] = el; }}
                className="text-left opacity-0"
              >
                <label className="block text-[13px] font-medium text-ink mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-warm-white border border-[#E5E7EB] rounded-[10px] px-4 py-3.5 text-[15px] font-sans text-ink placeholder:text-warm-gray/50 focus:border-terracotta focus:outline-none focus:ring-[3px] focus:ring-terracotta/10 transition-all duration-200"
                  placeholder="Your name"
                />
              </div>
              <div
                ref={(el) => { fieldsRef.current[1] = el; }}
                className="text-left opacity-0"
              >
                <label className="block text-[13px] font-medium text-ink mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-warm-white border border-[#E5E7EB] rounded-[10px] px-4 py-3.5 text-[15px] font-sans text-ink placeholder:text-warm-gray/50 focus:border-terracotta focus:outline-none focus:ring-[3px] focus:ring-terracotta/10 transition-all duration-200"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div
              ref={(el) => { fieldsRef.current[2] = el; }}
              className="text-left mt-5 opacity-0"
            >
              <label className="block text-[13px] font-medium text-ink mb-1.5">
                Company
              </label>
              <input
                type="text"
                name="company"
                required
                className="w-full bg-warm-white border border-[#E5E7EB] rounded-[10px] px-4 py-3.5 text-[15px] font-sans text-ink placeholder:text-warm-gray/50 focus:border-terracotta focus:outline-none focus:ring-[3px] focus:ring-terracotta/10 transition-all duration-200"
                placeholder="Company name"
              />
            </div>

            <div
              ref={(el) => { fieldsRef.current[3] = el; }}
              className="text-left mt-5 opacity-0"
            >
              <label className="block text-[13px] font-medium text-ink mb-1.5">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full bg-warm-white border border-[#E5E7EB] rounded-[10px] px-4 py-3.5 text-[15px] font-sans text-ink placeholder:text-warm-gray/50 focus:border-terracotta focus:outline-none focus:ring-[3px] focus:ring-terracotta/10 transition-all duration-200 resize-none"
                placeholder="Tell us about your content needs..."
              />
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-500 text-center">{error}</p>
            )}

            <div
              ref={(el) => { fieldsRef.current[4] = el; }}
              className="mt-6 opacity-0"
            >
              <button
                type="submit"
                disabled={sending}
                className="w-full bg-ink text-white text-base font-medium py-4 rounded-full hover:bg-[#2D2D44] transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? 'Sending...' : 'Get in Touch'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
