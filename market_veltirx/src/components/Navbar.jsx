import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Heart,
  ShoppingCart,
  Plus,
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
  Lock,
  LogOut,
} from 'lucide-react';
import VeltrixLogo from './VeltrixLogo';
import { useMarket } from '../context/MarketContext';
import { STUDIO_URL } from '../utils/format';

const PUBLIC_NAV_ITEMS = [
  { label: 'Jelajahi', to: '/' },
  { label: 'Koleksi Saya', to: '/koleksi' },
];

export default function Navbar() {
  const {
    cartCount,
    wishlistIds,
    collectionIds,
    apiConnected,
    teamMember,
    isTeamMember,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSellModalOpen,
    setIsLoginModalOpen,
    logoutTeam,
  } = useMarket();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = isTeamMember
    ? [...PUBLIC_NAV_ITEMS, { label: 'Pusat Kreator', to: '/kreator' }]
    : PUBLIC_NAV_ITEMS;

  return (
    <div className="sticky top-0 z-40">
      {/* Luxury Thin Ecosystem Bar — framing Veltrix Market + Veltrix Studio */}
      <div className="bg-[#0B0B11] text-white/90 border-b border-white/10">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3 text-[11px]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand-600/25 border border-brand-400/30 text-brand-200 font-semibold shrink-0">
              <Sparkles className="w-3 h-3" />
              <span>Ekosistem Veltrix</span>
            </span>
            <span className="text-slate-300 truncate hidden sm:inline">
              Aset digital resmi Veltrix Studio · Lisensi komersial & unduh instan
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400 font-mono text-[10px]">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  apiConnected ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {apiConnected ? 'API Live' : 'API Offline'}
            </span>
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-brand-200 hover:text-white transition-colors"
            >
              <span>Butuh proyek custom? Veltrix Studio</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Marketplace Navbar */}
      <header className="bg-white/88 backdrop-blur-xl border-b border-slate-200/70">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Logo + Navigation */}
          <div className="flex items-center gap-8 lg:gap-10">
            <Link to="/" aria-label="Veltrix Market Beranda" className="shrink-0 group">
              <VeltrixLogo />
            </Link>

            <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-7 h-16">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative h-full inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-colors ${
                      isActive
                        ? 'text-brand-600'
                        : 'text-slate-600 hover:text-slate-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {item.to === '/koleksi' && collectionIds.length > 0 && (
                        <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded-full bg-brand-50 text-brand-600 border border-brand-100 leading-none">
                          {collectionIds.length}
                        </span>
                      )}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-brand-600 to-violet-500" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors pl-4 border-l border-slate-200"
                title="Kunjungi Veltrix Studio (Divisi Agency & Custom)"
              >
                <span>Veltrix Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-500" />
              </a>
            </nav>
          </div>

          {/* Right: Wishlist, Cart, and Team-Only Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-rose-500 hover:bg-rose-50/70 transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-sm">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Keranjang Belanja"
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-brand-600 hover:bg-brand-50/80 transition-colors"
            >
              <ShoppingCart className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {isTeamMember ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsSellModalOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white text-[13px] font-semibold shadow-sm shadow-brand-600/20 transition-all active:scale-[0.98]"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Jual Aset</span>
                </button>

                <Link
                  to="/kreator"
                  title={`${teamMember.name} (${teamMember.role}) — Pusat Kreator`}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-100 to-violet-200 text-brand-800 font-bold text-xs flex items-center justify-center ring-2 ring-white shadow-sm hover:scale-105 transition-transform shrink-0"
                >
                  {teamMember.initials}
                </Link>

                <button
                  type="button"
                  onClick={logoutTeam}
                  title="Keluar dari sesi Tim Studio"
                  aria-label="Keluar dari sesi Tim Studio"
                  className="hidden sm:inline-flex p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginModalOpen(true)}
                title="Login khusus anggota Tim Veltrix Studio"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-brand-300 bg-slate-50/80 hover:bg-brand-50/60 text-slate-700 hover:text-brand-700 text-[12.5px] font-semibold transition-all"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Tim Studio</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Buka Menu"
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1 shadow-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <span>Veltrix Studio (Agency)</span>
              <ArrowUpRight className="w-4 h-4 text-brand-500" />
            </a>

            {isTeamMember ? (
              <div className="pt-2 space-y-2 border-t border-slate-100 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setIsSellModalOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Jual Aset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    logoutTeam();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar ({teamMember.name})</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsLoginModalOpen(true);
                }}
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-sm font-semibold"
              >
                <Lock className="w-4 h-4" />
                <span>Login Tim Veltrix Studio</span>
              </button>
            )}
          </div>
        )}
      </header>
    </div>
  );
}
