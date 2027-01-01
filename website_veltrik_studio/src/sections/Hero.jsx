import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Move } from 'lucide-react';
import { studioData } from '../data/studioData';
import Button from '../components/ui/Button';
import HeroSculpture3D from '../components/ui/HeroSculpture3D';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';
import { getJakartaTime, setCursorState } from '../utils/animations';

/**
 * HERO SECTION — Swiss Architectural 12-Column Composition.
 * Menghapus static AI artwork & purple glow; menggantinya dengan
 * real-time PBR Three.js 3D V-Monolith interaktif (drag 360°),
 * tipografi Syne + Instrument Serif italic, dan proporsi bebas overlap.
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const [jakartaTime, setJakartaTime] = useState(() => getJakartaTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setJakartaTime(getJakartaTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAPAnimations(
    sectionRef,
    (gsapInstance) => {
      const tl = gsapInstance.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-rule',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.72, stagger: 0.08, ease: 'power3.inOut' }
      )
        .fromTo(
          '.hero-meta-reveal',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.05 },
          0.08
        )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 112, skewY: 1.5 },
          { yPercent: 0, skewY: 0, duration: 0.85, stagger: 0.08 },
          0.12
        )
        .fromTo(
          '.hero-sculpture-enter',
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.95, ease: 'power3.out' },
          0.16
        )
        .fromTo(
          '.hero-body-reveal',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 },
          0.3
        );
    },
    []
  );

  const validSocials = studioData.socials.filter((s) => Boolean(s.url) && s.name !== 'WhatsApp');

  return (
    <section
      ref={sectionRef}
      aria-label="Veltrix House Hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-8 sm:pb-10 overflow-hidden bg-[#0B0B0A]"
    >
      {/* Subtle architectural hairline vertical grid guide (desktop only, ultra-low opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-[58.333%] w-[1px] bg-[#F2EFE9]/[0.05]"
      />

      {/* Main Content Container */}
      <div className="site-container relative z-10 flex-1 flex flex-col justify-between gap-8 lg:gap-10">
        {/* Top Swiss Metadata Rail */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="hero-meta-reveal font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#9B968D] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[#F2EFE9]">{studioData.hero.topLabelLine1}</span>
              <span className="hidden sm:inline text-[#F2EFE9]/20">/</span>
              <span className="text-[#635F57]">{studioData.hero.topLabelLine2}</span>
            </div>

            <div className="hero-meta-reveal inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#D6C7B2] shrink-0">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E0522D] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E0522D]" />
              </span>
              <span>{studioData.availability.label}</span>
            </div>
          </div>
          <div className="hero-rule editorial-rule" />
        </div>

        {/* Center 12-Column Asymmetrical Swiss Grid — Zero Element Overlap */}
        <div className="my-auto py-2 sm:py-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left 7 Columns: Monumental Syne + Instrument Serif Typography, Manifesto & CTAs */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            <h1 className="display-hero uppercase text-[#F2EFE9]">
              <span className="reveal-mask">
                <span className="hero-line-inner block">
                  {studioData.hero.headlineLines[0]}
                </span>
              </span>
              <span className="reveal-mask">
                <span className="hero-line-inner block md:pl-[3.5vw] display-hero-serif normal-case text-[1.12em] font-normal py-0.5">
                  Craft that
                </span>
              </span>
              <span className="reveal-mask">
                <span className="hero-line-inner block">
                  {studioData.hero.headlineLines[2]}
                </span>
              </span>
            </h1>

            <div className="hero-body-reveal pt-6 border-t border-[#F2EFE9]/10 max-w-xl space-y-6">
              <p className="text-[#9B968D] text-sm sm:text-base lg:text-[17px] leading-[1.72] font-light">
                {studioData.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-5 sm:gap-7 pt-1">
                <Button
                  to={studioData.hero.primaryCta.to}
                  variant="primary"
                  cursorLabel="EXPLORE"
                >
                  {studioData.hero.primaryCta.label}
                </Button>
                <Button
                  to={studioData.hero.secondaryCta.to}
                  variant="ghost"
                  cursorLabel="TEAM"
                >
                  {studioData.hero.secondaryCta.label}
                </Button>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57] pt-1">
                {studioData.hero.brandStatement.join(' · ')} — EST. {studioData.foundedYear}
              </p>
            </div>
          </div>

          {/* Right 5 Columns: Dedicated Unobstructed Real-Time 3D Titanium V-Monolith Stage */}
          <div className="lg:col-span-5 hero-sculpture-enter">
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              {/* Architectural Viewfinder Corner Hairlines */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[#F2EFE9]/25 z-10"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-[#F2EFE9]/25 z-10"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-[#F2EFE9]/25 z-10"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-[#F2EFE9]/25 z-10"
              />

              {/* Top Object Spec Header */}
              <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#635F57]">
                <span>OBJ. 01 // V-MONOLITH</span>
                <span className="text-[#9B968D]">CNC TITANIUM · PBR</span>
              </div>

              {/* Interactive WebGL 3D Viewport */}
              <div className="relative aspect-square w-full max-h-[430px] sm:max-h-[480px] lg:max-h-[540px] bg-[radial-gradient(circle_at_50%_48%,rgba(214,199,178,0.06)_0%,rgba(18,18,16,0.35)_48%,transparent_76%)]">
                <HeroSculpture3D />
              </div>

              {/* Bottom Interactive Telemetry Caption */}
              <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-10 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#635F57]">
                <span className="inline-flex items-center gap-1.5 text-[#9B968D]">
                  <Move className="w-3 h-3 text-[#E0522D]" />
                  <span>Drag to Rotate · 360°</span>
                </span>
                <span className="tabular-nums text-[#635F57]">REALTIME WEBGL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Telemetry Rail — Safe right clearance from floating Concierge trigger */}
        <div className="space-y-4">
          <div className="hero-rule editorial-rule" />
          <div className="hero-body-reveal flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pr-0 md:pr-44 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
            {/* Refined Animated Hairline Scroll Cue */}
            <a
              href="#about-studio"
              onMouseEnter={() => setCursorState('SCROLL', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="inline-flex items-center gap-3 text-[#9B968D] hover:text-[#F2EFE9] transition-colors shrink-0"
            >
              <span
                aria-hidden="true"
                className="relative w-[1px] h-5 bg-[#F2EFE9]/15 overflow-hidden block"
              >
                <span className="scroll-line-sweep absolute inset-0 bg-[#E0522D] block" />
              </span>
              <span>Scroll to Explore</span>
            </a>

            {/* Live Local Time Jakarta */}
            <div className="text-[#9B968D] tabular-nums whitespace-nowrap">
              <span className="text-[#635F57] mr-2">Jakarta</span>
              <span className="text-[#F2EFE9]">{jakartaTime} WIB</span>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {validSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorState('OPEN', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  className="editorial-link inline-flex items-center gap-1 text-[#9B968D] hover:text-[#F2EFE9] transition-colors whitespace-nowrap"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
