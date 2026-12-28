import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/siteContent';

interface StoryProgressRailProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function StoryProgressRail({ activeSection, onNavigate }: StoryProgressRailProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(pct);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const isDarkBand = activeSection === 'demo';

  return (
    <>
      {/* Clean top hairline reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#F96501] origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Desktop Right-Edge Chapter Navigation Rail */}
      <aside
        aria-label="Page sections"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden 2xl:flex flex-col items-end gap-2.5 pointer-events-none"
      >
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-label={`Jump to ${item.label}`}
                aria-current={active ? 'step' : undefined}
                className="group flex items-center gap-2.5 py-0.5 focus-visible:rounded"
              >
                <span
                  className={`text-[0.6875rem] tracking-[0.015em] transition-all duration-200 whitespace-nowrap ${
                    active
                      ? isDarkBand
                        ? 'opacity-100 text-white font-medium'
                        : 'opacity-100 text-[#08165A] font-medium'
                      : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#5C6275]'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-[#F96501]'
                      : isDarkBand
                      ? 'w-2.5 bg-white/35 group-hover:w-5 group-hover:bg-white/75'
                      : 'w-2.5 bg-[#08165A]/22 group-hover:w-5 group-hover:bg-[#08165A]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>
        <span
          className={`mt-1 text-[0.6875rem] tabular-nums ${
            isDarkBand ? 'text-white/60' : 'text-[#5C6275]'
          }`}
        >
          {Math.round(scrollProgress * 100)}%
        </span>
      </aside>
    </>
  );
}
