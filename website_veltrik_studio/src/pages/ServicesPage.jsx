import React, { useEffect } from 'react';
import Services from '../sections/Services';
import TechStack from '../sections/TechStack';
import Button from '../components/ui/Button';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Alignment',
    detail:
      'We define goals, audience nuances, scope boundaries, and technical requirements before opening a design canvas.',
  },
  {
    step: '02',
    title: 'Art Direction & Systems',
    detail:
      'Typographic hierarchy, color language, grid proportions, and interactive prototypes establish an unmistakable visual identity.',
  },
  {
    step: '03',
    title: 'Engineering & Motion',
    detail:
      'Clean frontend architecture, responsive layouts, and disciplined GSAP choreography bring designs to life smoothly.',
  },
  {
    step: '04',
    title: 'QA & Launch Handoff',
    detail:
      'Cross-device testing across desktop, tablet, and mobile viewports plus clear documentation for long-term maintenance.',
  },
];

export default function ServicesPage() {
  useEffect(() => {
    document.title = 'Services & Capabilities — VELTRIX HOUSE';
  }, []);

  return (
    <div className="pt-28 sm:pt-36 bg-[#0B0B0A]">
      {/* Capabilities Masthead */}
      <section className="site-container pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#F2EFE9]/10">
          <span className="section-label">HOUSE CAPABILITIES</span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#635F57]">
            06 Interconnected Disciplines
          </span>
        </div>

        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="display-hero uppercase text-[#F2EFE9]">
              DISCIPLINED
              <br />
              <span className="display-hero-serif normal-case text-[1.12em] font-normal">
                execution.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="text-[#9B968D] text-base leading-relaxed font-light">
              From visual identity and UX architecture to bespoke frontend engineering, we partner closely with brands seeking clarity and distinction.
            </p>
          </div>
        </div>
      </section>

      <Services showCta={false} hideHeader />

      {/* Architectural 4-Phase Hairline Timeline */}
      <section className="section-spacing bg-[#0B0B0A] border-t border-[#F2EFE9]/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7 space-y-5">
              <span className="section-label">METHODOLOGY</span>
              <h2 className="display-heading text-[#F2EFE9]">
                Transparent from kickoff to launch.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#9B968D] lg:text-right font-light">
                Clear milestones, live staging links, and direct communication throughout every phase.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-6 border-t border-[#F2EFE9]/20 space-y-4"
              >
                <span className="font-mono text-xs tracking-[0.24em] text-[#E0522D]">
                  PHASE {item.step}
                </span>
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[#F2EFE9]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9B968D] leading-relaxed font-light">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TechStack />

      <section className="section-spacing bg-[#0B0B0A]">
        <div className="site-container flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <span className="section-label">START A BRIEF</span>
            <h2 className="display-section text-[#F2EFE9]">
              Have a timeline or idea in mind?
            </h2>
          </div>
          <Button to="/contact" variant="primary" cursorLabel="CONTACT">
            Let&apos;s Talk
          </Button>
        </div>
      </section>
    </div>
  );
}
