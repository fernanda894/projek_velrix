import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Layers,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { getMemberWorkBySlugs } from '../data/teamData';
import { studioData } from '../data/studioData';
import Button from '../components/ui/Button';
import NotFoundPage from './NotFoundPage';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';
import { setCursorState } from '../utils/animations';

/**
 * Halaman Detail Pekerjaan Anggota Tim (/team/:slug/work/:workSlug).
 * Pindah halaman penuh dengan transisi halus, visual widescreen, spesifikasi lengkap,
 * manfaat klien, dan tombol konsultasi langsung via WhatsApp / Project Brief.
 */
export default function MemberWorkDetailPage() {
  const { slug, workSlug } = useParams();
  const resolved = getMemberWorkBySlugs(slug, workSlug);
  const pageRef = useRef(null);

  useEffect(() => {
    if (resolved) {
      document.title = `${resolved.work.title} — ${resolved.member.name} | VELTRIX STUDIO`;
    } else {
      document.title = 'Work Not Found — VELTRIX STUDIO';
    }
  }, [resolved]);

  useGSAPAnimations(
    pageRef,
    (gsap) => {
      gsap.fromTo(
        '.work-page-reveal',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, stagger: 0.07, ease: 'power4.out' }
      );
      gsap.fromTo(
        '.work-page-cover',
        { clipPath: 'inset(8% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, ease: 'power4.out', delay: 0.1 }
      );
    },
    [slug, workSlug]
  );

  if (!resolved) {
    return <NotFoundPage />;
  }

  const { member, work, workIndex, totalWorks } = resolved;
  const works = member.workShowcase || [];
  const prevWork = totalWorks > 1 ? works[(workIndex - 1 + totalWorks) % totalWorks] : null;
  const nextWork = totalWorks > 1 ? works[(workIndex + 1) % totalWorks] : null;

  const waMessage = encodeURIComponent(
    `Halo ${studioData.name}, saya melihat karya "${work.title}" di profil ${member.name} dan tertarik untuk berdiskusi mengenai pembuatan proyek serupa.`
  );
  const targetWaNumber = member.whatsappNumber || studioData.contact.whatsappNumber;
  const waUrl = `https://wa.me/${targetWaNumber}?text=${waMessage}`;

  return (
    <article ref={pageRef} className="pt-28 sm:pt-36 bg-[#080808]">
      <div className="site-container">
        {/* Top Breadcrumb Rail */}
        <div className="pb-7 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={`/team/${member.slug}`}
            onMouseEnter={() => setCursorState('BACK', true)}
            onMouseLeave={() => setCursorState('', false)}
            className="editorial-link inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {member.name}</span>
          </Link>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-[#C4B5FD]">{work.badge || member.role}</span>
            <span className="text-white/20">/</span>
            <span className="text-[#71717A] tabular-nums">
              {String(workIndex + 1).padStart(2, '0')} of {String(totalWorks).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Hero Title & Persuasive Lead */}
        <header className="py-12 sm:py-16 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-5 work-page-reveal">
              <span className="section-label">{work.category}</span>
              <h1 className="display-section uppercase text-[#F5F5F5]">{work.title}</h1>
            </div>

            <div className="lg:col-span-5 space-y-6 work-page-reveal pb-1">
              <p className="text-[#D4D4D8] text-base sm:text-lg leading-relaxed font-light">
                {work.detailedDescription || work.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorState('WHATSAPP', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F5F5F5] hover:bg-[#8B5CF6] text-[#080808] hover:text-[#F5F5F5] font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Konsultasi Proyek Serupa</span>
                </a>
                <Button to="/contact" variant="ghost" cursorLabel="BRIEF">
                  Isi Project Brief
                </Button>
              </div>
            </div>
          </div>

          {/* Full-Bleed Widescreen Showcase Visual */}
          <div className="work-page-cover relative aspect-[16/10] w-full overflow-hidden bg-[#101010] border border-white/10">
            <img
              src={work.image}
              alt={`${work.title} — ${work.category}`}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Swiss 3-Column Spec Strip */}
          <dl className="work-page-reveal grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-y border-white/10">
            <div>
              <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-2">
                <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Estimated Timeline</span>
              </dt>
              <dd className="font-display text-xl font-medium text-[#F5F5F5] m-0">
                {work.timeline || 'Custom Scope'}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-2">
                <Layers className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Build Scope</span>
              </dt>
              <dd className="font-display text-xl font-medium text-[#F5F5F5] m-0">
                {work.deliverableType || work.category}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Core Standard</span>
              </dt>
              <dd className="font-display text-xl font-medium text-[#C4B5FD] m-0">
                {work.highlightMetric || 'Veltrix Studio Craft'}
              </dd>
            </div>
          </dl>
        </header>

        {/* Asymmetrical 12-Column Deep Dive: Features, Ideal Clients, Stack & Value Note */}
        <section className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-14 border-b border-white/10">
          {/* Left Sticky Metadata: Crafted By, Ideal For, Tech Stack */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-10">
            {/* Creator Credit */}
            <div className="space-y-4">
              <span className="section-label">CRAFTED BY</span>
              <Link
                to={`/team/${member.slug}`}
                onMouseEnter={() => setCursorState('PROFILE', true)}
                onMouseLeave={() => setCursorState('', false)}
                className="group flex items-center gap-4 py-4 border-y border-white/10 hover:border-[#8B5CF6] transition-colors"
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  style={{ objectPosition: member.photoPosition || '50% 25%' }}
                  className="w-14 h-16 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors truncate">
                    {member.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] truncate mt-0.5">
                    {member.role}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#F5F5F5] shrink-0" />
              </Link>
            </div>

            {work.idealFor?.length > 0 && (
              <div className="space-y-3.5">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                  Cocok Untuk
                </h2>
                <div className="flex flex-wrap gap-2">
                  {work.idealFor.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 border border-white/12 bg-[#101010] font-mono text-[11px] text-[#D4D4D8]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {work.techStack?.length > 0 && (
              <div className="space-y-3.5 pt-6 border-t border-white/10">
                <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#71717A]">
                  Technology Stack
                </h2>
                <p className="font-mono text-xs text-[#C4B5FD] leading-[2.2]">
                  {work.techStack.join('   /   ')}
                </p>
              </div>
            )}
          </aside>

          {/* Right Column: What You Get + Value Proposition + Strong Conversion CTA */}
          <div className="lg:col-span-8 space-y-12">
            {work.features?.length > 0 && (
              <div className="space-y-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8B5CF6]">
                  01 / What You Get
                </span>
                <h2 className="display-heading text-[#F5F5F5]">
                  Fitur & Kualitas yang Didapatkan Klien
                </h2>
                <ul className="border-t border-white/10">
                  {work.features.map((feat) => (
                    <li
                      key={feat}
                      className="py-4 border-b border-white/10 flex items-start gap-4 text-base sm:text-lg text-[#E4E4E7] leading-relaxed font-light"
                    >
                      <span className="mt-1.5 w-5 h-5 flex items-center justify-center border border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-[#C4B5FD] shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {work.valueNote && (
              <div className="p-6 sm:p-8 border-l-2 border-[#8B5CF6] bg-[#101010] space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C4B5FD]">
                  02 / Why Clients Choose This Standard
                </p>
                <p className="text-base sm:text-xl text-[#F5F5F5] leading-relaxed font-light">
                  {work.valueNote}
                </p>
              </div>
            )}

            {/* Direct CTA Block */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">
                  Ingin website seperti ini untuk brand Anda?
                </p>
                <p className="text-sm text-[#A1A1AA] mt-1 font-light">
                  Diskusikan kebutuhan, timeline, dan konsep langsung bersama tim Veltrix Studio.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#F5F5F5] hover:bg-[#8B5CF6] text-[#080808] hover:text-[#F5F5F5] font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat WhatsApp</span>
                </a>
                {work.projectSlug && (
                  <Button to={`/work/${work.projectSlug}`} variant="outline" size="md">
                    Case Study
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Split Prev / Next Member Work Navigation */}
        {prevWork && nextWork && (
          <nav
            aria-label="Member showcase navigation"
            className="grid grid-cols-1 sm:grid-cols-2"
          >
            <Link
              to={`/team/${member.slug}/work/${prevWork.workSlug}`}
              onMouseEnter={() => setCursorState('PREVIOUS', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="group py-10 sm:pr-8 border-b sm:border-b-0 sm:border-r border-white/10 flex items-end justify-between gap-4"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-3">
                  <ArrowLeft className="w-3 h-3 transition-transform duration-300 group-hover:-translate-x-1" />
                  Previous Work
                </span>
                <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors">
                  {prevWork.title}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mt-1">
                  {prevWork.category}
                </p>
              </div>
            </Link>

            <Link
              to={`/team/${member.slug}/work/${nextWork.workSlug}`}
              onMouseEnter={() => setCursorState('NEXT', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="group py-10 sm:pl-8 flex items-end justify-between gap-4 sm:text-right sm:flex-row-reverse"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A] mb-3">
                  Next Work
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors">
                  {nextWork.title}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] mt-1">
                  {nextWork.category}
                </p>
              </div>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
