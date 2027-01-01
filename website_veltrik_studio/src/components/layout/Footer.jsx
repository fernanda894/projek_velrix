import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { studioData } from '../../data/studioData';
import { navLinks, navCta } from '../../data/navigationData';
import { MARKET_WEB_URL } from '../../services/marketApi';
import { VMonogram } from '../ui/BrandMark';
import MagneticButton from '../ui/MagneticButton';
import { scrollToTopSmooth } from '../../hooks/useLenis';
import { useGSAPAnimations } from '../../hooks/useGSAPAnimations';
import { getJakartaTime, setCursorState } from '../../utils/animations';

export default function Footer() {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const [jakartaTime, setJakartaTime] = useState(() => getJakartaTime());
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setJakartaTime(getJakartaTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAPAnimations(
    footerRef,
    (gsap) => {
      if (!wordmarkRef.current) return;
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 38, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 88%',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        }
      );
    },
    []
  );

  const validSocials = studioData.socials.filter((s) => Boolean(s.url));

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0B0B0A] border-t border-[#F2EFE9]/10 pt-20 sm:pt-28 pb-8 overflow-hidden"
    >
      <div className="site-container">
        {/* Top Swiss Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 pb-16 sm:pb-24 border-b border-[#F2EFE9]/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3.5">
                <VMonogram className="w-7 h-7" />
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9B968D]">
                  {studioData.tagline}
                </span>
              </div>
              <p className="text-[#9B968D] max-w-sm text-sm sm:text-base leading-relaxed font-light">
                {studioData.hero.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-[#635F57] uppercase tracking-[0.18em]">
              <span>{studioData.location}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#F2EFE9] tabular-nums">JKT {jakartaTime} WIB</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57] mb-6">
              Sitemap
            </p>
            <ul className="space-y-3">
              {[...navLinks, navCta].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onMouseEnter={() => setCursorState('', true)}
                    onMouseLeave={() => setCursorState('', false)}
                    className="editorial-link font-display text-lg sm:text-xl text-[#D8D3C8] hover:text-[#F2EFE9] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={MARKET_WEB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorState('MARKET', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  className="editorial-link inline-flex items-center gap-1.5 font-display text-lg sm:text-xl text-[#D6C7B2] hover:text-[#F2EFE9] transition-colors"
                >
                  <span>Veltrix Market</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct & Socials Column */}
          <div className="md:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57] mb-6">
                New Business
              </p>
              <a
                href={`mailto:${studioData.contact.email}`}
                onMouseEnter={() => setCursorState('EMAIL', true)}
                onMouseLeave={() => setCursorState('', false)}
                className="editorial-link font-display text-xl sm:text-2xl text-[#F2EFE9] hover:text-[#D6C7B2] break-all"
              >
                {studioData.contact.email}
              </a>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
                {validSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setCursorState('OPEN', true)}
                    onMouseLeave={() => setCursorState('', false)}
                    className="editorial-link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B968D] hover:text-[#F2EFE9] transition-colors"
                  >
                    {social.name}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 pt-4">
              <MagneticButton strength={0.28}>
                <button
                  type="button"
                  onClick={scrollToTopSmooth}
                  onMouseEnter={() => setCursorState('TOP', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  aria-label="Back to top"
                  className="group inline-flex items-center gap-3 pb-1.5 border-b border-[#F2EFE9]/25 hover:border-[#E0522D] text-[11px] font-mono uppercase tracking-[0.22em] text-[#F2EFE9] hover:text-[#D6C7B2] transition-colors"
                >
                  <span>Back to Top</span>
                  <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Massive Oversized Editorial Wordmark */}
        <div className="pt-8 sm:pt-12 pb-6 sm:pb-10 overflow-hidden select-none">
          <div ref={wordmarkRef} className="w-full text-center">
            <span
              className="block font-display font-bold uppercase leading-[0.8] tracking-[-0.06em] text-[#F2EFE9]"
              style={{ fontSize: 'clamp(3.8rem, 18.2vw, 23rem)' }}
            >
              VELTRIX
            </span>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 border-t border-[#F2EFE9]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#635F57]">
          <p>
            © {currentYear} {studioData.name} · Part of Veltrix Ecosystem. All Rights Reserved.
          </p>
          <p className="text-[#9B968D]">{studioData.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
