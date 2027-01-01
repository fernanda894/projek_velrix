import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { studioData } from '../data/studioData';
import Button from '../components/ui/Button';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import { getJakartaTime, setCursorState } from '../utils/animations';

gsap.registerPlugin(ScrollTrigger);

/**
 * HERO SECTION — Awwwards Art-Directed Composition.
 * Objek sculptural dark-chrome V menyatu sempurna ke bidang obsidian #080808
 * tanpa overlap logo atau bingkai kotak, dengan ritme tipografi editorial
 * yang presisi di desktop, tablet, dan mobile (320px–1920px).
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const sculptureRef = useRef(null);
  const sculptureStageRef = useRef(null);
  const [jakartaTime, setJakartaTime] = useState(() => getJakartaTime());
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();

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
          { yPercent: 112, skewY: 1.8 },
          { yPercent: 0, skewY: 0, duration: 0.82, stagger: 0.08 },
          0.12
        )
        .fromTo(
          '.hero-sculpture-enter',
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' },
          0.14
        )
        .fromTo(
          '.hero-body-reveal',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 },
          0.32
        );

      if (sculptureStageRef.current) {
        gsapInstance.to(sculptureStageRef.current, {
          yPercent: 14,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    []
  );

  useEffect(() => {
    if (isTouch || reducedMotion || !sectionRef.current || !sculptureRef.current) {
      return undefined;
    }

    const xTo = gsap.quickTo(sculptureRef.current, 'x', { duration: 1.1, ease: 'power3.out' });
    const yTo = gsap.quickTo(sculptureRef.current, 'y', { duration: 1.1, ease: 'power3.out' });
    const rotTo = gsap.quickTo(sculptureRef.current, 'rotation', {
      duration: 1.3,
      ease: 'power3.out',
    });

    const handleMove = (e) => {
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 30);
      yTo(ny * 22);
      rotTo(nx * 3);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
      rotTo(0);
    };

    const el = sectionRef.current;
    el.addEventListener('mousemove', handleMove, { passive: true });
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [isTouch, reducedMotion]);

  const validSocials = studioData.socials.filter((s) => Boolean(s.url) && s.name !== 'WhatsApp');

  return (
    <section
      ref={sectionRef}
      aria-label="Veltrix Studio Hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-8 sm:pb-10 overflow-hidden bg-[#080808]"
    >
      {/* Pure Unobstructed Sculptural Dark-Chrome Monolith (Screen-blended into #080808) */}
      <div
        ref={sculptureStageRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center justify-end absolute inset-y-0 right-[-2vw] lg:right-[2vw] xl:right-[4vw] w-[54vw] lg:w-[44vw] max-w-[680px] z-[1]"
      >
        <div className="absolute right-[16%] top-[24%] w-[340px] h-[340px] rounded-full bg-[#8B5CF6]/[0.09] blur-[130px]" />

        <div
          ref={sculptureRef}
          className="hero-sculpture-enter relative w-full aspect-square will-change-transform"
        >
          <img
            src={studioData.assets.heroArtwork}
            alt=""
            fetchPriority="high"
            className="hero-sculpture-mask w-full h-full object-contain mix-blend-screen opacity-95 select-none"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="site-container relative z-10 flex-1 flex flex-col justify-between gap-8 lg:gap-12">
        {/* Top Swiss Metadata Rail */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="hero-meta-reveal font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[#F5F5F5]">{studioData.hero.topLabelLine1}</span>
              <span className="hidden sm:inline text-white/25">/</span>
              <span className="text-[#71717A]">{studioData.hero.topLabelLine2}</span>
            </div>

            <div className="hero-meta-reveal inline-flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C4B5FD] shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
              <span>{studioData.availability.label}</span>
            </div>
          </div>
          <div className="hero-rule editorial-rule" />
        </div>

        {/* Center Monumental Asymmetrical Composition */}
        <div className="my-auto py-2 sm:py-6">
          <div className="max-w-5xl">
            <h1 className="display-hero uppercase text-[#F5F5F5]">
              <span className="reveal-mask">
                <span className="hero-line-inner block">
                  {studioData.hero.headlineLines[0]}
                </span>
              </span>
              <span className="reveal-mask">
                <span className="hero-line-inner block md:pl-[7vw] text-[#C4B5FD]">
                  {studioData.hero.headlineLines[1]}
                </span>
              </span>
              <span className="reveal-mask">
                <span className="hero-line-inner block">
                  {studioData.hero.headlineLines[2]}
                </span>
              </span>
            </h1>
          </div>

          {/* Mobile-Only Seamless Sculptural Showcase */}
          <div className="md:hidden my-6 flex justify-center">
            <div className="hero-sculpture-enter relative w-[70vw] max-w-[270px] aspect-square">
              <img
                src={studioData.assets.heroArtwork}
                alt="Sculptural dark chrome geometric V visual artwork for Veltrix Studio"
                fetchPriority="high"
                className="hero-sculpture-mask w-full h-full object-contain mix-blend-screen"
              />
            </div>
          </div>

          {/* Editorial Sub-Row: Statement + Action Controls */}
          <div className="mt-6 sm:mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-12 gap-7 items-end">
            <div className="md:col-span-6 lg:col-span-5 hero-body-reveal space-y-3">
              <p className="text-[#A1A1AA] text-sm sm:text-base lg:text-lg leading-[1.68] max-w-md font-light">
                {studioData.hero.description}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                {studioData.hero.brandStatement.join(' ')} — EST. {studioData.foundedYear}
              </p>
            </div>

            <div className="md:col-span-6 lg:col-span-7 hero-body-reveal flex flex-wrap items-center gap-4 sm:gap-7 md:justify-end">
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
          </div>
        </div>

        {/* Bottom Architectural Telemetry Rail — Safe right clearance from floating VELTRIX AI button */}
        <div className="space-y-4">
          <div className="hero-rule editorial-rule" />
          <div className="hero-body-reveal flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pr-0 md:pr-36 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
            {/* Refined Animated Hairline Scroll Cue */}
            <a
              href="#about-studio"
              onMouseEnter={() => setCursorState('SCROLL', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="inline-flex items-center gap-3 text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors shrink-0"
            >
              <span
                aria-hidden="true"
                className="relative w-[1px] h-5 bg-white/15 overflow-hidden block"
              >
                <span className="scroll-line-sweep absolute inset-0 bg-[#8B5CF6] block" />
              </span>
              <span>Scroll to Explore</span>
            </a>

            {/* Live Local Time Jakarta */}
            <div className="text-[#A1A1AA] tabular-nums whitespace-nowrap">
              <span className="text-[#71717A] mr-2">Jakarta</span>
              <span className="text-[#F5F5F5]">{jakartaTime} WIB</span>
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
                  className="editorial-link inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors whitespace-nowrap"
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
