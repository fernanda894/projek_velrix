import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { projectData, projectCategories } from '../data/projectData';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/ui/Button';
import { setCursorState } from '../utils/animations';

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'index'
  const [hoveredProject, setHoveredProject] = useState(projectData[0] || null);

  useEffect(() => {
    document.title = 'Work & Concept Case Studies — VELTRIX HOUSE';
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projectData;
    return projectData.filter((project) =>
      project.filterCategories.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <div className="pt-28 sm:pt-36 bg-[#0B0B0A]">
      {/* Archive Header */}
      <section className="site-container pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#F2EFE9]/10">
          <span className="section-label">SELECTED ARCHIVE</span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#635F57]">
            Internal Concept Explorations
          </span>
        </div>

        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="display-hero uppercase text-[#F2EFE9]">
              WORK THAT
              <br />
              <span className="display-hero-serif normal-case text-[1.12em] font-normal">
                speaks clearly.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2 space-y-2">
            <p className="text-[#9B968D] text-base leading-relaxed font-light">
              Curated concept studies spanning digital flagships, brand systems, SaaS telemetry interfaces, and architectural monographs.
            </p>
          </div>
        </div>

        {/* Hairline Filter Rail + Grid/Index Mode Toggle */}
        <div className="mt-12 pt-6 border-t border-[#F2EFE9]/10 flex flex-wrap items-center justify-between gap-6">
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isSelected
                      ? 'text-[#F2EFE9]'
                      : 'text-[#635F57] hover:text-[#D8D3C8]'
                  }`}
                >
                  {category}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#E0522D] origin-left transition-transform duration-400 ease-expo ${
                      isSelected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#635F57] tabular-nums">
              {String(filteredProjects.length).padStart(2, '0')} /{' '}
              {String(projectData.length).padStart(2, '0')}
            </span>

            <div className="inline-flex items-center border border-[#F2EFE9]/15">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Gallery grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-2 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#F2EFE9] text-[#0B0B0A]'
                    : 'text-[#9B968D] hover:text-[#F2EFE9]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-label="Editorial index list view"
                aria-pressed={viewMode === 'index'}
                className={`p-2 transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#F2EFE9] text-[#0B0B0A]'
                    : 'text-[#9B968D] hover:text-[#F2EFE9]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Archive Content */}
      <section className="pb-24 sm:pb-32 pt-6">
        <div className="site-container">
          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center border-y border-[#F2EFE9]/10 space-y-5">
              <p className="font-display text-2xl text-[#F2EFE9]">
                No projects match this filter yet.
              </p>
              <Button variant="ghost" onClick={() => setActiveCategory('All')}>
                Reset Filter
              </Button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-20">
              {filteredProjects.map((project, idx) => {
                const isWide = activeCategory === 'All' && (idx === 0 || idx === 3);
                return (
                  <div
                    key={project.id}
                    className={
                      isWide
                        ? 'lg:col-span-12'
                        : idx === 2 && activeCategory === 'All'
                          ? 'lg:col-span-6 lg:mt-20'
                          : 'lg:col-span-6'
                    }
                  >
                    <ProjectCard
                      project={project}
                      variant={isWide ? 'wide' : 'standard'}
                      eager={idx === 0}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-8 border-t border-[#F2EFE9]/10">
                {filteredProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/work/${project.slug}`}
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      setCursorState('VIEW PROJECT', true);
                    }}
                    onMouseLeave={() => setCursorState('', false)}
                    className="group py-7 sm:py-9 border-b border-[#F2EFE9]/10 hover:border-[#E0522D] transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="font-mono text-xs tracking-[0.22em] text-[#635F57] group-hover:text-[#E0522D]">
                        {project.index}
                      </span>
                      <div>
                        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.035em] text-[#F2EFE9] group-hover:translate-x-2 transition-transform duration-400 ease-expo">
                          {project.name}
                        </h2>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9B968D] mt-1.5">
                          {project.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 font-mono text-[11px] uppercase tracking-[0.18em]">
                      {project.isConcept && (
                        <span className="text-[#D6C7B2]">Concept</span>
                      )}
                      <span className="text-[#635F57] tabular-nums">{project.year}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#635F57] group-hover:text-[#F2EFE9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                ))}
              </div>

              <div className="hidden lg:block lg:col-span-4 sticky top-28">
                {hoveredProject && (
                  <div className="space-y-4">
                    <div className="aspect-[16/11] w-full overflow-hidden bg-[#121210]">
                      <img
                        src={hoveredProject.thumbnail}
                        alt={hoveredProject.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-expo"
                      />
                    </div>
                    <p className="text-sm text-[#9B968D] font-light leading-relaxed">
                      {hoveredProject.shortDescription}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
