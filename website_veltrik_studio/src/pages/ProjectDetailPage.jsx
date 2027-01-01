import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projectData, getProjectBySlug } from '../data/projectData';
import { teamData } from '../data/teamData';
import Button from '../components/ui/Button';
import RelatedMarketAssets from '../components/RelatedMarketAssets';
import NotFoundPage from './NotFoundPage';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';
import { setCursorState } from '../utils/animations';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const pageRef = useRef(null);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — ${project.category} | VELTRIX HOUSE`;
    } else {
      document.title = 'Project Not Found — VELTRIX HOUSE';
    }
  }, [project]);

  useGSAPAnimations(
    pageRef,
    (gsap) => {
      gsap.fromTo(
        '.case-hero-reveal',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'power4.out' }
      );

      gsap.fromTo(
        '.case-cover-frame',
        { clipPath: 'inset(10% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out', delay: 0.15 }
      );
    },
    [slug]
  );

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIdx = projectData.findIndex((p) => p.slug === project.slug);
  const prevProject = projectData[(currentIdx - 1 + projectData.length) % projectData.length];
  const nextProject = projectData[(currentIdx + 1) % projectData.length];
  const involvedMembers = project.teamSlugs
    .map((memberSlug) => teamData.find((m) => m.slug === memberSlug))
    .filter(Boolean);

  return (
    <article ref={pageRef} className="pt-28 sm:pt-36 bg-[#0B0B0A]">
      <div className="site-container">
        {/* Top Breadcrumb Rail */}
        <div className="pb-7 border-b border-[#F2EFE9]/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/work"
            onMouseEnter={() => setCursorState('BACK', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="editorial-link inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9B968D] hover:text-[#F2EFE9] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>

          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-[#635F57] tabular-nums">
              Case {project.index} / {project.year}
            </span>
            {project.isConcept && (
              <span className="text-[#D6C7B2]">
                {project.conceptLabel || 'Concept Project'}
              </span>
            )}
          </div>
        </div>

        {/* Monograph Opening */}
        <header className="py-12 sm:py-16 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4 case-hero-reveal">
              <span className="section-label">{project.category}</span>
              <h1 className="display-hero uppercase text-[#F2EFE9]">{project.name}</h1>
            </div>

            <div className="lg:col-span-5 space-y-6 case-hero-reveal pb-1">
              <p className="text-[#D8D3C8] text-base sm:text-lg leading-relaxed font-light">
                {project.description}
              </p>
              {project.liveUrl && (
                <Button href={project.liveUrl} variant="primary" size="sm" cursorLabel="LIVE SITE">
                  Visit Live Website
                </Button>
              )}
            </div>
          </div>

          {/* Unobstructed Widescreen Cover */}
          <div className="case-cover-frame relative aspect-[16/9] lg:aspect-[16/8.2] w-full overflow-hidden bg-[#121210]">
            <img
              src={project.thumbnail}
              alt={`${project.name} — ${project.category}`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Swiss Metadata Specification Bar */}
          <dl className="case-hero-reveal grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-y border-[#F2EFE9]/10">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-2">
                Classification
              </dt>
              <dd className="font-display text-base text-[#F2EFE9] m-0">{project.clientType}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-2">
                Year
              </dt>
              <dd className="font-display text-base text-[#F2EFE9] m-0 tabular-nums">{project.year}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-2">
                Disciplines
              </dt>
              <dd className="font-display text-base text-[#F2EFE9] m-0">
                {project.filterCategories.join(' / ')}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-2">
                Stack
              </dt>
              <dd className="font-mono text-xs text-[#D6C7B2] leading-relaxed m-0">
                {project.technologies.join(' · ')}
              </dd>
            </div>
          </dl>
        </header>

        {/* Live Bridge to Veltrix Market if this Case Study has downloadable assets */}
        <RelatedMarketAssets projectSlug={project.slug} projectName={project.name} />

        {/* Narrative Chapters & Borderless Deliverables Rail */}
        <section className="py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-14 border-b border-[#F2EFE9]/10">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6">
            <span className="section-label">DELIVERABLES</span>
            <ul className="border-t border-[#F2EFE9]/10">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-3.5 border-b border-[#F2EFE9]/10 text-sm text-[#D8D3C8] flex items-center gap-3 font-light"
                >
                  <span className="w-2 h-[1px] bg-[#E0522D] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8 space-y-14">
            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E0522D]">
                Chapter 01
              </span>
              <h2 className="display-heading text-[#F2EFE9]">The Challenge</h2>
              <p className="text-[#9B968D] text-base sm:text-lg leading-[1.8] font-light">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-[#F2EFE9]/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E0522D]">
                Chapter 02
              </span>
              <h2 className="display-heading text-[#F2EFE9]">Creative & Technical Approach</h2>
              <p className="text-[#9B968D] text-base sm:text-lg leading-[1.8] font-light">
                {project.approach}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-[#F2EFE9]/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E0522D]">
                Chapter 03
              </span>
              <h2 className="display-heading text-[#F2EFE9]">Concept Outcome</h2>
              <p className="text-[#9B968D] text-base sm:text-lg leading-[1.8] font-light">
                {project.outcome}
              </p>
            </div>
          </div>
        </section>

        {/* Visual Archive Spreads */}
        {project.gallery?.length > 0 && (
          <section className="py-14 sm:py-20 space-y-12 border-b border-[#F2EFE9]/10">
            <span className="section-label">VISUAL ARCHIVE</span>
            <div className="space-y-14">
              {project.gallery.map((item, idx) => (
                <figure key={idx} className="space-y-4">
                  <div className="overflow-hidden bg-[#121210]">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full max-h-[76vh] object-cover"
                    />
                  </div>
                  <figcaption className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#635F57]">
                    FIG. {String(idx + 1).padStart(2, '0')} — {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Editorial Team Credits Rows */}
        {involvedMembers.length > 0 && (
          <section className="py-14 sm:py-20 space-y-10 border-b border-[#F2EFE9]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="section-label mb-3">CREDITS</span>
                <h2 className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#F2EFE9] mt-2">
                  Team Members Involved
                </h2>
              </div>
              <Link
                to="/team"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-[#9B968D] hover:text-[#F2EFE9]"
              >
                Full House Team
              </Link>
            </div>

            <div className="border-t border-[#F2EFE9]/10">
              {involvedMembers.map((member) => (
                <Link
                  key={member.id}
                  to={`/team/${member.slug}`}
                  onMouseEnter={() => setCursorState('VIEW PROFILE', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  className="group py-5 border-b border-[#F2EFE9]/10 hover:border-[#E0522D] transition-colors flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      style={{ objectPosition: member.photoPosition || '50% 25%' }}
                      className="w-12 h-14 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-xl sm:text-2xl text-[#F2EFE9] group-hover:translate-x-1.5 transition-transform duration-400 truncate">
                        {member.name}
                      </p>
                      <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#635F57] truncate mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#635F57] group-hover:text-[#D6C7B2] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Full-Width Split Next / Previous Project Nav */}
        <nav
          aria-label="Project navigation"
          className="grid grid-cols-1 sm:grid-cols-2"
        >
          <Link
            to={`/work/${prevProject.slug}`}
            onMouseEnter={() => setCursorState('PREVIOUS', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="group py-12 sm:pr-8 border-b sm:border-b-0 sm:border-r border-[#F2EFE9]/10 flex items-end justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-3">
                <ArrowLeft className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" />
                Previous Case
              </span>
              <p className="font-display text-3xl sm:text-4xl text-[#F2EFE9] group-hover:text-[#D6C7B2] transition-colors">
                {prevProject.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#635F57] mt-1">
                {prevProject.category}
              </p>
            </div>
            <span className="font-mono text-xs text-[#635F57]">{prevProject.index}</span>
          </Link>

          <Link
            to={`/work/${nextProject.slug}`}
            onMouseEnter={() => setCursorState('NEXT', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="group py-12 sm:pl-8 flex items-end justify-between gap-4 sm:text-right sm:flex-row-reverse"
          >
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-3">
                Next Case
                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <p className="font-display text-3xl sm:text-4xl text-[#F2EFE9] group-hover:text-[#D6C7B2] transition-colors">
                {nextProject.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#635F57] mt-1">
                {nextProject.category}
              </p>
            </div>
            <span className="font-mono text-xs text-[#635F57]">{nextProject.index}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
