import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  iconSrc: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Centralize Supplier Profiles',
    description:
      'Unify vendor records, primary contacts, product categories, and documentation references inside one structured workspace.',
    iconSrc: '/about icon.svg',
  },
  {
    step: '02',
    title: 'Map Dependencies & Tiers',
    description:
      'Link suppliers to materials, components, and operational services to uncover single-source concentration before disruptions hit.',
    iconSrc: '/about icon (2).svg',
  },
  {
    step: '03',
    title: 'Monitor Performance & Risk',
    description:
      'Track delivery reliability, quality observations, and configurable risk indicators across active vendor relationships.',
    iconSrc: '/about icon (3).svg',
  },
  {
    step: '04',
    title: 'Forecast & Brief Leadership',
    description:
      'Generate threshold-guided risk summaries and executive briefings ready for procurement and risk committee reviews.',
    iconSrc: '/about icon (4).svg',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.how-step-card', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        force3D: true,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.how-steps-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">
            How It Works
          </p>
          <h2
            className="section-text-reveal mt-3 display-section text-[#08165A]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            From Scattered Records to Clear Supplier Foresight.
          </h2>
          <p className="section-text-reveal mt-4 text-[1rem] leading-[1.7] text-[#4A5064]">
            Four connected steps turn fragmented vendor spreadsheets into structured risk visibility
            and executive-ready supply chain intelligence.
          </p>
        </div>

        {/* Connected Timeline Steps */}
        <div className="how-steps-grid relative mt-12">
          {/* Desktop Horizontal Connector Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-[12%] left-[12%] hidden h-px bg-[#E2E5EC] lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
                <article key={item.step} className="how-step-card group flex flex-col">
                  {/* Step Node Pill */}
                  <div className="relative z-10 mb-5 flex items-center lg:justify-center">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-[#E2E5EC] bg-white px-4 py-1.5 text-[0.8125rem] font-medium text-[#08165A] shadow-xs transition-colors duration-200 group-hover:border-[#F96501] group-hover:bg-[#F96501] group-hover:text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      <span className="h-2 w-2 rounded-full bg-[#F96501] transition-colors duration-200 group-hover:bg-white" />
                      <span>Step {item.step}</span>
                    </span>
                  </div>

                  {/* Clean Light Card */}
                  <div className="flex flex-1 flex-col rounded-2xl border border-[#E2E5EC]/80 bg-[#F7F8FA] p-6 sm:p-7 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-white group-hover:shadow-[0_14px_34px_rgba(8,22,90,0.07)]">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xs ring-1 ring-[#08165A]/8 transition-colors duration-200 group-hover:ring-[#F96501]/40">
                      <img
                        src={item.iconSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-11 w-11 object-contain"
                      />
                    </div>

                    <h3
                      className="mt-5 text-[1.15rem] font-medium leading-[1.3] text-[#08165A]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[0.9rem] leading-[1.68] text-[#4A5064]">
                      {item.description}
                    </p>
                  </div>
                </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
