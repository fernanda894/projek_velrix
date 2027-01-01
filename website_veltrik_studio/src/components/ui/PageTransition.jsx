import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTopImmediate } from '../../hooks/useLenis';
import { prefersReducedMotion, setCursorState } from '../../utils/animations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Transisi halaman editorial ringan berbasis GSAP saat berpindah route.
 */
export default function PageTransition({ children }) {
  const location = useLocation();
  const contentRef = useRef(null);
  const curtainRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    setCursorState('', false);
    scrollToTopImmediate();

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });

    if (curtainRef.current) {
      tl.fromTo(
        curtainRef.current,
        { scaleY: 1, transformOrigin: 'top center', opacity: 1 },
        { scaleY: 0, duration: 0.52, ease: 'power4.inOut' }
      );
    }

    if (contentRef.current) {
      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
        '-=0.28'
      );
    }

    return () => {
      tl.kill();
    };
  }, [location.pathname]);

  return (
    <>
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ transform: 'scaleY(0)' }}
        className="fixed inset-0 z-[95] bg-[#080808] border-b border-[#8B5CF6]/40 pointer-events-none"
      />
      <div ref={contentRef}>{children}</div>
    </>
  );
}
