import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useIsTouchDevice, usePrefersReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Custom Desktop Cursor — otomatis nonaktif di layar sentuh dan reduced-motion.
 * Mendukung status label interaktif: VIEW PROJECT, VIEW PROFILE, EXPLORE, OPEN.
 */
export default function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorInfo, setCursorInfo] = useState({ label: '', active: false });
  const [visible, setVisible] = useState(false);

  const enabled = !isTouch && !reducedMotion;

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.body.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'power3.out' });

    const handleMove = (e) => {
      setVisible(true);
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const handleCustomState = (e) => {
      const detail = e.detail || {};
      setCursorInfo({
        label: detail.label || '',
        active: Boolean(detail.active),
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('veltrix:cursor', handleCustomState);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('veltrix:cursor', handleCustomState);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorInfo.label);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[120] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Small center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F5F5] transition-opacity duration-200 ${
          hasLabel ? 'w-1.5 h-1.5 opacity-0' : 'w-2 h-2 opacity-100'
        }`}
      />

      {/* Outer ring or pill label */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-300 ease-expo ${
          hasLabel
            ? 'px-3.5 py-1.5 rounded-full bg-[#F5F5F5] text-[#080808] border border-[#F5F5F5] shadow-[0_8px_30px_rgba(139,92,246,0.28)]'
            : cursorInfo.active
              ? 'w-12 h-12 rounded-full border border-[#8B5CF6] bg-[#8B5CF6]/10'
              : 'w-9 h-9 rounded-full border border-white/30 bg-transparent'
        }`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap">
            {cursorInfo.label}
          </span>
        )}
      </div>
    </div>
  );
}
