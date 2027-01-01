import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail, MessageSquare } from 'lucide-react';
import { studioData } from '../data/studioData';
import { submitStudioInquiry } from '../services/marketApi';
import { useGSAPAnimations } from '../hooks/useGSAPAnimations';
import { getJakartaTime, setCursorState } from '../utils/animations';

/**
 * 05 / GET IN TOUCH — Monumental Editorial Contact Section.
 * Tanpa kotak formulir SaaS yang berat; menggunakan garis input arsitektural
 * yang tegas, validasi penuh, serta peluncuran WhatsApp / mailto asli.
 */
export default function Contact({ compact = false }) {
  const sectionRef = useRef(null);
  const [jakartaTime, setJakartaTime] = useState(() => getJakartaTime());
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    projectType: studioData.contact.projectTypes[0],
    budget: studioData.contact.budgetRanges[1],
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [launchInfo, setLaunchInfo] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setJakartaTime(getJakartaTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAPAnimations(
    sectionRef,
    (gsap) => {
      gsap.fromTo(
        '.contact-headline-line',
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.0,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    []
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioData.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setLaunchInfo(`Copy email manually: ${studioData.contact.email}`);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (launchInfo) setLaunchInfo('');
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.description.trim() || form.description.trim().length < 12) {
      nextErrors.description =
        'Please share a brief overview of your project (at least 12 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPrefilledMessage = () => {
    return [
      `Hello ${studioData.name},`,
      '',
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project Type: ${form.projectType}`,
      `Estimated Budget: ${form.budget}`,
      '',
      'Project Brief:',
      form.description.trim(),
    ].join('\n');
  };

  const syncInquiryToMarketApi = () => {
    submitStudioInquiry({
      name: form.fullName.trim(),
      email: form.email.trim(),
      projectType: form.projectType,
      budget: form.budget,
      message: form.description.trim(),
    }).catch(() => {
      // Tetap lanjutkan alur WhatsApp / Email meski Market API sedang tidak menyala
    });
  };

  const handleLaunchWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    syncInquiryToMarketApi();
    const text = encodeURIComponent(buildPrefilledMessage());
    const waUrl = `https://wa.me/${studioData.contact.whatsappNumber}?text=${text}`;
    setLaunchInfo(
      'Brief synced to Veltrix API & opening WhatsApp with your prefilled inquiry.'
    );
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleLaunchEmail = () => {
    if (!validate()) return;
    syncInquiryToMarketApi();
    const subject = encodeURIComponent(
      `Project Inquiry: ${form.projectType} — ${form.fullName.trim()}`
    );
    const body = encodeURIComponent(buildPrefilledMessage());
    const mailtoUrl = `mailto:${studioData.contact.email}?subject=${subject}&body=${body}`;
    setLaunchInfo(
      'Brief synced to Veltrix API & opening your default email client with your prefilled brief.'
    );
    window.location.href = mailtoUrl;
  };

  const validSocials = studioData.socials.filter((s) => Boolean(s.url));

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className={`${compact ? 'py-16 sm:py-24' : 'section-spacing'} bg-[#0B0B0A]`}
    >
      <div className="site-container">
        {/* Monumental Contact Opening */}
        <div className="pb-14 sm:pb-20 border-b border-[#F2EFE9]/10">
          <span className="section-label mb-7">{studioData.contact.sectionLabel}</span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mt-5">
            <div className="lg:col-span-8">
              <h2 id="contact-heading" className="display-hero uppercase text-[#F2EFE9]">
                {studioData.contact.headingLines.map((line, i) => (
                  <span key={line} className="reveal-mask">
                    <span
                      className={`contact-headline-line block ${
                        i === 1 ? 'display-hero-serif normal-case text-[1.12em] font-normal' : ''
                      }`}
                    >
                      {i === 1 ? 'something' : line}
                    </span>
                  </span>
                ))}
              </h2>
              <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#D6C7B2] mt-5 tracking-[-0.01em]">
                {studioData.contact.subHeading}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end gap-5">
              <a
                href={`mailto:${studioData.contact.email}`}
                onMouseEnter={() => setCursorState("LET'S TALK", true)}
                onMouseLeave={() => setCursorState('', false)}
                className="group inline-flex items-center justify-center gap-3 px-9 py-5 bg-[#F2EFE9] text-[#0B0B0A] hover:bg-[#E0522D] hover:text-[#F2EFE9] font-mono text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold transition-all duration-400 ease-expo w-full sm:w-auto"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#635F57] lg:text-right">
                Jakarta Time <span className="text-[#F2EFE9] ml-2 tabular-nums">{jakartaTime} WIB</span>
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Direct Channels & Minimalist Architectural Brief Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pt-14 sm:pt-20">
          {/* Left: Direct Channels & Sleek Hairline Social Rows */}
          <div className="lg:col-span-5 space-y-12">
            {/* Email + Inline Copy */}
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57]">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${studioData.contact.email}`}
                  className="editorial-link font-display text-2xl sm:text-[1.75rem] text-[#F2EFE9] hover:text-[#D6C7B2] break-all"
                >
                  {studioData.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy house email address"
                  className="inline-flex items-center gap-1.5 pb-0.5 border-b border-[#F2EFE9]/25 hover:border-[#E0522D] font-mono text-[10px] uppercase tracking-[0.2em] text-[#9B968D] hover:text-[#F2EFE9] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#D6C7B2]" />
                      <span className="text-[#D6C7B2]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57]">
                WhatsApp House Line
              </p>
              <a
                href={`https://wa.me/${studioData.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-display text-2xl text-[#F2EFE9] hover:text-[#D6C7B2]"
              >
                {studioData.contact.whatsappDisplay}
              </a>
            </div>

            {/* Sleek Hairline Social Rows */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57] mb-3">
                Social Channels
              </p>
              <div className="border-t border-[#F2EFE9]/10">
                {validSocials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setCursorState('OPEN', true)}
                    onMouseLeave={() => setCursorState('', false)}
                    className="group py-4 border-b border-[#F2EFE9]/10 flex items-center justify-between gap-4 hover:border-[#F2EFE9]/30 transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-lg text-[#F2EFE9] group-hover:translate-x-1.5 transition-transform duration-400 ease-expo">
                        {social.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#635F57] hidden sm:inline">
                        {social.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#635F57] group-hover:text-[#D6C7B2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <p className="text-xs font-mono text-[#635F57] leading-relaxed">
              {studioData.contact.responseNote}
            </p>
          </div>

          {/* Right: Borderless Architectural Hairline Brief Builder */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="pb-8 mb-8 border-b border-[#F2EFE9]/10 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9] tracking-[-0.025em]">
                  Project Brief
                </h3>
                <p className="text-sm text-[#9B968D] mt-1.5 font-light">
                  Complete the brief below to launch a prefilled WhatsApp inquiry or email draft directly.
                </p>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57]">
                01 — 05
              </span>
            </div>

            <form onSubmit={handleLaunchWhatsApp} noValidate className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-1"
                  >
                    01 / Full Name *
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your name"
                    required
                    className={`editorial-input ${errors.fullName ? '!border-b-red-400/80' : ''}`}
                  />
                  {errors.fullName && (
                    <p className="mt-2 font-mono text-[11px] text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-1"
                  >
                    02 / Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    required
                    className={`editorial-input ${errors.email ? '!border-b-red-400/80' : ''}`}
                  />
                  {errors.email && (
                    <p className="mt-2 font-mono text-[11px] text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-1"
                  >
                    03 / Discipline
                  </label>
                  <select
                    id="contact-project-type"
                    value={form.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    className="editorial-input bg-[#0B0B0A] cursor-pointer"
                  >
                    {studioData.contact.projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#0B0B0A] text-[#F2EFE9]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-1"
                  >
                    04 / Estimated Budget
                  </label>
                  <select
                    id="contact-budget"
                    value={form.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    className="editorial-input bg-[#0B0B0A] cursor-pointer"
                  >
                    {studioData.contact.budgetRanges.map((range) => (
                      <option key={range} value={range} className="bg-[#0B0B0A] text-[#F2EFE9]">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-description"
                  className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#635F57] mb-1"
                >
                  05 / Project Overview *
                </label>
                <textarea
                  id="contact-description"
                  rows={3}
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Share your objectives, desired timeline, and references..."
                  required
                  className={`editorial-input resize-y ${
                    errors.description ? '!border-b-red-400/80' : ''
                  }`}
                />
                {errors.description && (
                  <p className="mt-2 font-mono text-[11px] text-red-400">{errors.description}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-4">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#F2EFE9] hover:bg-[#E0522D] text-[#0B0B0A] hover:text-[#F2EFE9] font-mono text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-400 ease-expo"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleLaunchEmail}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#F2EFE9]/20 hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0B0B0A] text-[#F2EFE9] font-mono text-xs uppercase tracking-[0.18em] font-medium transition-all duration-400 ease-expo"
                >
                  <Mail className="w-4 h-4" />
                  <span>Draft in Email App</span>
                </button>
              </div>

              {launchInfo && (
                <p
                  role="status"
                  className="pt-3 border-t border-[#E0522D]/40 font-mono text-xs text-[#D6C7B2] leading-relaxed"
                >
                  {launchInfo}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
