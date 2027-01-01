import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { setCursorState } from '../utils/animations';

/**
 * Editorial Case Study Showcase Card — fotografi 100% bersih tanpa badge
 * menutupi gambar; metadata ditata rapi di rel tipografi atas & bawah.
 */
export default function ProjectCard({ project, variant = 'standard', eager = false }) {
  const isWide = variant === 'wide';

  return (
    <article className="group relative">
      <Link
        to={`/work/${project.slug}`}
        onMouseEnter={() => setCursorState('VIEW PROJECT', true)}
        onMouseLeave={() => setCursorState('', false)}
        className="block focus-visible:outline-[#E0522D]"
        aria-label={`View ${project.name} case study (${project.category})`}
      >
        {/* Top Swiss Metadata Rail (Outside Photography) */}
        <div className="flex items-center justify-between gap-4 pb-3.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
          <div className="flex items-center gap-3 text-[#635F57] group-hover:text-[#F2EFE9] transition-colors">
            <span className="text-[#E0522D]">{project.index}</span>
            <span>{project.category}</span>
          </div>
          <div className="flex items-center gap-3 text-[#635F57]">
            {project.isConcept && (
              <span className="text-[#D6C7B2]">
                {project.conceptLabel || 'Concept Project'}
              </span>
            )}
            <span className="text-[#F2EFE9]/20">/</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
        </div>

        {/* Pure Unobstructed Photography Frame with Parallax */}
        <div
          className={`project-media-reveal relative w-full overflow-hidden bg-[#1A1917] ${
            isWide ? 'aspect-[16/10] lg:aspect-[16/8.2]' : 'aspect-[16/10.5]'
          }`}
        >
          <img
            src={project.thumbnail}
            alt={`${project.name} — ${project.category}`}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
            className="project-parallax-img w-full h-[112%] -mt-[6%] object-cover scale-100 group-hover:scale-[1.055] transition-transform duration-[950ms] ease-expo will-change-transform"
          />
        </div>

        {/* Sweeping Hairline Rule */}
        <div className="relative h-[1px] w-full bg-[#F2EFE9]/10 mt-5 overflow-hidden">
          <div className="absolute inset-0 bg-[#E0522D] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-expo" />
        </div>

        {/* Bottom Editorial Title & Summary */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.038em] text-[#F2EFE9] transition-transform duration-500 ease-expo group-hover:translate-x-2 leading-none">
              {project.name}
            </h3>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-6">
            <p
              className={`text-sm text-[#9B968D] leading-relaxed font-light ${
                isWide ? 'max-w-md sm:text-right' : 'hidden xl:block max-w-xs text-right'
              }`}
            >
              {project.shortDescription}
            </p>
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B968D] group-hover:text-[#F2EFE9] transition-colors shrink-0"
            >
              <span className="hidden sm:inline">Case</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-400 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
