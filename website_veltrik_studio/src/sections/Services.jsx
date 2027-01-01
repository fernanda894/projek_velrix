import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import Button from '../components/ui/Button';
import { setCursorState } from '../utils/animations';

/**
 * 04 / WHAT WE DO — Minimalist Editorial Accordion + Desktop Hover Visual Preview.
 */
export default function Services({ showCta = true, hideHeader = false }) {
  const [openId, setOpenId] = useState(servicesData[0]?.id || null);
  const [hoveredService, setHoveredService] = useState(servicesData[0] || null);

  const toggleService = (service) => {
    setOpenId((prev) => (prev === service.id ? null : service.id));
    setHoveredService(service);
  };

  return (
    <section
      aria-labelledby={hideHeader ? undefined : 'services-heading'}
      className={hideHeader ? 'pb-24 sm:pb-32 pt-4 bg-[#0B0B0A]' : 'section-spacing bg-[#0B0B0A]'}
    >
      <div className="site-container">
        {!hideHeader && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
            <div className="lg:col-span-7 space-y-5">
              <span className="section-label">04 / WHAT WE DO</span>
              <h2 id="services-heading" className="display-section text-[#F2EFE9]">
                Design meets
                <br />
                <span className="display-hero-serif text-[1.12em] font-normal">
                  technology.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
              <p className="text-[#9B968D] text-sm sm:text-base lg:text-right max-w-md font-light leading-relaxed">
                Six tightly connected disciplines under one roof—ensuring visual direction, interface precision, and frontend code move as a single system.
              </p>
              {showCta && (
                <Button to="/services" variant="ghost" cursorLabel="SERVICES">
                  Explore All Capabilities
                </Button>
              )}
            </div>
          </div>
        )}

        {/* 12-Col Layout: Pure Hairline Accordion + Borderless Sticky Editorial Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-8 border-t border-[#F2EFE9]/10">
            {servicesData.map((service) => {
              const isOpen = openId === service.id;
              const isHovered = hoveredService?.id === service.id;
              const panelId = `service-panel-${service.id}`;
              const triggerId = `service-trigger-${service.id}`;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => {
                    setHoveredService(service);
                    setCursorState(isOpen ? 'CLOSE' : 'OPEN', true);
                  }}
                  onMouseLeave={() => setCursorState('', false)}
                  className="relative border-b border-[#F2EFE9]/10 transition-colors duration-300"
                >
                  {/* Subtle left hairline accent indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-[#E0522D] transition-transform duration-500 ease-expo origin-top ${
                      isOpen ? 'scale-y-100' : isHovered ? 'scale-y-50 opacity-60' : 'scale-y-0'
                    }`}
                  />

                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleService(service)}
                      className="w-full py-7 sm:py-9 pl-4 sm:pl-6 pr-2 flex items-center justify-between gap-4 text-left group focus-visible:outline-[#E0522D]"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-9 min-w-0">
                        <span
                          className={`font-mono text-xs tracking-[0.22em] shrink-0 transition-colors duration-300 ${
                            isOpen ? 'text-[#E0522D]' : 'text-[#635F57] group-hover:text-[#D6C7B2]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block font-display text-2xl sm:text-4xl font-medium tracking-[-0.032em] transition-all duration-400 ease-expo ${
                              isOpen
                                ? 'text-[#F2EFE9]'
                                : 'text-[#D8D3C8] group-hover:text-[#F2EFE9] group-hover:translate-x-2'
                            }`}
                          >
                            {service.title}
                          </span>
                        </div>
                      </div>

                      {/* Minimal Rotating Swiss Cross Indicator */}
                      <span
                        aria-hidden="true"
                        className="relative w-5 h-5 shrink-0 flex items-center justify-center"
                      >
                        <span
                          className={`absolute w-5 h-[1px] transition-colors duration-300 ${
                            isOpen ? 'bg-[#E0522D]' : 'bg-[#9B968D] group-hover:bg-[#F2EFE9]'
                          }`}
                        />
                        <span
                          className={`absolute w-5 h-[1px] transition-all duration-400 ease-expo ${
                            isOpen
                              ? 'rotate-0 opacity-0 bg-[#E0522D]'
                              : 'rotate-90 opacity-100 bg-[#9B968D] group-hover:bg-[#F2EFE9]'
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Smooth CSS Grid Accordion Content */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-expo ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-9 pl-4 sm:pl-[4.7rem] pr-2 space-y-7">
                        <p className="text-[#9B968D] text-sm sm:text-base leading-relaxed max-w-2xl font-light">
                          {service.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-3.5">
                              Deliverables
                            </p>
                            <ul className="space-y-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="text-sm text-[#D8D3C8] flex items-center gap-3"
                                >
                                  <span
                                    className="w-2.5 h-[1px] bg-[#E0522D] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-3.5">
                              Stack & Craft
                            </p>
                            <p className="font-mono text-xs text-[#D6C7B2] leading-loose">
                              {service.technologies.join('  /  ')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unobstructed Sticky Visual Preview (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-28">
            <div className="space-y-4">
              <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#121210]">
                {servicesData.map((service) => {
                  const active = hoveredService?.id === service.id;
                  return (
                    <img
                      key={service.id}
                      src={service.previewImage}
                      alt={`${service.title} visual preview`}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-expo ${
                        active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.06] pointer-events-none'
                      }`}
                    />
                  );
                })}
              </div>

              {hoveredService && (
                <div className="flex items-baseline justify-between gap-4 pt-1 border-t border-[#F2EFE9]/10">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6C7B2]">
                      {hoveredService.shortTag}
                    </span>
                    <p className="font-display text-lg text-[#F2EFE9] mt-0.5">
                      {hoveredService.title}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#635F57] tabular-nums">
                    {hoveredService.number} / {String(servicesData.length).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
