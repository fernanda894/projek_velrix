import React, { useState } from 'react';
import {
  SiReact,
  SiJavascript,
  SiVite,
  SiTailwindcss,
  SiGreensock,
  SiFigma,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from 'react-icons/tb';
import { studioData } from '../data/studioData';

const ICON_MAP = {
  react: SiReact,
  javascript: SiJavascript,
  vite: SiVite,
  tailwind: SiTailwindcss,
  gsap: SiGreensock,
  figma: SiFigma,
  photoshop: TbBrandAdobePhotoshop,
  illustrator: TbBrandAdobeIllustrator,
  git: SiGit,
  github: SiGithub,
};

/**
 * Swiss Editorial Technology Index — Monochrome presentation yang menerangi warna
 * merek asli secara halus saat hover, bebas dari gaya kartu SaaS generik.
 */
export default function TechStack() {
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="section-spacing bg-[#121210] border-y border-[#F2EFE9]/10"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7 space-y-5">
            <span className="section-label">TOOLKIT & STACK</span>
            <h2 id="tech-stack-heading" className="display-heading text-[#F2EFE9]">
              Modern tools chosen for craft & longevity.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end justify-end">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#635F57] lg:text-right min-h-[1.5em]">
              {hoveredItem ? (
                <span>
                  <span style={{ color: hoveredItem.hoverColor }}>{hoveredItem.name}</span>
                  <span className="mx-2 text-[#F2EFE9]/25">/</span>
                  <span className="text-[#F2EFE9]">{hoveredItem.category}</span>
                </span>
              ) : (
                <span>Hover any instrument to inspect</span>
              )}
            </p>
          </div>
        </div>

        {/* Pure Hairline Swiss Matrix (2 cols mobile, 5 cols desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-[#F2EFE9]/10">
          {studioData.techStack.map((item, idx) => {
            const Icon = ICON_MAP[item.key];
            const isHovered = hoveredItem?.key === item.key;

            return (
              <div
                key={item.key}
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                className="group relative py-8 sm:py-10 px-4 sm:px-6 border-b border-[#F2EFE9]/10 lg:border-r lg:last:border-r-0 lg:[&:nth-child(5n)]:border-r-0 transition-colors duration-400 hover:bg-[#1A1917]/80 flex flex-col justify-between min-h-[155px] sm:min-h-[185px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#635F57]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? item.hoverColor : 'rgba(242,239,233,0.1)',
                    }}
                  />
                </div>

                <div className="my-5">
                  {Icon && (
                    <Icon
                      className="w-8 h-8 sm:w-9 sm:h-9 transition-all duration-400 ease-expo group-hover:scale-110"
                      style={{
                        color: isHovered ? item.hoverColor : '#7A756D',
                      }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="transition-transform duration-400 ease-expo group-hover:translate-x-1">
                  <p className="font-display text-base sm:text-lg font-medium text-[#F2EFE9]">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#635F57] mt-0.5">
                    {item.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
