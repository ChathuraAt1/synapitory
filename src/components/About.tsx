import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_INFO } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_IMG = '/about img.png';

const STORY_SENTENCE =
  'Every product depends on a layered network of suppliers, raw materials, logistics partners, and compliance records. Synapitory brings them into one clear structure so procurement and risk teams act with confidence.'.split(
    ' '
  );

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Smooth word-by-word scroll scrub opacity reveal
      gsap.fromTo(
        '.about-scrub-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-statement-wrap',
            start: 'top 80%',
            end: 'bottom 48%',
            scrub: 0.5,
          },
        }
      );

      // Editorial curtain image reveal + gentle scroll parallax
      gsap.fromTo(
        '.about-photo-frame',
        { clipPath: 'inset(10% 0% 0% 0% round 16px)', y: 28 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-frame',
            start: 'top 88%',
            end: 'center 58%',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        '.about-photo-img',
        { scale: 1.14 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-photo-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.about-ledger-item', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-ledger',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Heading + Narrative Word Scrub */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">About Synapitory</p>
            <h2 className="section-text-reveal mt-3 display-section text-[#08165A]">
              Understand the Network Behind Your Business.
            </h2>
          </div>

          <div className="about-statement-wrap lg:col-span-8 lg:pt-6">
            <p className="display-statement text-[#08165A]">
              {STORY_SENTENCE.map((word, idx) => (
                <span key={`${word}-${idx}`} className="about-scrub-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>
            <p className="section-text-reveal mt-6 max-w-[60ch] text-[0.98rem] leading-[1.72] text-[#4A5064]">
              Founded to give procurement professionals, supply chain managers, logistics
              coordinators, and risk teams a clearer record of vendor relationships, historical
              performance, and operational dependencies.
            </p>
          </div>
        </div>

        {/* Full-Width Scroll-Revealed Maritime Editorial Photography */}
        <div className="mt-10 lg:mt-12">
          <div className="about-photo-frame relative overflow-hidden rounded-2xl bg-[#E9ECEF] shadow-[0_20px_54px_rgba(8,22,90,0.08)]">
            <div className="aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={ABOUT_IMG}
                  alt="Aerial golden hour view of a modern international maritime logistics terminal connecting global supply chains"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="about-photo-img h-full w-full object-cover object-center will-change-transform"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#08165A] text-white">
                  <span className="font-[var(--font-display)] text-lg font-medium">
                    Global Supply Chain Visibility
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean Unboxed Corporate Identity Row */}
        <dl className="about-ledger mt-10 grid grid-cols-1 gap-6 border-t border-[#E2E5EC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="about-ledger-item">
            <dt className="text-[0.75rem] text-[#5C6275]">Founder</dt>
            <dd className="mt-2 font-[var(--font-display)] text-[1.15rem] font-medium text-[#08165A]">
              {COMPANY_INFO.founder}
            </dd>
          </div>
          <div className="about-ledger-item">
            <dt className="text-[0.75rem] text-[#5C6275]">Founded</dt>
            <dd className="mt-2 font-[var(--font-display)] text-[1.15rem] font-medium text-[#08165A] tabular-nums">
              {COMPANY_INFO.foundedDate}
            </dd>
          </div>
          <div className="about-ledger-item">
            <dt className="text-[0.75rem] text-[#5C6275]">Sri Lankan Legal Entity</dt>
            <dd className="mt-2 text-[0.95rem] font-medium text-[#08165A]">
              {COMPANY_INFO.sriLanka.entity}
            </dd>
            <dd className="mt-0.5 text-[0.8125rem] text-[#5C6275]">Colombo 03, Sri Lanka</dd>
          </div>
          <div className="about-ledger-item">
            <dt className="text-[0.75rem] text-[#5C6275]">United States Legal Entity</dt>
            <dd className="mt-2 text-[0.95rem] font-medium text-[#08165A]">
              {COMPANY_INFO.usa.entity}
            </dd>
            <dd className="mt-0.5 text-[0.8125rem] text-[#5C6275]">Dallas, TX 75202, USA</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
