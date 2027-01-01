import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { marketApi } from '../services/api';

const FALLBACK_TEAM = [
  { slug: 'muhammad-ananda', name: 'Muhammad Ananda', role: 'Founder & Creative Director', initials: 'MA' },
  { slug: 'fernanda-pratama', name: '𝑭𝒆𝒓𝒏𝒂𝒏𝒅𝒂 𝑷𝒓𝒂𝒕𝒂𝒎𝒂', role: 'Lead Web Engineer', initials: 'FP' },
  { slug: 'sutan', name: 'Sutan Haidar', role: 'Business Consultant', initials: 'SH' },
  { slug: 'dikimbuy', name: 'Dikimbuy', role: 'Coffee Mixologist', initials: 'DK' },
  { slug: 'malvin-mardiansah', name: 'Malvin Mardiansah', role: 'Motion & 3D Specialist', initials: 'MM' },
];

export function TeamLoginForm({ onSuccess }) {
  const { loginTeam } = useMarket();
  const [roster, setRoster] = useState(FALLBACK_TEAM);
  const [identifier, setIdentifier] = useState('muhammad-ananda');
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    marketApi
      .getTeamRoster()
      .then((res) => {
        if (active && Array.isArray(res?.members) && res.members.length > 0) {
          setRoster(res.members);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const member = await loginTeam({ identifier, passcode });
      setPasscode('');
      onSuccess?.(member);
    } catch (err) {
      setError(err.message || 'Gagal login. Periksa kembali akun dan passcode tim.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-700">
          Pilih Anggota Tim Veltrix House
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {roster.map((member) => {
            const active = identifier === member.slug;
            return (
              <button
                key={member.slug}
                type="button"
                onClick={() => setIdentifier(member.slug)}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'border-brand-600 bg-brand-50/80 ring-1 ring-brand-600/30'
                    : 'border-slate-200 bg-white hover:border-brand-300'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full font-bold text-[11px] flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {member.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{member.name}</p>
                  <p className="text-[10.5px] text-slate-500 truncate">{member.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Passcode Akses Tim House *
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type={showPasscode ? 'text' : 'password'}
            required
            autoComplete="current-password"
            placeholder="Masukkan passcode rahasia tim..."
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
          />
          <button
            type="button"
            onClick={() => setShowPasscode((prev) => !prev)}
            aria-label={showPasscode ? 'Sembunyikan passcode' : 'Tampilkan passcode'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {error && (
        <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 px-3.5 py-2.5 rounded-xl">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting || !passcode.trim()}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm shadow-brand-600/20 transition-all"
      >
        <span>{submitting ? 'Memverifikasi Akses...' : 'Masuk sebagai Tim House'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
        <span>Verifikasi sisi server · Hanya 5 anggota aktif Veltrix House</span>
      </p>
    </form>
  );
}

export default function TeamLoginModal() {
  const { isLoginModalOpen, setIsLoginModalOpen } = useMarket();

  if (!isLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
        onClick={() => setIsLoginModalOpen(false)}
      />

      <div className="animate-modal-pop relative z-10 w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-slate-900 to-indigo-950 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600/30 border border-brand-400/40 text-brand-200 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base">Login Tim Veltrix House</h2>
              <p className="text-[11px] text-slate-300">
                Kelola katalog produk & brief proyek masuk
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsLoginModalOpen(false)}
            aria-label="Tutup Login"
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <TeamLoginForm />
        </div>
      </div>
    </div>
  );
}
