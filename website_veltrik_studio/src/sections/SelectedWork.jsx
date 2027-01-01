import React, { useRef } from 'react';
import { projectData } from '../data/projectData';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/ui/Button';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';

/**
 * 03 / SELECTED WORK — Alternating full-width & asymmetrical two-column
 * editorial archive with GSAP clip-path curtain reveals & scroll parallax.
 */
export default function SelectedWork() {
  const sectionRef = useRef(null);
  const [firstProject, secondProject, thirdProject, fourthProject] = projectData;

  useGSAPAnimations(
    sectionRef,
    (gsap) => {
      gsap.utils.toArray('.work-reveal-block').forEach((block) => {
        const media = block.querySelector('.project-media-reveal');
        const img = block.querySelector('.project-parallax-img');

        gsap.fromTo(
          block,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(10% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: block,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="section-spacing bg-[#121210] border-y border-[#F2EFE9]/10"
    >
      <div className="site-container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-7 space-y-5">
            <span className="section-label">03 / SELECTED WORK</span>
            <h2 id="selected-work-heading" className="display-section text-[#F2EFE9]">
              Work that
              <br />
              <span className="display-hero-serif text-[1.12em] font-normal">
                speaks for itself.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <p className="text-[#9B968D] text-sm sm:text-base lg:text-right max-w-md font-light leading-relaxed">
              Four internal concept studies illustrating our standard for digital products, brand systems, SaaS interfaces, and architectural web craft.
            </p>
            <Button to="/work" variant="ghost" cursorLabel="ALL WORK">
              View All Projects
            </Button>
          </div>
        </div>

        {/* Alternating Full-Width + Asymmetrical Split + Full-Width */}
        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {firstProject && (
            <div className="work-reveal-block">
              <ProjectCard project={firstProject} variant="wide" />
            </div>
          )}

          {(secondProject || thirdProject) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
              {secondProject && (
                <div className="work-reveal-block lg:col-span-6">
                  <ProjectCard project={secondProject} variant="standard" />
                </div>
              )}
              {thirdProject && (
                <div className="work-reveal-block lg:col-span-6 lg:mt-24">
                  <ProjectCard project={thirdProject} variant="standard" />
                </div>
              )}
            </div>
          )}

          {fourthProject && (
            <div className="work-reveal-block">
              <ProjectCard project={fourthProject} variant="wide" />
            </div>
          )}
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-20 sm:mt-24 pt-10 border-t border-[#F2EFE9]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#635F57]">
            Archive Note — All featured entries are clearly labeled concept studies.
          </p>
          <Button to="/work" variant="primary" cursorLabel="EXPLORE">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
