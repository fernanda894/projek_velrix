import React, { useRef } from 'react';
import { studioData } from '../data/studioData';
import Button from '../components/ui/Button';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';

/**
 * 01 / THE STUDIO — Asymmetrical Swiss Editorial Introduction.
 * Kolom kiri menyajikan pernyataan besar & rel fakta vertikal tipis;
 * kolom kanan menampilkan manifesto word-by-word scroll reveal dan foto studio penuh.
 */
export default function About({ showButton = true }) {
  const sectionRef = useRef(null);
  const words = studioData.about.leadDescription.split(' ');

  useGSAPAnimations(
    sectionRef,
    (gsap) => {
      gsap.fromTo(
        '.about-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.035,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-lead-paragraph',
            start: 'top 84%',
            end: 'bottom 56%',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '.about-image-frame',
        { clipPath: 'inset(12% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.about-image-frame',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-parallax-img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-image-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    },
    []
  );

  return (
    <section
      id="about-studio"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-spacing bg-[#080808]"
    >
      <div className="site-container">
        <div className="mb-12 sm:mb-16">
          <span className="section-label">{studioData.about.sectionLabel}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (5 cols): Monumental Heading + Editorial Vertical Facts Table */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <h2 id="about-heading" className="display-section text-[#F5F5F5]">
              {studioData.about.headingLines.map((line, i) => (
                <span
                  key={line}
                  className={`block ${i === 2 ? 'text-[#C4B5FD]' : ''}`}
                >
                  {line}
                </span>
              ))}
            </h2>

            {/* Swiss Hairline Specification List (editable in src/data/studioData.js) */}
            <dl className="border-t border-white/10">
              {studioData.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 border-b border-white/10 flex items-baseline justify-between gap-4"
                >
                  <dt className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#71717A]">
                    {fact.label}
                  </dt>
                  <dd className="font-display text-base sm:text-lg font-medium text-[#F5F5F5] m-0">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {showButton && (
              <div>
                <Button to="/about" variant="ghost" cursorLabel="ABOUT US">
                  About Us
                </Button>
              </div>
            )}
          </div>

          {/* Right Column (7 cols): Scroll-Lit Manifesto + Pure Architectural Studio Photography */}
          <div className="lg:col-span-7 space-y-10 lg:pl-4">
            <p className="about-lead-paragraph font-display text-2xl sm:text-3xl md:text-[2.1rem] leading-[1.28] tracking-[-0.024em] text-[#F5F5F5]">
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="about-word inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </p>

            <div>
              <div className="about-image-frame relative aspect-[16/10.5] w-full overflow-hidden bg-[#101010]">
                <img
                  src={studioData.assets.workspacePhoto}
                  alt="Veltrix Studio creative workspace interior in Jakarta"
                  loading="lazy"
                  decoding="async"
                  className="about-parallax-img w-full h-[114%] -mt-[7%] object-cover"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                <span>FIG. 01 — Studio Environment</span>
                <span>{studioData.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
