import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { studioData } from '../../data/studioData';
import { prefersReducedMotion } from '../../utils/animations';

const SESSION_KEY = 'veltrix_preloader_seen_v2';
const BRAND_LETTERS = ['V', 'E', 'L', 'T', 'R', 'I', 'X'];

function getPhaseLabel(percent) {
  if (percent < 28) return 'INITIALIZING CORE';
  if (percent < 62) return 'CALIBRATING VISUAL SYSTEMS';
  if (percent < 92) return 'SYNCHRONIZING ECOSYSTEM';
  return 'EXPERIENCE READY';
}

/**
 * Full-Resolution Cinematic Preloader — VELTRIX HOUSE.
 * 100% vektor tajam di segala resolusi (mobile hingga 4K/5K Retina), tanpa gambar kotak,
 * dengan animasi monogram stroke, liquid-chrome typography sweep, grid arsitektural,
 * dan transisi split-shutter sinematik.
 */
export default function Preloader({ onComplete }) {
  const [shouldRender, setShouldRender] = useState(() => {
    try {
      if (prefersReducedMotion()) return false;
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [percent, setPercent] = useState(0);

  const rootRef = useRef(null);
  const topShutterRef = useRef(null);
  const bottomShutterRef = useRef(null);
  const seamRef = useRef(null);
  const stageRef = useRef(null);
  const topBarRef = useRef(null);
  const bottomBarRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressFlareRef = useRef(null);
  const monogramStrokeRef = useRef(null);
  const monogramFillRef = useRef(null);
  const haloRef = useRef(null);
  const lettersRef = useRef([]);
  const houseRowRef = useRef(null);
  const houseLinesRef = useRef([]);
  const taglineRef = useRef(null);

  useEffect(() => {
    if (!shouldRender) {
      onComplete?.();
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const strokeEl = monogramStrokeRef.current;
      let strokeLen = 220;
      if (strokeEl && typeof strokeEl.getTotalLength === 'function') {
        strokeLen = strokeEl.getTotalLength();
        gsap.set(strokeEl, {
          strokeDasharray: strokeLen,
          strokeDashoffset: strokeLen,
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // Abaikan jika sessionStorage tidak tersedia
          }
          document.body.style.overflow = '';
          setShouldRender(false);
          onComplete?.();
        },
      });

      // 1. Frame & ambient halo entrance
      tl.fromTo(
        [topBarRef.current, bottomBarRef.current],
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.48, stagger: 0.06, ease: 'power3.out' }
      )
        .fromTo(
          haloRef.current,
          { scale: 0.72, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' },
          0.05
        )
        // 2. Vector V emblem stroke draw + metallic fill
        .to(
          strokeEl,
          {
            strokeDashoffset: 0,
            duration: 0.72,
            ease: 'power3.inOut',
          },
          0.1
        )
        .fromTo(
          monogramFillRef.current,
          { opacity: 0, scale: 0.94, transformOrigin: '50% 50%' },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' },
          0.48
        )
        // 3. Staggered full-res chrome VELTRIX wordmark reveal
        .fromTo(
          lettersRef.current.filter(Boolean),
          { yPercent: 120, rotateX: -28, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.045,
            ease: 'power4.out',
          },
          0.34
        )
        // 4. Flanking architectural hairlines + HOUSE submark + tagline
        .fromTo(
          houseLinesRef.current.filter(Boolean),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: 'power3.inOut' },
          0.62
        )
        .fromTo(
          houseRowRef.current,
          { opacity: 0, letterSpacing: '0.72em' },
          { opacity: 1, letterSpacing: '0.46em', duration: 0.68, ease: 'power3.out' },
          0.64
        )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          0.82
        )
        // 5. Precision counter 000 -> 100 + glowing rail
        .to(
          counter,
          {
            value: 100,
            duration: 1.55,
            ease: 'power3.inOut',
            onUpdate: () => setPercent(Math.round(counter.value)),
          },
          0.2
        )
        .to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: 1.55,
            ease: 'power3.inOut',
          },
          0.2
        )
        .fromTo(
          progressFlareRef.current,
          { left: '0%', opacity: 0.9 },
          { left: '100%', opacity: 1, duration: 1.55, ease: 'power3.inOut' },
          0.2
        )
        // 6. Clean hold beat at 100, then dramatic center-seam split shutter reveal
        .to(
          stageRef.current,
          {
            opacity: 0,
            scale: 0.97,
            duration: 0.36,
            ease: 'power3.in',
          },
          '+=0.12'
        )
        .fromTo(
          seamRef.current,
          { scaleX: 0, opacity: 1 },
          { scaleX: 1, opacity: 0.95, duration: 0.34, ease: 'power3.inOut' },
          '-=0.16'
        )
        .to(
          topShutterRef.current,
          { yPercent: -100, duration: 0.72, ease: 'power4.inOut' },
          '-=0.04'
        )
        .to(
          bottomShutterRef.current,
          { yPercent: 100, duration: 0.72, ease: 'power4.inOut' },
          '<'
        )
        .to(
          seamRef.current,
          { opacity: 0, duration: 0.28, ease: 'power2.out' },
          '<0.08'
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, [shouldRender, onComplete]);

  if (!shouldRender) return null;

  const formatted = String(percent).padStart(3, '0');
  const phaseLabel = getPhaseLabel(percent);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] pointer-events-auto overflow-hidden select-none"
      aria-label="Loading Veltrix House"
      role="status"
    >
      {/* Split Cinematic Obsidian Shutters (Top & Bottom) */}
      <div
        ref={topShutterRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-[#060608] border-b border-white/[0.04] will-change-transform"
      />
      <div
        ref={bottomShutterRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060608] border-t border-white/[0.04] will-change-transform"
      />

      {/* Luminous Center Seam Flash on Split Exit */}
      <div
        ref={seamRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C4B5FD] to-transparent shadow-[0_0_24px_rgba(139,92,246,0.9)] z-30 pointer-events-none"
      />

      {/* Full-Viewport Crisp Architectural Grid + Ambient Violet/Chrome Glow */}
      <div
        ref={stageRef}
        className="relative z-10 w-full h-full flex flex-col justify-between p-6 sm:p-10 md:p-14"
      >
        <div
          aria-hidden="true"
          className="preloader-grid absolute inset-0 pointer-events-none"
        />

        {/* Atmospheric Radial Aura */}
        <div
          ref={haloRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(78vw,680px)] aspect-square"
        >
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16)_0%,rgba(196,181,253,0.05)_36%,transparent_70%)] blur-2xl" />
          {/* Precision Ultra-Thin Orbital Ring */}
          <svg
            viewBox="0 0 400 400"
            className="preloader-orbit-slow absolute inset-0 w-full h-full opacity-35"
            fill="none"
          >
            <circle
              cx="200"
              cy="200"
              r="168"
              stroke="url(#preRingGrad)"
              strokeWidth="0.75"
              strokeDasharray="6 10"
            />
            <circle
              cx="200"
              cy="200"
              r="128"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="0.5"
            />
            <defs>
              <linearGradient id="preRingGrad" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Subtle Architectural Corner Viewfinder Marks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-5 left-5 sm:top-8 sm:left-8 w-4 h-4 border-t border-l border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute top-5 right-5 sm:top-8 sm:right-8 w-4 h-4 border-t border-r border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 sm:bottom-8 sm:left-8 w-4 h-4 border-b border-l border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 sm:bottom-8 sm:right-8 w-4 h-4 border-b border-r border-white/25" />

        {/* Top Telemetry Bar */}
        <div
          ref={topBarRef}
          className="relative z-20 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#A1A1AA]"
        >
          <span className="inline-flex items-center gap-2.5 text-[#F5F5F5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />
            <span>{studioData.name}</span>
          </span>
          <span className="hidden md:inline text-[#71717A]">06°12&apos;S · 106°50&apos;E</span>
          <span className="text-[#71717A]">EST. {studioData.foundedYear}</span>
        </div>

        {/* Center Full-Resolution Vector Emblem + Liquid-Chrome Wordmark */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-4">
          {/* Infinite-Resolution Geometric V Monogram SVG */}
          <svg
            viewBox="0 0 88 88"
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mb-6 sm:mb-8 overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="preVChrome" x1="10" y1="12" x2="78" y2="76" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="48%" stopColor="#E4E4E7" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="preVStroke" x1="10" y1="12" x2="78" y2="76" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>

            {/* Filled Chrome Layer */}
            <g ref={monogramFillRef}>
              <path
                d="M12 18H28.5L44 58.2L59.5 18H76L50.4 74H37.6L12 18Z"
                fill="url(#preVChrome)"
              />
              <path
                d="M37.6 74L44 58.2L50.4 74H37.6Z"
                fill="#C4B5FD"
                fillOpacity="0.72"
              />
            </g>

            {/* Animated Vector Stroke Outline */}
            <path
              ref={monogramStrokeRef}
              d="M12 18H28.5L44 58.2L59.5 18H76L50.4 74H37.6L12 18Z"
              stroke="url(#preVStroke)"
              strokeWidth="1.5"
              strokeLinejoin="miter"
            />
          </svg>

          {/* Full-Resolution Staggered Chrome VELTRIX Wordmark */}
          <div
            className="overflow-hidden py-1"
            style={{ perspective: '900px' }}
          >
            <div
              className="flex items-center justify-center font-display font-bold uppercase leading-none tracking-[0.14em] sm:tracking-[0.18em]"
              style={{ fontSize: 'clamp(2.5rem, 8.6vw, 7.2rem)' }}
            >
              {BRAND_LETTERS.map((letter, idx) => (
                <span
                  key={`${letter}-${idx}`}
                  ref={(el) => {
                    lettersRef.current[idx] = el;
                  }}
                  className="preloader-chrome-text inline-block will-change-transform"
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>

          {/* Flanked Metallic HOUSE Sub-Wordmark */}
          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-4 sm:gap-7 w-full max-w-md">
            <span
              ref={(el) => {
                houseLinesRef.current[0] = el;
              }}
              style={{ transformOrigin: 'right center' }}
              className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#8B5CF6]/80 block"
            />
            <span
              ref={houseRowRef}
              className="font-mono text-xs sm:text-sm md:text-base uppercase text-[#F5F5F5] tracking-[0.46em] pl-[0.46em]"
            >
              HOUSE
            </span>
            <span
              ref={(el) => {
                houseLinesRef.current[1] = el;
              }}
              style={{ transformOrigin: 'left center' }}
              className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#8B5CF6]/80 block"
            />
          </div>

          {/* Subtle Editorial Tagline */}
          <p
            ref={taglineRef}
            className="mt-5 font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.34em] text-[#71717A]"
          >
            {studioData.tagline}
          </p>
        </div>

        {/* Bottom High-Craft Counter & Dual-Layer Luminous Progress Rail */}
        <div ref={bottomBarRef} className="relative z-20 w-full space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.26em] text-[#C4B5FD]">
                {phaseLabel}
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#71717A]">
                {studioData.location}
              </p>
            </div>

            <div className="flex items-baseline gap-1.5 leading-none">
              <span
                className="font-display font-medium tracking-[-0.045em] text-[#F5F5F5] tabular-nums"
                style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)' }}
              >
                {formatted}
              </span>
              <span className="font-mono text-xs sm:text-sm text-[#8B5CF6] tracking-[0.15em]">
                %
              </span>
            </div>
          </div>

          {/* Precision Luminous Progress Track */}
          <div className="relative w-full h-[2px] bg-white/10 overflow-visible">
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
              className="w-full h-full bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#FFFFFF]"
            />
            <span
              ref={progressFlareRef}
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(196,181,253,0.95)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
