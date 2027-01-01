import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { teamData } from '../data/teamData';
import TeamCard from '../components/TeamCard';
import Button from '../components/ui/Button';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';

/**
 * 02 / THE PEOPLE — Creative Collective Editorial Grid.
 * Seluruh baris tertata sejajar simetris (baris 1: 3 kartu penuh, baris 2:
 * 2 kartu terpusat seimbang dengan lebar identik), rapi di desktop, tablet, dan mobile.
 */
export default function Team({ isStandalonePage = false }) {
  const sectionRef = useRef(null);
  const [activeMemberId, setActiveMemberId] = useState(null);

  useGSAPAnimations(
    sectionRef,
    (gsap) => {
      gsap.fromTo(
        '.team-rule-draw',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.team-card-item',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.collective-gallery',
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby={isStandalonePage ? undefined : 'team-heading'}
      className={isStandalonePage ? 'pb-24 sm:pb-32 pt-4 bg-[#080808]' : 'section-spacing bg-[#080808]'}
    >
      <div className="site-container">
        {!isStandalonePage && (
          <>
            <div className="team-rule-draw editorial-rule mb-12 sm:mb-16" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
              <div className="lg:col-span-7 space-y-5">
                <span className="section-label">02 / THE PEOPLE</span>
                <h2 id="team-heading" className="display-section text-[#F5F5F5]">
                  Meet the minds
                  <br />
                  <span className="text-[#C4B5FD]">behind Veltrix.</span>
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-6">
                <p className="text-[#A1A1AA] text-base sm:text-lg lg:text-right max-w-md font-light leading-relaxed">
                  Different perspectives. One shared vision. A multidisciplinary collective uniting creative direction, visual design, content, strategy, and digital craft.
                </p>
                <Button to="/team" variant="ghost" cursorLabel="TEAM">
                  Explore The Collective
                </Button>
              </div>
            </div>
          </>
        )}

        {/* Interactive Collective Roster Strip */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-y-3 gap-x-6 py-4 mb-12 border-y border-white/10">
          {teamData.map((member) => {
            const isActive = activeMemberId === member.id;
            return (
              <Link
                key={member.id}
                to={`/team/${member.slug}`}
                onMouseEnter={() => setActiveMemberId(member.id)}
                onMouseLeave={() => setActiveMemberId(null)}
                className={`group inline-flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive
                    ? 'text-[#F5F5F5]'
                    : activeMemberId
                      ? 'text-[#71717A]/60 hover:text-[#F5F5F5]'
                      : 'text-[#71717A] hover:text-[#F5F5F5]'
                }`}
              >
                <span className={isActive ? 'text-[#8B5CF6]' : 'text-[#71717A]'}>
                  {member.index}
                </span>
                <span>{member.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Clean Symmetrical Flex-Grid:
            - Mobile: 1 kolom penuh
            - Tablet (sm/md): 2 kolom sejajar, kartu sisa terpusat rapi
            - Desktop (lg+): 3 kolom sejajar sempurna, baris ke-2 (2 kartu) terpusat dengan lebar identik */}
        <div className="collective-gallery flex flex-wrap justify-center gap-x-8 xl:gap-x-10 gap-y-14">
          {teamData.map((member, index) => (
            <div
              key={member.id}
              className="team-card-item w-full sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] xl:w-[calc((100%-5rem)/3)]"
            >
              <TeamCard
                member={member}
                isHighlighted={activeMemberId === member.id}
                eager={isStandalonePage && index < 3}
                onHoverMember={setActiveMemberId}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
