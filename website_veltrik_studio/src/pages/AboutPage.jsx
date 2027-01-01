import React, { useEffect, useRef } from 'react';
import { studioData } from '../data/studioData';
import TechStack from '../sections/TechStack';
import Button from '../components/ui/Button';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'About Studio — VELTRIX STUDIO';
  }, []);

  useGSAPAnimations(
    pageRef,
    (gsap) => {
      gsap.fromTo(
        '.about-hero-line',
        { yPercent: 112 },
        { yPercent: 0, duration: 1.0, stagger: 0.1, ease: 'power4.out' }
      );

      gsap.fromTo(
        '.about-wide-photo',
        { clipPath: 'inset(10% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power4.out',
          delay: 0.18,
        }
      );
    },
    []
  );

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36 bg-[#080808]">
      {/* Monumental Editorial Manifesto Opening */}
      <section className="site-container pb-12 sm:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <span className="section-label">ABOUT VELTRIX STUDIO</span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#71717A]">
            {studioData.location} / EST. {studioData.foundedYear}
          </span>
        </div>

        <div className="pt-12 sm:pt-16 space-y-10">
          <h1 className="display-hero uppercase text-[#F5F5F5] max-w-6xl">
            <span className="reveal-mask">
              <span className="about-hero-line block">CRAFTED BY</span>
            </span>
            <span className="reveal-mask">
              <span className="about-hero-line block md:pl-[8vw] text-[#C4B5FD]">
                CONVICTION.
              </span>
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed font-light">
                {studioData.about.leadDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Architectural Studio Study */}
      <section className="site-container pb-16 sm:pb-24">
        <div className="about-wide-photo relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#101010]">
          <img
            src={studioData.assets.workspacePhoto}
            alt="Veltrix Studio creative workspace interior in Jakarta"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
          <span>FIG. 01 — Veltrix Studio Workspace</span>
          <span>{studioData.tagline}</span>
        </div>
      </section>

      {/* Asymmetrical Story + Studio Specification Rail */}
      <section className="section-spacing border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-white/10">
            <div className="lg:col-span-5 space-y-8">
              <span className="section-label">STUDIO PROFILE</span>
              <dl className="border-t border-white/10">
                {studioData.about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-4 border-b border-white/10 flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#71717A]">
                      {fact.label}
                    </dt>
                    <dd className="font-display text-lg font-medium text-[#F5F5F5] m-0">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7 lg:pl-8 space-y-7">
              <h2 className="display-heading text-[#F5F5F5]">
                Small team. Big ideas.
                <br />
                <span className="text-[#C4B5FD]">Real impact.</span>
              </h2>
              <div className="space-y-6">
                {studioData.about.extendedStory.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[#D4D4D8] text-base sm:text-xl leading-relaxed font-light"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Hairline Editorial Principles Rows (Zero Generic Cards) */}
          <div className="pt-20">
            <div className="mb-12">
              <span className="section-label">OPERATING PRINCIPLES</span>
            </div>

            <div className="border-t border-white/10">
              {studioData.about.principles.map((principle) => (
                <div
                  key={principle.index}
                  className="py-8 sm:py-10 border-b border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <span className="md:col-span-2 font-mono text-xs tracking-[0.24em] text-[#8B5CF6]">
                    {principle.index}
                  </span>
                  <h3 className="md:col-span-4 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#F5F5F5]">
                    {principle.title}
                  </h3>
                  <p className="md:col-span-6 text-sm sm:text-base text-[#A1A1AA] leading-relaxed font-light">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TechStack />

      {/* Next-Step Editorial Strip */}
      <section className="section-spacing bg-[#080808]">
        <div className="site-container flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          <div className="space-y-5 max-w-2xl">
            <span className="section-label">THE COLLECTIVE</span>
            <h2 className="display-section text-[#F5F5F5]">
              Meet the minds behind Veltrix.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Button to="/team" variant="primary" cursorLabel="TEAM">
              Meet The Team
            </Button>
            <Button to="/contact" variant="ghost" cursorLabel="CONTACT">
              Start a Project
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
