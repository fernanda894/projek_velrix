import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { studioData } from '../../data/studioData';
import { prefersReducedMotion } from '../../utils/animations';

const SESSION_KEY = 'veltrix_preloader_seen_v1';

/**
 * Preloader sinematik VELTRIX STUDIO — Awwwards art-directed entrance.
 * Hanya ditampilkan pada kunjungan pertama dalam satu sesi browser.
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
  const overlayRef = useRef(null);
  const logoMaskRef = useRef(null);
  const barRef = useRef(null);
  const bottomRef = useRef(null);
  const topRef = useRef(null);

  useEffect(() => {
    if (!shouldRender) {
      onComplete?.();
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const counter = { value: 0 };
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

    tl.fromTo(
      logoMaskRef.current,
      { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4, scale: 1.04 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
        duration: 0.72,
        ease: 'power4.out',
      }
    )
      .to(
        counter,
        {
          value: 100,
          duration: 1.15,
          ease: 'power3.inOut',
          onUpdate: () => setPercent(Math.round(counter.value)),
        },
        '-=0.42'
      )
      .to(
        barRef.current,
        {
          scaleX: 1,
          duration: 1.15,
          ease: 'power3.inOut',
        },
        '<'
      )
      .to([logoMaskRef.current, topRef.current, bottomRef.current], {
        y: -26,
        opacity: 0,
        duration: 0.44,
        stagger: 0.04,
        ease: 'power3.in',
      })
      .to(
        overlayRef.current,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.78,
          ease: 'power4.inOut',
        },
        '-=0.18'
      );

    return () => {
      document.body.style.overflow = '';
      tl.kill();
    };
  }, [shouldRender, onComplete]);

  if (!shouldRender) return null;

  const formatted = String(percent).padStart(3, '0');

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[200] bg-[#080808] flex flex-col justify-between p-6 sm:p-10 md:p-14"
      aria-label="Loading Veltrix Studio"
      role="status"
    >
      {/* Top Coordinates Bar */}
      <div
        ref={topRef}
        className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#71717A]"
      >
        <span>{studioData.name}</span>
        <span className="hidden sm:inline">06°12&apos;S 106°50&apos;E</span>
        <span>EST. {studioData.foundedYear}</span>
      </div>

      {/* Centered Chrome Wordmark Reveal */}
      <div className="flex flex-col items-center justify-center gap-6">
        <div ref={logoMaskRef} className="overflow-hidden">
          <img
            src={studioData.assets.logoImage}
            alt="Veltrix Studio"
            className="brand-logo-chrome w-60 sm:w-80 md:w-96 h-auto object-contain select-none"
          />
        </div>
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#71717A]">
          {studioData.tagline}
        </p>
      </div>

      {/* Bottom Counter & Hairline Progress */}
      <div ref={bottomRef} className="w-full space-y-5">
        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
            {studioData.location}
          </span>
          <span className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.04em] text-[#F5F5F5] tabular-nums leading-none">
            {formatted}
          </span>
        </div>
        <div className="w-full h-[1px] bg-white/10 overflow-hidden">
          <div
            ref={barRef}
            style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
            className="w-full h-full bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#F5F5F5]"
          />
        </div>
      </div>
    </div>
  );
}
