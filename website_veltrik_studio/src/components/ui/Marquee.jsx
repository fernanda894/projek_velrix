import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { marqueeItems } from '../../data/navigationData';
import { GeometricDivider } from './BrandMark';
import { prefersReducedMotion } from '../../utils/animations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Seamless infinite horizontal marquee yang merespons kecepatan scroll secara halus.
 */
export default function Marquee() {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !trackRef.current || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocityBoost = Math.min(Math.abs(self.getVelocity()) / 680, 2.4);
          const direction = self.direction >= 0 ? 1 : -1;
          gsap.to(tween, {
            timeScale: direction * (1 + velocityBoost),
            duration: 0.35,
            overwrite: 'auto',
          });
          gsap.to(tween, {
            timeScale: direction,
            duration: 1.1,
            delay: 0.35,
            overwrite: false,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <section
      ref={sectionRef}
      aria-label="Studio Disciplines"
      className="relative py-9 sm:py-12 border-y border-[#F2EFE9]/10 bg-[#121210] overflow-hidden select-none"
    >
      <div
        ref={trackRef}
        className="flex items-center w-max will-change-transform"
      >
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {repeated.map((item, idx) => (
              <div key={`${dupIndex}-${idx}`} className="flex items-center shrink-0">
                <span
                  className={`font-display text-3xl sm:text-5xl md:text-[3.75rem] font-semibold tracking-[-0.035em] uppercase px-7 sm:px-11 leading-none transition-colors duration-300 ${
                    item.style === 'outlined'
                      ? 'text-stroke-editorial'
                      : 'text-[#F2EFE9]'
                  }`}
                >
                  {item.text}
                </span>
                <span className="text-[#E0522D] flex items-center justify-center opacity-85">
                  <GeometricDivider className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
