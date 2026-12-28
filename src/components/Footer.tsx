import { LegalDocType } from './LegalModal';
import { SynapitoryLogo } from './SynapitoryLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
];

const PLATFORM_LINKS = [
  { id: 'demo', label: 'Demo' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Testimonials' },
];

const SOCIAL_ICONS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
];

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="overflow-hidden bg-[#EEF1F7] pt-9 text-[#2B3142] sm:pt-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Top Brand + 3-Column Links */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Brand, Summary & Social Icons */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Synapitory Home"
              className="inline-block"
            >
              <SynapitoryLogo variant="light" />
            </a>
            <p className="mt-4 max-w-xs text-[0.875rem] leading-[1.65] text-[#4A5064]">
              Synapitory is a supplier intelligence and supply chain risk forecasting platform built
              for procurement and operations teams.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_ICONS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D7DAE2] bg-white text-[#08165A] transition-all hover:border-[#F96501] hover:bg-[#F96501] hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right 3 Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Quick Links */}
            <div>
              <h3
                className="text-[0.875rem] font-medium text-[#08165A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Quick link
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.85rem] text-[#4A5064]">
                {QUICK_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      className="transition-colors hover:text-[#F96501]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform */}
            <div>
              <h3
                className="text-[0.875rem] font-medium text-[#08165A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.85rem] text-[#4A5064]">
                {PLATFORM_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      className="transition-colors hover:text-[#F96501]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3
                className="text-[0.875rem] font-medium text-[#08165A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.85rem] text-[#4A5064]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="transition-colors hover:text-[#F96501]"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="transition-colors hover:text-[#F96501]"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="transition-colors hover:text-[#F96501]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Copyright & Tagline Row */}
        <div className="mt-7 flex flex-col gap-2 text-[0.8125rem] text-[#5C6275] sm:flex-row sm:items-center sm:justify-between">
          <p>©2026 Synapitory. All rights reserved.</p>
          <p>Supplier Intelligence &amp; Risk Forecasting</p>
        </div>
      </div>

      {/* Bottom Oversized Brand Watermark with Supply-Flow Pipeline Sweep */}
      <div
        aria-hidden="true"
        className="mt-4 select-none px-4 text-center sm:px-6 lg:px-10"
        style={{
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)',
        }}
      >
        <div className="relative mx-auto max-w-[1360px]">
          {/* Base Blueprint / Network Outline Layer */}
          <p
            className="text-[clamp(2.85rem,12.8vw,11.75rem)] font-bold uppercase leading-[1.0] tracking-[-0.035em] text-transparent"
            style={{
              fontFamily: 'var(--font-display)',
              WebkitTextStroke: '1.5px rgba(8, 22, 90, 0.16)',
            }}
          >
            SYNAPITORY
          </p>

          {/* Animated Supply-Flow Gradient Fill Layer */}
          <p
            className="footer-supply-sweep pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08165A] via-[#F96501] to-[#08165A] bg-clip-text text-[clamp(2.85rem,12.8vw,11.75rem)] font-bold uppercase leading-[1.0] tracking-[-0.035em] text-transparent"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            SYNAPITORY
          </p>
        </div>
      </div>
    </footer>
  );
}
