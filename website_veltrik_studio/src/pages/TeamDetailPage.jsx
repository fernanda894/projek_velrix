import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { teamData, getTeamMemberBySlug } from '../data/teamData';
import { getProjectsBySlugs } from '../data/projectData';
import GitHubStats from '../components/GitHubStats';
import Button from '../components/ui/Button';
import NotFoundPage from './NotFoundPage';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';
import { setCursorState } from '../utils/animations';
import { getActiveMemberSocials } from '../utils/socials';

export default function TeamDetailPage() {
  const { slug } = useParams();
  const member = getTeamMemberBySlug(slug);
  const pageRef = useRef(null);

  useEffect(() => {
    if (member) {
      document.title = `${member.name} — ${member.role} | VELTRIX STUDIO`;
    } else {
      document.title = 'Member Not Found — VELTRIX STUDIO';
    }
  }, [member]);

  useGSAPAnimations(
    pageRef,
    (gsap) => {
      gsap.fromTo(
        '.member-portrait-frame',
        { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.2 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0, ease: 'power4.out' }
      );
      gsap.fromTo(
        '.member-detail-stagger',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.07, ease: 'power3.out', delay: 0.08 }
      );
    },
    [slug]
  );

  if (!member) {
    return <NotFoundPage />;
  }

  const currentIdx = teamData.findIndex((m) => m.slug === member.slug);
  const prevMember = teamData[(currentIdx - 1 + teamData.length) % teamData.length];
  const nextMember = teamData[(currentIdx + 1) % teamData.length];
  const memberProjects = getProjectsBySlugs(member.selectedProjectSlugs);
  const activeSocials = getActiveMemberSocials(member);
  const toolsList = member.tools || member.techStack || [];

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36 bg-[#080808]">
      <div className="site-container">
        {/* Top Back Navigation Rail */}
        <div className="pb-7 border-b border-white/10 flex items-center justify-between gap-4">
          <Link
            to="/team"
            onMouseEnter={() => setCursorState('BACK', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="editorial-link inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Team</span>
          </Link>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
            {member.status === 'Upcoming' && (
              <span className="text-[#C4B5FD]">Upcoming Slot</span>
            )}
            <span className="text-[#71717A] tabular-nums">
              {member.index} / {String(teamData.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Main Editorial Monograph Split */}
        <div className="py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Pure Portrait, Metadata & All Social Media Channels */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="member-portrait-frame relative aspect-[4/5] w-full overflow-hidden bg-[#101010]">
              <img
                src={member.photo}
                alt={`${member.name} — ${member.role}`}
                style={{ objectPosition: member.photoPosition || '50% 25%' }}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.24em] text-[#F5F5F5]/80 mix-blend-difference">
                {member.index}
              </span>
            </div>

            {/* Complete Profile Specification Rail */}
            <dl className="border-t border-white/10">
              <div className="py-3.5 border-b border-white/10 flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                  Title
                </dt>
                <dd className="font-mono text-xs text-[#C4B5FD] text-right m-0">
                  {member.role}
                </dd>
              </div>
              {member.division && (
                <div className="py-3.5 border-b border-white/10 flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                    Division
                  </dt>
                  <dd className="font-mono text-xs text-[#F5F5F5] text-right m-0">
                    {member.division}
                  </dd>
                </div>
              )}
              <div className="py-3.5 border-b border-white/10 flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                  Base
                </dt>
                <dd className="font-mono text-xs text-[#F5F5F5] text-right m-0">
                  {member.location}
                </dd>
              </div>
              {member.joinedYear && (
                <div className="py-3.5 border-b border-white/10 flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                    With Veltrix
                  </dt>
                  <dd className="font-mono text-xs text-[#F5F5F5] text-right m-0 tabular-nums">
                    Since {member.joinedYear}
                  </dd>
                </div>
              )}
              {member.languages?.length > 0 && (
                <div className="py-3.5 border-b border-white/10 flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                    Languages
                  </dt>
                  <dd className="font-mono text-xs text-[#F5F5F5] text-right m-0">
                    {member.languages.join(' · ')}
                  </dd>
                </div>
              )}
            </dl>

            {/* Full Interactive Social Media Rows */}
            {activeSocials.length > 0 && (
              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                  Social Media & Channels
                </p>
                <div className="border-t border-white/10">
                  {activeSocials.map(({ key, label, url, handle, Icon }) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on ${label}`}
                      onMouseEnter={() => setCursorState('OPEN', true)}
                      onMouseLeave={() => setCursorState('', false)}
                      className="group py-3.5 border-b border-white/10 hover:border-[#8B5CF6] transition-colors flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#C4B5FD] transition-colors shrink-0" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]">
                          {label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] text-[#71717A] group-hover:text-[#D4D4D8] truncate">
                          {handle}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#C4B5FD] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Editorial Monograph Biography, Role Highlights & Personal Details */}
          <div className="lg:col-span-7 space-y-14">
            <header className="member-detail-stagger space-y-5 pb-10 border-b border-white/10">
              <span className="section-label">{member.role}</span>
              <h1 className="display-hero text-[#F5F5F5]">{member.name}</h1>
              <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] text-[#C4B5FD] leading-[1.35] tracking-[-0.02em] font-normal">
                {member.intro}
              </p>

              {member.quote && (
                <blockquote className="pl-5 border-l-2 border-[#8B5CF6] text-sm sm:text-base italic text-[#A1A1AA] font-light mt-4">
                  &ldquo;{member.quote}&rdquo;
                </blockquote>
              )}
            </header>

            {/* 01 / About & Story */}
            <section className="member-detail-stagger space-y-5">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                01 / About
              </h2>
              <div className="space-y-5 text-[#D4D4D8] text-base sm:text-lg leading-[1.75] font-light">
                {member.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* 02 / What They Lead (Responsibilities) */}
            {member.responsibilities?.length > 0 && (
              <section className="member-detail-stagger pt-8 border-t border-white/10 space-y-5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                  02 / Focus & Role at Veltrix
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {member.responsibilities.map((item, idx) => (
                    <div
                      key={item}
                      className="py-3.5 border-b border-white/10 flex items-baseline gap-3.5"
                    >
                      <span className="font-mono text-[10px] text-[#8B5CF6]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm sm:text-base text-[#F5F5F5] font-light">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 03 / Core Strengths & 04 / Tools & Creative Craft */}
            <section className="member-detail-stagger grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8 border-t border-white/10">
              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A] mb-5">
                  03 / Core Expertise
                </h2>
                <ul className="space-y-3">
                  {member.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm sm:text-base text-[#F5F5F5] flex items-center gap-3 font-light"
                    >
                      <span className="w-2.5 h-[1px] bg-[#8B5CF6]" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A] mb-5">
                  04 / Tools & Craft
                </h2>
                <p className="font-mono text-xs sm:text-[13px] text-[#C4B5FD] leading-[2.2]">
                  {toolsList.join('   /   ')}
                </p>

                {member.interests?.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/10">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A] mb-3.5">
                      Interests & Aesthetics
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {member.interests.map((interest) => (
                        <span
                          key={interest}
                          className="px-2.5 py-1 border border-white/10 font-mono text-[11px] text-[#D4D4D8]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Optional GitHub Stats (hanya dirender jika githubUsername diisi) */}
            {member.githubUsername && (
              <section className="member-detail-stagger">
                <GitHubStats username={member.githubUsername} />
              </section>
            )}

            {/* 05 / Member Work Showcase (foto pekerjaan khusus per anggota jika diisi, fallback ke Selected Concept Projects) */}
            {(member.workShowcase?.length > 0 || memberProjects.length > 0) && (
              <section className="member-detail-stagger pt-8 border-t border-white/10 space-y-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                    {member.workShowcase?.length > 0
                      ? '05 / Featured Work & Craft'
                      : '05 / Selected Concept Projects'}
                  </h2>
                  {member.workShowcase?.length > 0 && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C4B5FD]">
                      {member.role}
                    </span>
                  )}
                </div>

                {member.workShowcase?.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {member.workShowcase.map((work, idx) => (
                      <Link
                        key={`${work.title}-${idx}`}
                        to={`/team/${member.slug}/work/${work.workSlug}`}
                        onMouseEnter={() => setCursorState('OPEN WORK', true)}
                        onMouseLeave={() => setCursorState('', false)}
                        className="group block text-left w-full focus-visible:outline-[#8B5CF6]"
                        aria-label={`View full page details of ${work.title}`}
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#101010] border border-white/10 group-hover:border-[#8B5CF6]/60 transition-colors">
                          <img
                            src={work.image}
                            alt={`${work.title} — ${work.category}`}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-expo"
                          />
                          <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#080808]/85 backdrop-blur-sm border border-white/15 font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5F5F5] group-hover:border-[#8B5CF6] group-hover:text-[#C4B5FD] transition-colors">
                            View Details ↗
                          </div>
                        </div>
                        <div className="pt-3.5 pb-3 border-b border-white/10 group-hover:border-[#8B5CF6] transition-colors flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-display text-xl font-medium text-[#F5F5F5] group-hover:translate-x-1 transition-transform duration-400">
                              {work.title}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C4B5FD] mt-1">
                              {work.category}
                            </p>
                            {work.summary && (
                              <p className="text-xs text-[#A1A1AA] mt-2 leading-relaxed font-light">
                                {work.summary}
                              </p>
                            )}
                            {work.timeline && (
                              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] mt-2.5">
                                Est. {work.timeline} · Click for full details
                              </p>
                            )}
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#C4B5FD] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {memberProjects.map((project) => (
                      <Link
                        key={project.id}
                        to={`/work/${project.slug}`}
                        onMouseEnter={() => setCursorState('VIEW PROJECT', true)}
                        onMouseLeave={() => setCursorState('', false)}
                        className="group block"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[#101010] border border-white/10">
                          <img
                            src={project.thumbnail}
                            alt={project.name}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-expo"
                          />
                        </div>
                        <div className="pt-3.5 pb-2 border-b border-white/10 group-hover:border-[#8B5CF6] transition-colors flex items-baseline justify-between gap-2">
                          <div>
                            <p className="font-display text-xl font-medium text-[#F5F5F5] group-hover:translate-x-1 transition-transform duration-400">
                              {project.name}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A] mt-0.5">
                              {project.category}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#C4B5FD] shrink-0" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Contact Action */}
            <div className="member-detail-stagger pt-8 border-t border-white/10 flex flex-wrap items-center gap-6">
              <Button to="/contact" variant="primary" cursorLabel="CONTACT">
                Work With {member.nickname || member.name.split(' ')[0]}
              </Button>
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="editorial-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-[#F5F5F5]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>{member.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Previous / Next Member Navigation Strip */}
        <nav
          aria-label="Team member navigation"
          className="border-t border-white/10 grid grid-cols-1 sm:grid-cols-2"
        >
          <Link
            to={`/team/${prevMember.slug}`}
            onMouseEnter={() => setCursorState('PREVIOUS', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="group py-10 sm:pr-8 border-b sm:border-b-0 sm:border-r border-white/10 flex items-end justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-3">
                <ArrowLeft className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" />
                Previous Member
              </span>
              <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors">
                {prevMember.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mt-1">
                {prevMember.role}
              </p>
            </div>
            <span className="font-mono text-xs text-[#71717A]">{prevMember.index}</span>
          </Link>

          <Link
            to={`/team/${nextMember.slug}`}
            onMouseEnter={() => setCursorState('NEXT', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="group py-10 sm:pl-8 flex items-end justify-between gap-4 sm:text-right sm:flex-row-reverse"
          >
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-3">
                Next Member
                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors">
                {nextMember.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mt-1">
                {nextMember.role}
              </p>
            </div>
            <span className="font-mono text-xs text-[#71717A]">{nextMember.index}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
