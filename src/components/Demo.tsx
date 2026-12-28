import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type PreviewTabId =
  | 'overview'
  | 'performance'
  | 'risk'
  | 'dependencies'
  | 'forecasting'
  | 'reporting';

const PREVIEW_TABS: { id: PreviewTabId; label: string }[] = [
  { id: 'overview', label: 'Supplier Overview' },
  { id: 'performance', label: 'Performance Charts' },
  { id: 'risk', label: 'Risk Distribution' },
  { id: 'dependencies', label: 'Dependency Network' },
  { id: 'forecasting', label: 'Forecasting Summary' },
  { id: 'reporting', label: 'Intelligence Reporting' },
];

export function Demo() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<PreviewTabId>('overview');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { rotateX: 12, scale: 0.93, y: 40 },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.demo-stage',
            start: 'top 90%',
            end: 'center 58%',
            scrub: 0.55,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08165A] py-8 sm:py-10 lg:py-12 text-white"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Clean Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-text-reveal text-[0.8125rem] font-medium text-[#FFAE28]">
            Conceptual Product Preview
          </p>
          <h2 className="section-text-reveal mt-3 display-section text-white">
            See Supplier Intelligence in Action.
          </h2>
          <p className="section-text-reveal mt-4 text-[1rem] leading-[1.72] text-white/75">
            Explore an illustrative interface preview showing how Synapitory structures supplier
            records, delivery trends, risk distributions, and forecasting briefings.
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          className="mt-11 flex justify-start sm:justify-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Conceptual product preview tabs"
        >
          {PREVIEW_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md border px-4 py-2 text-[0.83rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  selected
                    ? 'border-[#FFAE28] bg-[#FFAE28] text-[#08165A]'
                    : 'border-white/20 bg-white/5 text-white/80 hover:border-white/45 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 3D Scroll-Lift Mockup Frame */}
        <div className="demo-stage mt-7">
          <div
            ref={frameRef}
            className="demo-frame overflow-hidden rounded-2xl bg-white text-[#2B3142] shadow-[0_36px_90px_rgba(3,9,38,0.42)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E5EC] bg-[#F2F2F2] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C7CCD8]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C7CCD8]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C7CCD8]" aria-hidden="true" />
                <span className="ml-2 text-[0.75rem] text-[#5C6275] truncate">
                  synapitory.com / conceptual-preview / {activeTab}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-[#08165A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F96501]" aria-hidden="true" />
                Interactive Workspace
              </span>
            </div>

            <div key={activeTab} className="panel-enter p-5 sm:p-8 lg:p-10 min-h-[380px]">
              {activeTab === 'overview' && (
                <div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: 'Sample Suppliers', value: '48', note: 'Illustrative portfolio' },
                      { label: 'Active Reviews', value: '12', note: 'Scheduled cycle' },
                      { label: 'Elevated Notes', value: '05', note: 'Flagged for review' },
                      { label: 'Linked Materials', value: '136', note: 'Mapped dependencies' },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-[#F5F6F8] p-5">
                        <p className="text-[0.75rem] text-[#5C6275]">{stat.label}</p>
                        <p className="mt-1.5 font-[var(--font-display)] text-[1.95rem] font-medium text-[#08165A] tabular-nums">
                          {stat.value}
                        </p>
                        <p className="text-[0.75rem] text-[#5C6275]">{stat.note}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-[0.875rem]">
                      <thead className="border-b border-[#E2E5EC] text-[0.75rem] text-[#5C6275]">
                        <tr>
                          <th className="py-3 pr-4 font-medium">Sample Supplier</th>
                          <th className="py-3 px-4 font-medium">Category</th>
                          <th className="py-3 px-4 font-medium">Region</th>
                          <th className="py-3 px-4 font-medium">Risk Level</th>
                          <th className="py-3 pl-4 font-medium">Record Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E5EC]">
                        {[
                          ['Example Supplier A', 'Precision Components', 'South Asia', 'Moderate', 'History Logged'],
                          ['Example Supplier B', 'Industrial Packaging', 'North America', 'Low', 'Reviewed'],
                          ['Example Supplier C', 'Specialty Polymers', 'Europe', 'Elevated', 'Action Noted'],
                          ['Example Supplier D', 'Freight Forwarding', 'Southeast Asia', 'Moderate', 'Pending Note'],
                        ].map(([name, cat, reg, level, status]) => (
                          <tr key={name}>
                            <td className="py-3.5 pr-4 font-medium text-[#08165A]">{name}</td>
                            <td className="py-3.5 px-4 text-[#4A5064]">{cat}</td>
                            <td className="py-3.5 px-4 text-[#4A5064]">{reg}</td>
                            <td
                              className={`py-3.5 px-4 font-medium ${
                                level === 'Elevated'
                                  ? 'text-[#F96501]'
                                  : level === 'Moderate'
                                  ? 'text-[#9A6300]'
                                  : 'text-[#08165A]'
                              }`}
                            >
                              {level}
                            </td>
                            <td className="py-3.5 pl-4 text-[#5C6275]">{status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'performance' && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-8 rounded-xl bg-[#F5F6F8] p-5 sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-[1.05rem] font-medium text-[#08165A]">
                        Sample On-Time Delivery Observations
                      </h3>
                      <span className="text-[0.75rem] text-[#5C6275]">Illustrative Series</span>
                    </div>
                    <svg viewBox="0 0 600 220" className="w-full h-auto" aria-hidden="true">
                      {[40, 88, 136, 184].map((y) => (
                        <line key={y} x1="40" y1={y} x2="570" y2={y} stroke="#E2E5EC" strokeDasharray="3 5" />
                      ))}
                      {[
                        { m: 'Jan', h: 112 },
                        { m: 'Feb', h: 128 },
                        { m: 'Mar', h: 98 },
                        { m: 'Apr', h: 136 },
                        { m: 'May', h: 120 },
                        { m: 'Jun', h: 146 },
                        { m: 'Jul', h: 128 },
                        { m: 'Aug', h: 142 },
                      ].map((d, i) => (
                        <g key={d.m}>
                          <rect
                            x={58 + i * 64}
                            y={184 - d.h}
                            width="34"
                            height={d.h}
                            rx="5"
                            fill={d.m === 'Mar' ? '#F96501' : d.m === 'May' ? '#FFAE28' : '#08165A'}
                            className="demo-bar-anim"
                          />
                          <text x={75 + i * 64} y="206" textAnchor="middle" fill="#5C6275" fontSize="11" fontFamily="Inter, sans-serif">
                            {d.m}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                  <div className="lg:col-span-4 space-y-5">
                    <div className="border-t border-[#E2E5EC] pt-4">
                      <p className="text-[0.75rem] text-[#5C6275]">Illustrative Observation</p>
                      <p className="mt-1 text-[1rem] font-medium text-[#08165A]">
                        March dipped below baseline
                      </p>
                      <p className="mt-1 text-[0.875rem] text-[#5C6275]">
                        Review notes help teams separate seasonal delays from recurring supplier issues.
                      </p>
                    </div>
                    <div className="border-t border-[#E2E5EC] pt-4">
                      <p className="text-[0.75rem] text-[#5C6275]">Tracked Dimensions</p>
                      <p className="mt-1 text-[0.95rem] font-medium text-[#08165A]">
                        Reliability · Quality · Consistency
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'risk' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 flex justify-center">
                    <svg viewBox="0 0 220 220" className="w-56 h-56" aria-hidden="true">
                      <circle cx="110" cy="110" r="76" stroke="#E2E5EC" strokeWidth="24" fill="none" />
                      <circle cx="110" cy="110" r="76" stroke="#08165A" strokeWidth="24" fill="none" strokeDasharray="286 478" transform="rotate(-90 110 110)" />
                      <circle cx="110" cy="110" r="76" stroke="#FFAE28" strokeWidth="24" fill="none" strokeDasharray="130 478" strokeDashoffset="-286" transform="rotate(-90 110 110)" />
                      <circle cx="110" cy="110" r="76" stroke="#F96501" strokeWidth="24" fill="none" strokeDasharray="62 478" strokeDashoffset="-416" transform="rotate(-90 110 110)" />
                      <text x="110" y="106" textAnchor="middle" fill="#08165A" fontSize="28" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">48</text>
                      <text x="110" y="128" textAnchor="middle" fill="#5C6275" fontSize="11" fontFamily="Inter, sans-serif">Sample Vendors</text>
                    </svg>
                  </div>
                  <div className="md:col-span-7 space-y-5">
                    <h3 className="text-[1.2rem] font-medium text-[#08165A]">
                      Illustrative Risk Tier Distribution
                    </h3>
                    {[
                      { label: 'Low Risk Classification', share: '60%', count: '29 sample suppliers', color: '#08165A' },
                      { label: 'Moderate Risk Classification', share: '27%', count: '13 sample suppliers', color: '#FFAE28' },
                      { label: 'Elevated Risk Classification', share: '13%', count: '6 sample suppliers', color: '#F96501' },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[0.875rem]">
                          <span className="font-medium text-[#08165A]">{row.label}</span>
                          <span className="text-[#5C6275] tabular-nums">{row.count} · {row.share}</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-[#F2F2F2] overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: row.share, backgroundColor: row.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'dependencies' && (
                <div className="rounded-xl bg-[#F5F6F8] p-4 sm:p-6">
                  <svg viewBox="0 0 760 260" className="w-full h-auto" aria-hidden="true">
                    <g stroke="#08165A" strokeOpacity="0.22" strokeWidth="1.5">
                      <path d="M164 66 L316 130" />
                      <path d="M164 130 L316 130" />
                      <path d="M164 194 L316 130" />
                      <path d="M444 130 L596 76" stroke="#F96501" strokeOpacity="0.75" />
                      <path d="M444 130 L596 136" />
                      <path d="M444 130 L596 196" />
                    </g>
                    <path d="M444 130 L596 76" stroke="#F96501" strokeWidth="2.2" className="svg-flow-line" />
                    {[
                      { y: 46, t: 'Raw Material Vendor' },
                      { y: 110, t: 'Secondary Processor' },
                      { y: 174, t: 'Backup Alternative' },
                    ].map((n) => (
                      <g key={n.t}>
                        <rect x="20" y={n.y} width="146" height="40" rx="6" fill="#FFFFFF" stroke="#E2E5EC" />
                        <text x="93" y={n.y + 24} textAnchor="middle" fill="#08165A" fontSize="11.5" fontFamily="Inter, sans-serif">{n.t}</text>
                      </g>
                    ))}
                    <rect x="316" y="100" width="128" height="60" rx="8" fill="#08165A" />
                    <text x="380" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="500" fontFamily="Plus Jakarta Sans, sans-serif">Core Component</text>
                    <text x="380" y="144" textAnchor="middle" fill="#FFAE28" fontSize="10" fontFamily="Inter, sans-serif">Critical Path</text>
                    {[
                      { y: 56, t: 'Product Line A (High)', s: '#F96501' },
                      { y: 116, t: 'Product Line B', s: '#E2E5EC' },
                      { y: 176, t: 'Service Delivery', s: '#E2E5EC' },
                    ].map((n) => (
                      <g key={n.t}>
                        <rect x="596" y={n.y} width="146" height="40" rx="6" fill="#FFFFFF" stroke={n.s} />
                        <text x="669" y={n.y + 24} textAnchor="middle" fill="#08165A" fontSize="11.5" fontFamily="Inter, sans-serif">{n.t}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              )}

              {activeTab === 'forecasting' && (
                <div className="rounded-xl bg-[#F5F6F8] p-5 sm:p-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[1.1rem] font-medium text-[#08165A]">
                      Illustrative Forecasting Review Summary
                    </h3>
                    <span className="text-[0.75rem] text-[#5C6275]">Based on configured indicators</span>
                  </div>
                  <svg viewBox="0 0 680 210" className="w-full h-auto" aria-hidden="true">
                    <rect x="380" y="20" width="276" height="150" fill="#FFAE28" fillOpacity="0.14" rx="4" />
                    <line x1="380" y1="20" x2="380" y2="170" stroke="#08165A" strokeOpacity="0.28" strokeDasharray="4 4" />
                    <line x1="30" y1="70" x2="656" y2="70" stroke="#F96501" strokeOpacity="0.6" strokeDasharray="5 5" />
                    <text x="650" y="62" textAnchor="end" fill="#F96501" fontSize="10.5" fontFamily="Inter, sans-serif">Review Threshold</text>
                    <path d="M30 138 L118 122 L206 128 L294 110 L380 98" stroke="#08165A" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M380 98 L472 82 L564 74 L652 62" stroke="#F96501" strokeWidth="2.5" strokeDasharray="6 6" fill="none" strokeLinecap="round" />
                    <circle cx="380" cy="98" r="5.5" fill="#08165A" />
                    <text x="200" y="192" textAnchor="middle" fill="#5C6275" fontSize="11" fontFamily="Inter, sans-serif">Recorded Historical Window</text>
                    <text x="518" y="192" textAnchor="middle" fill="#08165A" fontSize="11" fontWeight="500" fontFamily="Inter, sans-serif">Forward Review Horizon</text>
                  </svg>
                </div>
              )}

              {activeTab === 'reporting' && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {[
                    {
                      title: 'Quarterly Supplier Briefing',
                      desc: 'Aggregated view of vendor performance notes, open review items, and risk movement.',
                      meta: 'Illustrative Summary Format',
                    },
                    {
                      title: 'Risk Category Breakdown',
                      desc: 'Distribution of suppliers organized by configurable operational, continuity, and compliance criteria.',
                      meta: 'Leadership Review Layout',
                    },
                    {
                      title: 'Dependency Exposure Sheet',
                      desc: 'Consolidated summary of concentrated materials, linked end-products, and documented alternatives.',
                      meta: 'Mitigation Planning View',
                    },
                    {
                      title: 'Historical Audit Trail',
                      desc: 'Chronological record of vendor observations and assessment updates across review cycles.',
                      meta: 'Structured Governance Format',
                    },
                  ].map((report) => (
                    <div key={report.title} className="rounded-xl bg-[#F5F6F8] p-5">
                      <p className="text-[0.75rem] text-[#F96501] font-medium">{report.meta}</p>
                      <h3 className="mt-1.5 text-[1.1rem] font-medium text-[#08165A]">{report.title}</h3>
                      <p className="mt-2 text-[0.9rem] leading-[1.65] text-[#4A5064]">{report.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
