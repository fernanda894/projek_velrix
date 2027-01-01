import React, { useEffect } from 'react';
import { teamData } from '../data/teamData';
import Team from '../sections/Team';
import Button from '../components/ui/Button';

export default function TeamPage() {
  useEffect(() => {
    document.title = 'Our Team — VELTRIX STUDIO';
  }, []);

  return (
    <div className="pt-28 sm:pt-36 bg-[#080808]">
      {/* Collective Masthead */}
      <section className="site-container pb-6 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <span className="section-label">VELTRIX COLLECTIVE</span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#71717A]">
            {String(teamData.length).padStart(2, '0')} Members / Multidisciplinary Collective
          </span>
        </div>

        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="display-hero uppercase text-[#F5F5F5]">
              THE PEOPLE
              <br />
              <span className="text-[#C4B5FD]">BEHIND IT ALL.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="text-[#A1A1AA] text-base leading-relaxed font-light">
              Not just programmers—our collective blends creative direction, visual design, content creation, brand strategy, and digital craft. Select any member to view their full profile and social channels.
            </p>
          </div>
        </div>
      </section>

      <Team isStandalonePage />

      <section className="section-spacing bg-[#101010] border-t border-white/10">
        <div className="site-container flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <span className="section-label">WORK DIRECTLY WITH US</span>
            <h2 className="display-heading text-[#F5F5F5]">
              No account layers. Just direct collaboration with the people crafting your project.
            </h2>
          </div>
          <Button to="/contact" variant="primary" cursorLabel="CONTACT">
            Start a Conversation
          </Button>
        </div>
      </section>
    </div>
  );
}
