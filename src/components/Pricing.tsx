import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PricingProps {
  onNavigate: (sectionId: string) => void;
}

interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyLabel: string;
  annualLabel: string;
  monthlyNote: string;
  annualNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'Starter',
    name: 'Starter',
    tagline: 'For small procurement teams getting organized',
    monthlyLabel: '$79',
    annualLabel: '$758',
    monthlyNote: 'per month',
    annualNote: 'per year · 20% off ($948 value)',
    ctaLabel: 'Get Started',
    features: [
      'Up to 50 suppliers',
      'Up to 3 users',
      'Supplier profiles and performance records',
      'Basic risk assessments',
      'Supplier dashboard',
      'Standard support'
    ],
  },
  {
    id: 'Professional',
    name: 'Professional',
    tagline: 'For growing supply chain and risk teams',
    monthlyLabel: '$249',
    annualLabel: '$2,390',
    monthlyNote: 'per month',
    annualNote: 'per year · 20% off ($2,988 value)',
    highlighted: true,
    ctaLabel: 'Get Started',
    features: [
      'Up to 250 suppliers',
      'Up to 15 users',
      'Configurable risk indicators and criteria',
      'Dependency mapping',
      'Mitigation and review tracking',
      'Forecasting summaries and threshold alerts',
      'Performance reporting',
      'Priority support'
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For large supplier portfolios and complex organizations',
    monthlyLabel: 'Custom',
    annualLabel: 'Custom',
    monthlyNote: 'tailored proposal',
    annualNote: 'tailored proposal',
    ctaLabel: 'Talk to Our Team',
    features: [
      'Expanded supplier and user limits',
      'Advanced access controls',
      'Configurable organizational workflows',
      'Activity logs and audit records',
      'Dedicated account manager',
    ],
  },
];

export function Pricing({ onNavigate }: PricingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.pricing-tier-card', {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.pricing-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative bg-[#F2F2F2] py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header & Billing Toggle */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">Plans &amp; Pricing</p>
          <h2 className="section-text-reveal mt-3 display-section text-[#08165A]">
            Plans That Grow With Your Supplier Base
          </h2>
          <p className="section-text-reveal mt-4 text-[1rem] leading-[1.7] text-[#4A5064]">
            Choose the plan that fits your supplier portfolio and team size. Every plan includes supplier records, performance tracking, and risk assessments.
          </p>

          {/* Segmented Billing Control */}
          <div className="mt-8 inline-flex items-center rounded-full border border-[#D7DAE2] bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-full px-5 py-2 text-[0.83rem] font-medium transition-colors whitespace-nowrap shrink-0 ${
                billing === 'monthly'
                  ? 'bg-[#08165A] text-white'
                  : 'text-[#5C6275] hover:text-[#08165A]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`rounded-full px-5 py-2 text-[0.83rem] font-medium transition-colors whitespace-nowrap shrink-0 ${
                billing === 'annual'
                  ? 'bg-[#08165A] text-white'
                  : 'text-[#5C6275] hover:text-[#08165A]'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="pricing-grid mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = billing === 'annual' ? tier.annualLabel : tier.monthlyLabel;
            const cadence = billing === 'annual' ? tier.annualNote : tier.monthlyNote;
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <article
                key={tier.id}
                className={`pricing-tier-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 transition-transform duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-[#08165A] text-white shadow-[0_24px_60px_rgba(8,22,90,0.2)]'
                    : 'bg-white text-[#2B3142] shadow-[0_6px_24px_rgba(8,22,90,0.05)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-[var(--font-display)] text-[1.35rem] font-medium ${
                        isHighlighted ? 'text-white' : 'text-[#08165A]'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-[0.75rem] font-medium text-[#FFAE28]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2.5 text-[0.92rem] leading-[1.6] ${
                      isHighlighted ? 'text-white/75' : 'text-[#5C6275]'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div
                    className={`mt-7 border-b pb-6 ${
                      isHighlighted ? 'border-white/15' : 'border-[#E2E5EC]'
                    }`}
                  >
                    <p
                      className={`font-[var(--font-display)] text-[2.75rem] leading-none font-medium tabular-nums ${
                        isHighlighted ? 'text-white' : 'text-[#08165A]'
                      }`}
                    >
                      {price}
                    </p>
                    <p
                      className={`mt-2 text-[0.8125rem] ${
                        isHighlighted ? 'text-white/65' : 'text-[#5C6275]'
                      }`}
                    >
                      {cadence}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-[0.9rem] ${
                          isHighlighted ? 'text-white/88' : 'text-[#2B3142]'
                        }`}
                      >
                        <Check
                          className={`h-4 w-4 mt-0.5 shrink-0 ${
                            isHighlighted ? 'text-[#FFAE28]' : 'text-[#F96501]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.9375rem] font-medium transition-colors duration-200 ${
                    isHighlighted
                      ? 'bg-[#F96501] text-white hover:bg-[#e05900]'
                      : 'bg-[#F2F2F2] text-[#08165A] hover:bg-[#08165A] hover:text-white'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
