import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

function CustomerAvatar({
  src,
  name,
  darkCard = false,
}: {
  src: string;
  name: string;
  darkCard?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[0.875rem] font-semibold ${
          darkCard
            ? 'bg-white/15 text-white ring-1 ring-white/25'
            : 'bg-[#08165A]/10 text-[#08165A] ring-1 ring-[#08165A]/15'
        }`}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`h-12 w-12 shrink-0 rounded-full object-cover ${
        darkCard ? 'ring-2 ring-white/25' : 'ring-2 ring-[#08165A]/10'
      }`}
    />
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.testimonial-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const prev = () => setMobileIdx((i) => (i - 1 + total) % total);
  const next = () => setMobileIdx((i) => (i + 1) % total);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-text-reveal text-[0.8125rem] font-medium text-[#F96501]">Testimonials</p>
          <h2 className="section-text-reveal mt-3 display-section text-[#08165A]">
            Voices From Supply Chain Teams.
          </h2>
          <p className="section-text-reveal mt-4 text-[0.98rem] leading-[1.7] text-[#4A5064]">
            How procurement, supply chain, and risk leaders use Synapitory to bring clarity to
            their supplier networks.
          </p>
        </div>

        {/* Tablet 2-Column / Desktop 3-Column Balanced Architectural Cards */}
        <div className="testimonial-grid mt-10 hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {TESTIMONIALS.map((item, idx) => {
            const accentTop =
              idx === 1 ? 'bg-[#08165A] text-white' : 'bg-[#F7F8FA] text-[#2B3142]';
            return (
              <article
                key={item.id}
                className={`testimonial-card flex flex-col justify-between rounded-2xl p-6 lg:p-8 transition-transform duration-300 hover:-translate-y-1 ${accentTop}`}
              >
                <div>
                  <Quote
                    className={`h-6 w-6 ${idx === 1 ? 'text-[#FFAE28]' : 'text-[#F96501]'}`}
                    aria-hidden="true"
                  />

                  <blockquote
                    className={`mt-5 text-[0.98rem] leading-[1.72] ${
                      idx === 1 ? 'text-white/90' : 'text-[#2B3142]'
                    }`}
                  >
                    “{item.quote}”
                  </blockquote>
                </div>

                <div
                  className={`mt-8 flex items-center gap-3.5 border-t pt-5 ${
                    idx === 1 ? 'border-white/15' : 'border-[#E2E5EC]'
                  }`}
                >
                  <CustomerAvatar
                    src={item.avatarUrl}
                    name={item.authorName}
                    darkCard={idx === 1}
                  />
                  <div className="min-w-0">
                    <p
                      className={`truncate text-[0.95rem] font-medium ${
                        idx === 1 ? 'text-white' : 'text-[#08165A]'
                      }`}
                    >
                      {item.authorName}
                    </p>
                    <p
                      className={`mt-0.5 text-[0.8125rem] ${
                        idx === 1 ? 'text-white/70' : 'text-[#5C6275]'
                      }`}
                    >
                      {item.roleTitle} · {item.organization}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile Carousel */}
        <div className="mt-10 md:hidden">
          <div className="overflow-hidden rounded-2xl bg-[#F7F8FA] p-7">
            <div key={TESTIMONIALS[mobileIdx].id} className="panel-enter">
              <div className="flex items-center justify-between">
                <Quote className="h-5 w-5 text-[#F96501]" aria-hidden="true" />
                <span className="text-[0.75rem] text-[#5C6275] tabular-nums">
                  0{mobileIdx + 1} / 0{total}
                </span>
              </div>
              <blockquote className="mt-4 text-[0.95rem] leading-[1.7] text-[#2B3142]">
                “{TESTIMONIALS[mobileIdx].quote}”
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-[#E2E5EC] pt-4">
                <CustomerAvatar
                  src={TESTIMONIALS[mobileIdx].avatarUrl}
                  name={TESTIMONIALS[mobileIdx].authorName}
                />
                <div className="min-w-0">
                  <p className="truncate text-[0.9375rem] font-medium text-[#08165A]">
                    {TESTIMONIALS[mobileIdx].authorName}
                  </p>
                  <p className="mt-0.5 text-[0.8125rem] text-[#5C6275]">
                    {TESTIMONIALS[mobileIdx].roleTitle} ·{' '}
                    {TESTIMONIALS[mobileIdx].organization}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`View testimonial slot ${idx + 1}`}
                  onClick={() => setMobileIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === mobileIdx ? 'w-7 bg-[#F96501]' : 'w-2.5 bg-[#D4D7E0]'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E5EC] text-[#08165A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E5EC] text-[#08165A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
