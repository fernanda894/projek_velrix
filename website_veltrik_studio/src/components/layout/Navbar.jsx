import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { navLinks, navCta } from '../../data/navigationData';
import { studioData } from '../../data/studioData';
import { MARKET_WEB_URL } from '../../services/marketApi';
import { VMonogram } from '../ui/BrandMark';
import MagneticButton from '../ui/MagneticButton';
import { prefersReducedMotion, setCursorState } from '../../utils/animations';

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const mobileLinksRef = useRef([]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY || 0;
      setIsScrolled(currentY > 36);

      if (!mobileOpen) {
        if (currentY > 140 && currentY - lastScrollY.current > 8) {
          setIsHidden(true);
        } else if (lastScrollY.current - currentY > 6 || currentY < 80) {
          setIsHidden(false);
        }
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      if (!prefersReducedMotion() && mobileLinksRef.current.length) {
        gsap.fromTo(
          mobileLinksRef.current.filter(Boolean),
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.055,
            ease: 'power4.out',
            delay: 0.08,
          }
        );
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const validSocials = studioData.socials.filter((s) => Boolean(s.url));

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-500 ease-expo ${
          isHidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          isScrolled || mobileOpen
            ? 'bg-[#080808]/88 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="site-container h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
          {/* Left: Geometric V Monogram + Refined Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 shrink-0"
            onMouseEnter={() => setCursorState('HOME', true)}
            onMouseLeave={() => setCursorState('', false)}
            aria-label="Veltrix Studio Home"
          >
            <VMonogram className="w-7 h-7 transition-transform duration-500 ease-expo group-hover:scale-105" />
            <div className="flex items-baseline gap-2 leading-none">
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.2em] uppercase text-[#F5F5F5]">
                VELTRIX
              </span>
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#71717A] group-hover:text-[#C4B5FD] transition-colors">
                STUDIO
              </span>
            </div>
          </Link>

          {/* Center: Minimal Swiss Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-9 xl:gap-11">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onMouseEnter={() => setCursorState('', true)}
                onMouseLeave={() => setCursorState('', false)}
                className={({ isActive }) =>
                  `editorial-link font-mono text-[11px] uppercase tracking-[0.2em] py-1 transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F5F5F5]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="inline-flex items-center gap-2" data-active={isActive ? 'true' : 'false'}>
                    {isActive && (
                      <span
                        className="w-1 h-1 rounded-full bg-[#8B5CF6]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}

            <a
              href={MARKET_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorState('MARKET', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="editorial-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] py-1 text-[#C4B5FD] hover:text-[#F5F5F5] transition-colors duration-300"
            >
              <span>Market</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </nav>

          {/* Right: Editorial Magnetic CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton strength={0.25}>
                <Link
                  to={navCta.to}
                  onMouseEnter={() => setCursorState('INQUIRE', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  className="group inline-flex items-center gap-2.5 px-5 py-2.5 border border-white/20 hover:bg-[#F5F5F5] hover:border-[#F5F5F5] hover:text-[#080808] text-[#F5F5F5] font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-400 ease-expo"
                >
                  <span>{navCta.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>
            </div>

            {/* Mobile Minimal Hairline Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative inline-flex items-center gap-3 px-3.5 h-10 border border-white/15 bg-[#080808]/80 text-[#F5F5F5]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                {mobileOpen ? 'Close' : 'Menu'}
              </span>
              <span className="flex flex-col items-center justify-center gap-1.5 w-4">
                <span
                  className={`block w-4 h-[1px] bg-[#F5F5F5] transition-transform duration-300 ease-expo ${
                    mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block w-4 h-[1px] bg-[#F5F5F5] transition-transform duration-300 ease-expo ${
                    mobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Art-Directed Mobile Navigation Overlay */}
      <div
        id="mobile-navigation-overlay"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[75] lg:hidden bg-[#080808] transition-all duration-500 ease-expo flex flex-col justify-between pt-24 pb-8 px-6 sm:px-10 overflow-y-auto ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-white/10 mt-4">
          {[...navLinks, navCta].map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              tabIndex={mobileOpen ? 0 : -1}
              ref={(el) => {
                mobileLinksRef.current[idx] = el;
              }}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-baseline justify-between py-4 sm:py-5 border-b border-white/10 transition-colors ${
                  isActive ? 'text-[#C4B5FD]' : 'text-[#F5F5F5] hover:text-[#C4B5FD]'
                }`
              }
            >
              <span className="font-display text-[2.2rem] sm:text-5xl font-medium tracking-[-0.035em] uppercase leading-none">
                {item.label}
              </span>
              <span className="font-mono text-[11px] text-[#71717A] tracking-[0.22em]">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </NavLink>
          ))}

          <a
            href={MARKET_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileOpen ? 0 : -1}
            className="group flex items-baseline justify-between py-4 sm:py-5 border-b border-white/10 text-[#C4B5FD] hover:text-[#F5F5F5] transition-colors"
          >
            <span className="font-display text-[2.2rem] sm:text-5xl font-medium tracking-[-0.035em] uppercase leading-none inline-flex items-center gap-3">
              Market
              <ArrowUpRight className="w-6 h-6" />
            </span>
            <span className="font-mono text-[11px] text-[#71717A] tracking-[0.22em]">STORE</span>
          </a>
        </nav>

        <div className="pt-8 mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-2">
              Direct Contact
            </p>
            <a
              href={`mailto:${studioData.contact.email}`}
              tabIndex={mobileOpen ? 0 : -1}
              className="block font-display text-lg text-[#F5F5F5] hover:text-[#C4B5FD]"
            >
              {studioData.contact.email}
            </a>
            <p className="font-mono text-[11px] text-[#71717A] mt-1">{studioData.location}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-2">
              Elsewhere
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {validSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={mobileOpen ? 0 : -1}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-[#F5F5F5] inline-flex items-center gap-1"
                >
                  {social.name}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
