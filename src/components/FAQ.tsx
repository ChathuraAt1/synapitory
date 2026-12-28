import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.faq-row-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.faq-list',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative bg-[#F2F2F2] py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">FAQ</p>
            <h2 className="section-text-reveal mt-2 display-section text-[#08165A]">
              Frequently Asked Questions.
            </h2>
            <p className="section-text-reveal mt-4 text-[0.98rem] leading-[1.7] text-[#4A5064]">
              Direct answers on supplier intelligence records, performance reviews, configurable
              risk assessments, dependencies, and demonstrations.
            </p>
          </div>

          <div className="faq-list lg:col-span-8 border-t border-[#CFD3DE] divide-y divide-[#CFD3DE]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="faq-row-reveal">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      id={`${item.id}-trigger`}
                      className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-4 pr-2">
                        <span className="text-[0.78rem] font-medium text-[#F96501] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-[var(--font-display)] text-[1.125rem] font-medium text-[#08165A] transition-colors group-hover:text-[#F96501]">
                          {item.question}
                        </span>
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#08165A]/15 text-[#08165A] shrink-0 transition-colors group-hover:border-[#F96501] group-hover:text-[#F96501]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={`${item.id}-trigger`}
                    className="accordion-panel"
                    data-open={isOpen ? 'true' : 'false'}
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pl-8 sm:pl-10 pr-8 text-[0.98rem] leading-[1.72] text-[#3F4659]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
