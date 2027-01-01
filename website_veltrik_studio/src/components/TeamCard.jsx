import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { setCursorState } from '../utils/animations';
import { getActiveMemberSocials } from '../utils/socials';

/**
 * Editorial Team Member Portrait Card — sejajar rapi dengan tinggi seragam,
 * framing konsisten, badge indeks yang selalu terbaca jelas, dan baris sosmed rata bawah.
 */
export default function TeamCard({
  member,
  isHighlighted = false,
  eager = false,
  onHoverMember,
}) {
  const activeSocials = getActiveMemberSocials(member);
  const isUpcoming = member.status === 'Upcoming';

  return (
    <article
      className="collective-card group relative h-full flex flex-col transition-opacity duration-500 ease-expo"
      onMouseEnter={() => {
        onHoverMember?.(member.id);
        setCursorState('VIEW PROFILE', true);
      }}
      onMouseLeave={() => {
        onHoverMember?.(null);
        setCursorState('', false);
      }}
    >
      {/* Main Clickable Portrait & Identity Link */}
      <Link
        to={`/team/${member.slug}`}
        className="flex flex-col flex-1 focus-visible:outline-[#8B5CF6]"
        aria-label={`View profile of ${member.name}, ${member.role}`}
      >
        {/* Uniform 4:5 Portrait Frame with Subtle Architectural Border & Vignette */}
        <div className="team-photo-mask relative aspect-[4/5] w-full overflow-hidden bg-[#101010] border border-white/10">
          <img
            src={member.photo}
            alt={`${member.name} — ${member.role} at Veltrix Studio`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            style={{ objectPosition: member.photoPosition || '50% 25%' }}
            className={`w-full h-full object-cover transition-all duration-700 ease-expo will-change-transform ${
              isUpcoming
                ? 'opacity-90 group-hover:scale-[1.03]'
                : isHighlighted
                  ? 'grayscale-0 contrast-100 brightness-100 scale-[1.04]'
                  : 'grayscale contrast-[1.06] brightness-[0.9] group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 scale-100 group-hover:scale-[1.05]'
            }`}
          />

          {/* Subtle uniform tonal edge vignette so diverse real photos feel cohesive */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-[#080808]/25 pointer-events-none"
          />

          {/* Crisp Legible Index & Status Pill */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
            <span className="px-2 py-0.5 bg-[#080808]/75 backdrop-blur-sm border border-white/15 font-mono text-[10px] tracking-[0.2em] text-[#F5F5F5]">
              {member.index}
            </span>
            {isUpcoming && (
              <span className="px-2 py-0.5 bg-[#080808]/80 backdrop-blur-sm border border-[#8B5CF6]/40 font-mono text-[9px] uppercase tracking-[0.18em] text-[#C4B5FD]">
                Menyusul
              </span>
            )}
          </div>
        </div>

        {/* Sweeping Hairline Rule */}
        <div className="relative h-[1px] w-full bg-white/10 mt-5 overflow-hidden shrink-0">
          <div
            className={`absolute inset-0 bg-[#8B5CF6] origin-left transition-transform duration-700 ease-expo ${
              isHighlighted ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            }`}
          />
        </div>

        {/* Identity Typography: Name, Title & Division */}
        <div className="pt-4 pb-1 flex items-start justify-between gap-3 flex-1">
          <div className="transition-transform duration-400 ease-expo group-hover:translate-x-1 min-w-0">
            <h3 className="font-display text-2xl sm:text-[1.6rem] font-medium tracking-[-0.025em] text-[#F5F5F5] leading-snug">
              {member.name}
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4B5FD] mt-1">
              {member.role}
            </p>
            {member.division && (
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A] mt-1">
                {member.division}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className="mt-1 inline-flex items-center justify-center text-[#71717A] group-hover:text-[#C4B5FD] transition-all duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      {/* Aligned Bottom Social Media Bar */}
      <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {activeSocials.slice(0, 5).map(({ key, label, url, Icon }) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on ${label}`}
              title={`${member.name} — ${label}`}
              onMouseEnter={() => setCursorState(label.toUpperCase(), true)}
              onMouseLeave={() => setCursorState('VIEW PROFILE', true)}
              className="w-8 h-8 flex items-center justify-center border border-white/12 bg-[#0D0D0D] text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#F5F5F5] transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>

        <Link
          to={`/team/${member.slug}`}
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A] hover:text-[#F5F5F5] transition-colors shrink-0"
        >
          Profile
        </Link>
      </div>
    </article>
  );
}
