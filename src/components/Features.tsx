import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURES_LIST } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_IMG = '/platform img.png';

const FEATURE_ICON_SRCS = [
  '/platform icon.svg',
  '/platform icon (2).svg',
  '/platform icon (3).svg',
  '/platform icon (4).svg',
  '/platform icon (5).svg',
  '/platform icon (6).svg',
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-anchor-img',
        { scale: 1.1 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.feature-anchor-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.feature-bento-card', {
        y: 30,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.feature-bento-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-[#F2F2F2] py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Feature Intro Split with Architectural Glass Artwork */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">
              Platform Capabilities
            </p>
            <h2 className="section-text-reveal mt-3 display-section text-[#08165A]">
             One Platform for Supplier Visibility and Risk Control
            </h2>
            <p className="section-text-reveal mt-4 text-[1rem] leading-[1.7] text-[#4A5064]">
              Six interconnected capabilities bring supplier records, performance reviews, risk
              indicators, dependencies, forecasting summaries, and executive briefings into one
              calm workspace.
            </p>
          </div>

          <div className="feature-anchor-wrap lg:col-span-7">
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_54px_rgba(8,22,90,0.07)]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={FEATURE_IMG}
                    alt="Layered frosted glass panels and deep navy blocks connected by warm copper rods illustrating modular supplier intelligence"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="feature-anchor-img h-full w-full object-cover object-center will-change-transform"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#08165A] text-white">
                    <span className="font-[var(--font-display)] text-lg font-medium">
                      Six Modular Intelligence Capabilities
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 6-Capability Bento Grid */}
        <div className="feature-bento-grid mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES_LIST.map((feature, index) => {
            const iconSrc = FEATURE_ICON_SRCS[index];
            return (
              <article
                key={feature.id}
                className="feature-bento-card group flex flex-col justify-between rounded-2xl bg-white p-7 text-left shadow-[0_4px_18px_rgba(8,22,90,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(8,22,90,0.08)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="pt-1 font-[var(--font-display)] text-[1.25rem] leading-[1.25] font-medium text-[#08165A]">
                      {feature.title}
                    </h3>
                    <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EEF1F8] ring-1 ring-[#08165A]/8 transition-all duration-200 group-hover:ring-[#F96501]/40">
                      <img
                        src={iconSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-11 w-11 object-contain"
                      />
                    </span>
                  </div>

                  <p className="mt-4 text-[0.92rem] leading-[1.68] text-[#4A5064]">
                    {feature.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
