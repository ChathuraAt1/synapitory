import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SynapitoryLogo } from './SynapitoryLogo';

const COLUMNS = [0, 1, 2, 3, 4];

export function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      return;
    }

    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setDone(true);
        },
      });

      tl.fromTo(
        '.preloader-brand',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', force3D: true }
      )
        .to(
          '.preloader-brand-wrap',
          {
            opacity: 0,
            y: -14,
            duration: 0.25,
            ease: 'power2.in',
            force3D: true,
          },
          '+=0.25'
        )
        .to(
          '.preloader-col',
          {
            yPercent: -100,
            duration: 0.62,
            stagger: 0.065,
            ease: 'power4.inOut',
            force3D: true,
          },
          '-=0.1'
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none select-none"
    >
      {/* 5-Column Vertical Curtain */}
      <div className="grid h-full w-full grid-cols-5 gap-0">
        {COLUMNS.map((col) => (
          <div
            key={col}
            className="preloader-col h-full w-[calc(100%+1px)] bg-[#EEF1F7] will-change-transform"
          />
        ))}
      </div>

      {/* Centered Brand */}
      <div className="preloader-brand-wrap fixed inset-0 flex flex-col items-center justify-center">
        <div className="preloader-brand flex items-center justify-center">
          <SynapitoryLogo variant="light" className="scale-150 sm:scale-[1.85]" />
        </div>
      </div>
    </div>
  );
}

