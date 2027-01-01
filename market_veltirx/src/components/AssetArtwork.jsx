import React from 'react';
import {
  FileText,
  MessagesSquare,
  Eye,
  Workflow,
  Sparkles,
} from 'lucide-react';

/**
 * Merender visual cover produk secara presisi mengikuti gaya editorial referensi Veltrix Market:
 * - Foto/cover kurasi (Orbit, Forma, Aether)
 * - Ilustrasi grafis tajam (n8n Automation, Chroma Fashion, Finora Dashboard, Brand Voice,
 *   Brief AI, Product Brief, Social Copy, Mono Pricing, UX Review, & Custom Creator Card)
 */
export default function AssetArtwork({ asset, className = '' }) {
  if (asset.coverType === 'image' && asset.thumbnail) {
    const overlay = asset.coverOverlay || {};
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={asset.thumbnail}
          alt={asset.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle editorial tint & typography overlay matching reference */}
        {asset.slug === 'orbit-saas-template' && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-amber-950/35 to-black/65 flex flex-col items-center justify-center p-4 text-center">
            <span className="absolute top-3 left-3.5 text-[10px] font-semibold tracking-wide text-amber-100/80">
              ● Orbit
            </span>
            <div className="w-28 h-28 rounded-full bg-amber-500/20 blur-2xl absolute" />
            <span className="relative font-display text-3xl sm:text-[32px] font-bold tracking-tight text-white drop-shadow">
              {overlay.brand || 'Orbit'}
            </span>
            <span className="relative mt-1 text-[10px] text-amber-100/85 font-medium">
              {overlay.caption || 'One space for your entire team.'}
            </span>
          </div>
        )}

        {asset.slug === 'forma-architecture' && (
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-transparent to-black/20 p-4">
            <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-white drop-shadow">
              {overlay.brand || 'Forma'}
            </span>
          </div>
        )}

        {asset.slug === 'aether-3d-art-prompts' && (
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/75 via-indigo-700/35 to-blue-600/30 flex items-center justify-center p-4">
            <span className="font-display text-3xl font-semibold tracking-tight text-white drop-shadow-md">
              {overlay.brand || 'Aether'}
            </span>
          </div>
        )}
      </div>
    );
  }

  switch (asset.graphicKey) {
    case 'n8n-automation':
      return (
        <div
          className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#EFEAFF] via-[#E5E8FF] to-[#D8E2FF] flex items-center justify-center p-4 ${className}`}
        >
          {/* Connection lines */}
          <svg
            viewBox="0 0 280 180"
            className="absolute inset-0 w-full h-full opacity-55"
            fill="none"
          >
            <path
              d="M52 46 C92 46, 98 90, 118 90 M50 92 L114 92 M58 138 C95 138, 100 94, 118 94 M164 90 C190 90, 194 46, 226 46 M166 92 L228 92 M164 94 C192 94, 196 138, 226 138"
              stroke="#8B5CF6"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          </svg>

          {/* Left floating app nodes */}
          <div className="absolute left-5 top-4 w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[11px] font-bold text-rose-500">
            M
          </div>
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-800">
            N
          </div>
          <div className="absolute left-6 bottom-4 w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[10px] font-bold text-emerald-600">
            ⊞
          </div>

          {/* Center n8n hub */}
          <div className="relative z-10 w-[78px] h-[78px] rounded-2xl bg-white shadow-md border border-indigo-100 flex flex-col items-center justify-center gap-1 transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 44 20" className="w-10 h-5" fill="none">
              <circle cx="6" cy="10" r="3.2" stroke="#EA4B71" strokeWidth="2.2" />
              <circle cx="20" cy="10" r="3.2" stroke="#EA4B71" strokeWidth="2.2" />
              <circle cx="35" cy="5.5" r="3.2" stroke="#EA4B71" strokeWidth="2.2" />
              <circle cx="35" cy="14.5" r="3.2" stroke="#EA4B71" strokeWidth="2.2" />
              <path
                d="M9.5 10H16.5M23.5 10C26.5 10 27 5.5 31.5 5.5M23.5 10C26.5 10 27 14.5 31.5 14.5"
                stroke="#EA4B71"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-sm font-bold text-slate-800 leading-none">n8n</span>
          </div>

          {/* Right floating app nodes */}
          <div className="absolute right-5 top-4 w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 text-xs font-bold">
            ✦
          </div>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-sky-500 text-xs font-bold">
            ✈
          </div>
          <div className="absolute right-6 bottom-4 w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
            #
          </div>
        </div>
      );

    case 'chroma-fashion':
      return (
        <div
          className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#FF6A1A] via-[#EE4300] to-[#9E1F00] p-4 flex flex-col justify-end ${className}`}
        >
          {/* Abstract editorial metallic visor motif */}
          <div className="absolute -right-6 -top-4 w-44 h-44 rounded-full bg-amber-300/20 blur-2xl" />
          <svg
            viewBox="0 0 260 170"
            className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-105"
            fill="none"
          >
            <defs>
              <linearGradient id="visorChrome" x1="90" y1="32" x2="215" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#94A3B8" />
                <stop offset="65%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>
              <linearGradient id="silhouetteGrad" x1="120" y1="15" x2="180" y2="165" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E1410" />
                <stop offset="100%" stopColor="#3B1A0D" />
              </linearGradient>
            </defs>
            {/* Editorial profile silhouette */}
            <path
              d="M148 168C144 134 128 112 126 84C124 44 152 18 186 24C215 30 226 60 218 94C213 116 200 130 202 168H148Z"
              fill="url(#silhouetteGrad)"
              opacity="0.9"
            />
            {/* Sleek futuristic wraparound chrome visor */}
            <path
              d="M112 52C136 42 184 44 214 58C217 66 213 78 202 82C176 90 132 84 114 70C108 65 107 55 112 52Z"
              fill="url(#visorChrome)"
            />
            <path
              d="M122 57C144 50 178 51 200 60"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
          <div className="relative z-10">
            <p className="font-display text-2xl font-extrabold tracking-tight text-white leading-none">
              CHROMA
            </p>
            <p className="mt-1 text-[9px] font-mono uppercase tracking-[0.22em] text-orange-100/90">
              FASHION PROMPT PACK
            </p>
          </div>
        </div>
      );

    case 'finora-dashboard':
      return (
        <div
          className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#F0F6FF] via-[#E5F0FF] to-[#DCEBFF] flex items-center justify-center p-3 ${className}`}
        >
          <div className="w-[90%] h-[84%] rounded-xl bg-white shadow-lg border border-blue-100/90 p-3 -rotate-3 transition-transform duration-500 group-hover:rotate-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                <span className="text-[10px] font-bold text-slate-800">Finora</span>
              </div>
              <span className="text-[9px] font-semibold text-slate-500">Overview</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 mb-2.5">
              <div className="rounded-md bg-blue-600 text-white p-1.5">
                <div className="text-[7px] opacity-80">Revenue</div>
                <div className="text-[10px] font-bold">$54,850</div>
              </div>
              <div className="rounded-md bg-blue-50 text-blue-700 p-1.5">
                <div className="text-[7px] text-slate-500">Growth</div>
                <div className="text-[10px] font-bold">$8,420</div>
              </div>
              <div className="rounded-md bg-slate-50 text-slate-700 p-1.5">
                <div className="text-[7px] text-slate-500">Net</div>
                <div className="text-[10px] font-bold">$3,850</div>
              </div>
            </div>
            <svg viewBox="0 0 180 46" className="w-full h-11" fill="none">
              <defs>
                <linearGradient id="finoraArea" x1="0" y1="0" x2="0" y2="46" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 38 C28 32, 42 18, 66 24 C90 30, 110 10, 136 14 C154 16, 166 8, 178 6 L178 46 L2 46 Z"
                fill="url(#finoraArea)"
              />
              <path
                d="M2 38 C28 32, 42 18, 66 24 C90 30, 110 10, 136 14 C154 16, 166 8, 178 6"
                stroke="#2563EB"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      );

    case 'brand-voice':
      return (
        <div
          className={`w-full h-full bg-[#1C2029] flex flex-col items-center justify-center gap-3.5 p-5 ${className}`}
        >
          <div className="flex items-center gap-1.5 h-8">
            {[14, 24, 18, 32, 22, 12].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}px` }}
                className="w-1 rounded-full bg-[#D9F954] transition-transform duration-300 group-hover:scale-y-110"
              />
            ))}
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[#D9F954]">
            Brand Voice
          </span>
        </div>
      );

    case 'brief-ai':
      return (
        <div
          className={`w-full h-full bg-[#CEF3E1] flex flex-col items-center justify-center gap-3 p-5 ${className}`}
        >
          <Workflow className="w-8 h-8 text-[#0F5132] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-base font-bold tracking-tight text-[#0B3D26]">
            Brief AI
          </span>
        </div>
      );

    case 'product-brief':
      return (
        <div
          className={`w-full h-full bg-[#F5D0FE] flex flex-col items-center justify-center gap-3 p-5 ${className}`}
        >
          <FileText className="w-8 h-8 text-[#581C87] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-base font-bold tracking-tight text-[#4C1D95]">
            Product Brief
          </span>
        </div>
      );

    case 'social-copy':
      return (
        <div
          className={`w-full h-full bg-[#FFE26A] flex flex-col items-center justify-center gap-3 p-5 ${className}`}
        >
          <MessagesSquare className="w-8 h-8 text-[#1E293B] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-base font-bold tracking-tight text-[#1E293B]">
            Social Copy
          </span>
        </div>
      );

    case 'mono-pricing':
      return (
        <div
          className={`w-full h-full bg-[#1E2024] flex flex-col items-center justify-center gap-3.5 p-5 ${className}`}
        >
          <div className="grid grid-cols-2 gap-1.5 rotate-45 transition-transform duration-300 group-hover:scale-110">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className="w-3 h-3 rounded-[3px] border-[1.75px] border-white/90 block"
              />
            ))}
          </div>
          <span className="font-display text-base font-bold tracking-tight text-white mt-1">
            Mono
          </span>
        </div>
      );

    case 'ux-review':
      return (
        <div
          className={`w-full h-full bg-[#E0EAFF] flex flex-col items-center justify-center gap-3 p-5 ${className}`}
        >
          <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <Eye className="w-8 h-8 text-[#1E3A8A] stroke-[1.75]" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[#1E3A8A]">
            UX Review
          </span>
        </div>
      );

    default:
      return (
        <div
          className={`w-full h-full bg-gradient-to-br from-brand-100 via-indigo-100 to-violet-200 flex flex-col items-center justify-center gap-2.5 p-5 text-center ${className}`}
        >
          <div className="w-11 h-11 rounded-2xl bg-white/85 shadow-sm flex items-center justify-center text-brand-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-display text-sm font-bold text-slate-900 line-clamp-2 max-w-[180px]">
            {asset.title}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 text-brand-700">
            {asset.fileFormat || 'ASSET'}
          </span>
        </div>
      );
  }
}
