import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock } from 'lucide-react';
import VeltrixLogo from './VeltrixLogo';
import { useMarket } from '../context/MarketContext';
import { STUDIO_URL } from '../utils/format';

export default function Footer() {
  const { apiConnected } = useMarket();

  return (
    <footer className="mt-20 border-t border-slate-100 bg-slate-50/70">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Ecosystem Bridge Banner: Veltrix House as Part of Veltrix */}
        <div className="rounded-2xl bg-[#0D0D12] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/10">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-300">
              <span className="w-2 h-2 rounded-full bg-brand-400" />
              Veltrix Ecosystem · Creative Agency Arm
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
              Butuh website, UI/UX, atau sistem AI custom?
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              <strong className="text-slate-200 font-medium">Veltrix House</strong> adalah divisi studio kreatif di bawah ekosistem Veltrix yang menangani proyek flagship, branding, dan kustomisasi penuh dari aset yang ada di Veltrix Market.
            </p>
          </div>

          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 hover:bg-brand-100 font-semibold text-sm transition-colors shrink-0"
          >
            <span>Kunjungi Veltrix House</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <VeltrixLogo />
            <p className="text-slate-500 leading-relaxed text-[13px]">
              Marketplace aset digital untuk kreator, developer, dan tim modern: template web, workflow n8n, prompt, skill AI, dan UI Kit.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-semibold text-slate-900">Marketplace</p>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <Link to="/" className="hover:text-brand-600 transition-colors">
                  Jelajahi Aset
                </Link>
              </li>
              <li>
                <Link to="/koleksi" className="hover:text-brand-600 transition-colors">
                  Koleksi Saya
                </Link>
              </li>
              <li>
                <Link
                  to="/kreator"
                  className="inline-flex items-center gap-1.5 hover:text-brand-600 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>Portal Tim House</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-semibold text-slate-900">Ekosistem Veltrix</p>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <a
                  href={STUDIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-brand-600 transition-colors"
                >
                  Veltrix House <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`${STUDIO_URL}/work`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-brand-600 transition-colors"
                >
                  Studi Kasus House <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={`${STUDIO_URL}/contact`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-brand-600 transition-colors"
                >
                  Konsultasi Proyek Custom <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/veltrix.house?knvt=M3Bia3JwbjBxOG93&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-brand-600 transition-colors"
                >
                  Instagram @veltrix.house <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-semibold text-slate-900">Status Integrasi API</p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600">
              <span
                className={`w-2 h-2 rounded-full ${
                  apiConnected ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              <span>{apiConnected ? 'Market REST API Aktif' : 'API Offline'}</span>
            </div>
            <p className="text-[12px] font-mono text-slate-400">
              GET /api/assets · POST /api/orders
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Veltrix Market. Bagian dari Ekosistem Veltrix.</p>
          <p>Ditenagai oleh Veltrix Market REST API</p>
        </div>
      </div>
    </footer>
  );
}
