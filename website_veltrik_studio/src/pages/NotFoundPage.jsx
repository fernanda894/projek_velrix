import React, { useEffect } from 'react';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 — Page Not Found | VELTRIX STUDIO';
  }, []);

  return (
    <section className="relative min-h-[88vh] flex items-center pt-28 pb-20 bg-[#080808] overflow-hidden">
      {/* Sculptural Outlined 404 Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-4vw] top-1/2 -translate-y-1/2 font-display font-bold leading-none tracking-[-0.06em] text-stroke-hero opacity-25"
        style={{ fontSize: 'clamp(9rem, 30vw, 28rem)' }}
      >
        404
      </div>

      <div className="site-container relative z-10">
        <div className="max-w-3xl space-y-8">
          <span className="section-label">ERROR 404 / ROUTE NOT FOUND</span>
          <h1 className="display-hero uppercase text-[#F5F5F5]">
            OUT OF
            <br />
            <span className="text-[#C4B5FD]">BOUNDS.</span>
          </h1>
          <p className="text-[#A1A1AA] text-base sm:text-lg max-w-xl leading-relaxed font-light">
            The route you requested does not exist or has been relocated. Return to the main studio index below.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Button to="/" variant="primary" cursorLabel="HOME">
              Back to Home
            </Button>
            <Button to="/work" variant="ghost" cursorLabel="WORK">
              Explore Work
            </Button>
            <Button to="/team" variant="ghost" cursorLabel="TEAM">
              Meet The Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
