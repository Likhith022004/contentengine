export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-surface pt-16 pb-8 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <span className="text-white font-medium text-lg">Content Engine</span>
          <div className="flex items-center gap-8">
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, '#services')}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200"
            >
              Services
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="h-px bg-white/[0.08] my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            Founder-led content for SAAS.
          </p>
          <p className="text-[13px] text-white/30">
            2026 Content Engine. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
