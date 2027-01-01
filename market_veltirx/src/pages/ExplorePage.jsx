import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  Layout,
  Workflow,
  FileText,
  Sparkles,
  Grid2x2,
  ArrowUpDown,
  ChevronDown,
  RotateCcw,
  Star,
  Zap,
  ShieldCheck,
  Layers,
  Code2,
  ArrowUpRight,
  Plus,
  Quote,
  BadgeCheck,
  Eye,
} from 'lucide-react';
import { marketApi } from '../services/api';
import { useMarket } from '../context/MarketContext';
import AssetCard from '../components/AssetCard';
import AssetArtwork from '../components/AssetArtwork';
import { formatRupiah, STUDIO_URL } from '../utils/format';

const CATEGORY_TABS = [
  { id: 'all', label: 'Semua Aset', icon: LayoutGrid },
  { id: 'template-web', label: 'Template Web', icon: Layout },
  { id: 'workflow-ai', label: 'Workflow AI', icon: Workflow },
  { id: 'prompt', label: 'Prompt', icon: FileText },
  { id: 'skill-ai', label: 'Skill AI', icon: Sparkles },
  { id: 'ui-kit', label: 'UI Kit', icon: Grid2x2 },
];

const POPULAR_CHIPS = ['n8n', 'Landing Page', 'UI Kit', 'ChatGPT'];

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Rekomendasi' },
  { value: 'popular', label: 'Terpopuler' },
  { value: 'newest', label: 'Terbaru' },
  { value: 'cheapest', label: 'Harga Terendah' },
  { value: 'expensive', label: 'Harga Tertinggi' },
];

const FORMAT_OPTIONS = ['', 'HTML', 'JSON', 'TXT', 'MD'];

const VALUE_PILLARS = [
  {
    icon: Code2,
    title: 'Kualitas Siap Produksi',
    desc: 'Setiap template, workflow n8n, dan AI Skill dikurasi ketat oleh tim Veltrix Studio agar langsung berjalan rapi.',
    tint: 'bg-brand-50 text-brand-600',
  },
  {
    icon: Zap,
    title: 'Unduh File Asli Instan',
    desc: 'Tanpa menunggu approval manual. Begitu klaim atau checkout selesai, file .HTML, .JSON, .TXT, atau .MD langsung siap diunduh.',
    tint: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Layers,
    title: 'Terhubung via Ekosistem API',
    desc: 'Katalog Market tersinkron otomatis dengan studi kasus di Veltrix Studio—dari aset siap pakai hingga kustomisasi penuh.',
    tint: 'bg-sky-50 text-sky-600',
  },
  {
    icon: ShieldCheck,
    title: 'Lisensi Komersial Jelas',
    desc: 'Gunakan aset untuk proyek pribadi, startup, maupun klien agensi dengan update minor gratis selamanya.',
    tint: 'bg-emerald-50 text-emerald-600',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Template Orbit langsung memangkas waktu launch landing page SaaS kami dari 2 minggu jadi 2 hari. Struktur kodenya bersih banget.',
    name: 'Raka Pratama',
    role: 'Founder · Karsa Cloud',
    initials: 'RP',
    asset: 'Orbit — SaaS Template',
  },
  {
    quote:
      'Workflow AI Content Automation untuk n8n-nya tinggal masukin kredensial langsung jalan. Hemat puluhan jam kerja tim konten tiap bulan.',
    name: 'Nadia Kusuma',
    role: 'Head of Growth · Loka Digital',
    initials: 'NK',
    asset: 'AI Content Automation',
  },
  {
    quote:
      'Suka banget ada Skill AI berformat Markdown yang rapi seperti Brand Voice Designer & UX Review Assistant. Langsung kepakai di workflow agensi.',
    name: 'Dimas Arya',
    role: 'Product Designer · Independen',
    initials: 'DA',
    asset: 'UX Review Assistant',
  },
];

export default function ExplorePage() {
  const { catalogVersion, isTeamMember, setIsSellModalOpen, setQuickViewAsset } = useMarket();
  const searchInputRef = useRef(null);

  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [formatFilter, setFormatFilter] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [showFilters, setShowFilters] = useState(false);

  const [assets, setAssets] = useState([]);
  const [allAssets, setAllAssets] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Veltrix Market — Temukan Aset Digital';
  }, []);

  // Keyboard shortcut "/" to jump straight to search
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Fetch category counts & studio spotlight list
  useEffect(() => {
    let active = true;
    Promise.all([marketApi.getCategories(), marketApi.getAssets()])
      .then(([catRes, allRes]) => {
        if (!active) return;
        const map = {};
        (catRes.categories || []).forEach((c) => {
          map[c.id] = c.count;
        });
        setCategoryCounts(map);
        setAllAssets(allRes.data || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [catalogVersion]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    marketApi
      .getAssets({
        q: searchQuery,
        category: activeCategory,
        price: priceFilter,
        format: formatFilter,
        sort: sortBy,
      })
      .then((res) => {
        if (active) setAssets(res.data || []);
      })
      .catch((err) => {
        if (active) {
          setError(
            err.message ||
              'Tidak dapat terhubung ke Veltrix Market API. Jalankan server API pada port 4000.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [searchQuery, activeCategory, priceFilter, formatFilter, sortBy, catalogVersion]);

  const studioDrops = useMemo(
    () => allAssets.filter((a) => Boolean(a.studioProjectSlug)).slice(0, 3),
    [allAssets]
  );

  const totalDownloads = useMemo(
    () => allAssets.reduce((sum, a) => sum + (a.downloads || 0), 0),
    [allAssets]
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const handleChipClick = (tag) => {
    setSearchInput(tag);
    setSearchQuery(tag);
  };

  const hasActiveFilters =
    Boolean(searchQuery) ||
    activeCategory !== 'all' ||
    priceFilter !== 'all' ||
    Boolean(formatFilter);

  const resetAllFilters = () => {
    setSearchInput('');
    setSearchQuery('');
    setActiveCategory('all');
    setPriceFilter('all');
    setFormatFilter('');
    setSortBy('recommended');
  };

  const activeCategoryLabel =
    CATEGORY_TABS.find((c) => c.id === activeCategory)?.label || 'Aset Pilihan';

  return (
    <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 space-y-10">
      {/* 1. LUXURY HERO BANNER */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#F7F5FF] via-[#EAE5FF] to-[#BCB0FF] border border-brand-200/70 ring-1 ring-inset ring-white/80 shadow-hero">
        {/* Subtle luxury dot grid & ambient glows */}
        <div className="absolute inset-0 bg-luxury-dots opacity-55 pointer-events-none" />
        <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-white/70 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-16 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center min-h-[290px] sm:min-h-[325px]">
          {/* Left Copy, Search & Micro Stats */}
          <div className="lg:col-span-7 px-6 sm:px-10 py-8 sm:py-10 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white/90 shadow-sm text-[11.5px] font-semibold text-brand-700">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>Kurasi Eksklusif Veltrix · Template, n8n & AI Skills</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl sm:text-[44px] font-extrabold tracking-[-0.035em] text-slate-900 leading-[1.08]">
                Temukan{' '}
                <span className="bg-gradient-to-r from-brand-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Aset Digital
                </span>
              </h1>
              <p className="text-sm sm:text-[15.5px] text-slate-600 max-w-lg leading-relaxed">
                Template, workflow AI, dan aset kreatif berkualitas studio untuk mempercepat proyekmu.
              </p>
            </div>

            {/* Elevated Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-[490px] bg-white/95 backdrop-blur-md rounded-2xl p-1.5 pl-4 flex items-center gap-2 shadow-lg shadow-brand-900/5 border border-white focus-within:ring-2 focus-within:ring-brand-500/30 transition-all"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (e.target.value === '') setSearchQuery('');
                }}
                placeholder="Cari template, prompt, workflow AI..."
                className="flex-1 min-w-0 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none py-1.5"
              />
              <kbd className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-mono text-slate-400 border border-slate-200/80">
                /
              </kbd>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-brand-600/25 transition-all shrink-0"
              >
                Cari
              </button>
            </form>

            {/* Popular Tags + Micro Trust Strip */}
            <div className="space-y-3.5 pt-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500 mr-0.5">Populer</span>
                {POPULAR_CHIPS.map((tag) => {
                  const isSelected = searchQuery.toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleChipClick(isSelected ? '' : tag)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                        isSelected
                          ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                          : 'bg-white/80 hover:bg-white text-slate-600 border-white/90 shadow-sm'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-[11.5px] font-medium text-slate-600/90">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
                  <strong className="text-slate-900">{allAssets.length || 12}+</strong> Aset Terkurasi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <strong className="text-slate-900">
                    {new Intl.NumberFormat('id-ID').format(totalDownloads || 5400)}+
                  </strong>{' '}
                  Unduhan
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <strong className="text-slate-900">4.9</strong> Rating Kreator
                </span>
              </div>
            </div>
          </div>

          {/* Right: Floating 3D Glass Stack + Subtle Frosted Micro-Badges */}
          <div className="hidden lg:flex lg:col-span-5 relative h-full min-h-[325px] items-center justify-center pr-6">
            {/* Floating glass pill top-left */}
            <div className="animate-float-delayed absolute top-7 left-2 z-20 px-3 py-2 rounded-2xl bg-white/82 backdrop-blur-md border border-white shadow-lg shadow-brand-900/10 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-slate-900">Unduh Instan</p>
                <p className="text-[10px] font-mono text-slate-500">.HTML · .JSON · .MD</p>
              </div>
            </div>

            <img
              src="/images/hero/veltrix-stack.jpg"
              alt="Ilustrasi 3D Veltrix Market"
              className="animate-float-slow hero-3d-blend w-[320px] xl:w-[355px] h-[290px] object-cover object-center select-none pointer-events-none"
            />

            {/* Floating glass pill bottom-right */}
            <div className="animate-float-delayed absolute bottom-6 right-7 z-20 px-3.5 py-2 rounded-2xl bg-slate-950/82 backdrop-blur-md border border-white/15 shadow-xl flex items-center gap-2.5 text-white">
              <div className="w-7 h-7 rounded-full bg-brand-500/30 border border-brand-400/40 flex items-center justify-center text-[10px] font-bold text-brand-200">
                VS
              </div>
              <div className="leading-tight">
                <p className="text-[11px] font-semibold inline-flex items-center gap-1">
                  Veltrix Studio
                  <BadgeCheck className="w-3.5 h-3.5 text-brand-400" />
                </p>
                <p className="text-[10px] text-slate-300">Official Creator Drops</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY PILLS + FILTER CONTROL */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Kategori Aset Digital"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0"
          >
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all border ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600 to-violet-600 text-white border-brand-600 shadow-sm shadow-brand-600/20'
                      : 'bg-white text-slate-600 border-slate-200/90 hover:border-brand-300 hover:text-brand-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {typeof count === 'number' && (
                    <span
                      className={`text-[10.5px] font-mono px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold border transition-all shrink-0 ${
              showFilters || priceFilter !== 'all' || formatFilter
                ? 'bg-brand-50 text-brand-700 border-brand-200'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter</span>
            {(priceFilter !== 'all' || formatFilter) && (
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
            )}
          </button>
        </div>

        {/* Expandable Filter Panel */}
        {showFilters && (
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Harga:</span>
                {[
                  { value: 'all', label: 'Semua' },
                  { value: 'free', label: 'Gratis' },
                  { value: 'paid', label: 'Berbayar' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPriceFilter(opt.value)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      priceFilter === opt.value
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Format:</span>
                {FORMAT_OPTIONS.map((fmt) => (
                  <button
                    key={fmt || 'all'}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors ${
                      formatFilter === fmt
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
                    }`}
                  >
                    {fmt || 'Semua'}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filter
              </button>
            )}
          </div>
        )}
      </section>

      {/* 3. MAIN CATALOG GRID ("Aset Pilihan") */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {activeCategory === 'all' && !searchQuery
                ? 'Aset Pilihan'
                : searchQuery
                  ? `Hasil untuk "${searchQuery}"`
                  : activeCategoryLabel}
            </h2>
            {!loading && (
              <span className="text-xs font-medium text-slate-400">
                {assets.length} aset tersedia
              </span>
            )}
          </div>

          <div className="relative inline-flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
            <select
              aria-label="Urutkan Aset"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200/80 pl-8 pr-8 py-1.5 text-[13px] font-medium text-slate-700 rounded-xl focus:outline-none focus:border-brand-400 cursor-pointer transition-colors"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
            <p className="font-semibold">Gagal memuat katalog dari REST API</p>
            <p className="text-xs mt-1">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-100 bg-white overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-slate-100" />
                <div className="p-4 space-y-2.5">
                  <div className="h-3 w-28 bg-slate-100 rounded" />
                  <div className="h-4 w-40 bg-slate-200 rounded" />
                  <div className="h-3 w-24 bg-slate-100 rounded" />
                  <div className="flex justify-between pt-2">
                    <div className="h-4 w-20 bg-slate-100 rounded" />
                    <div className="h-8 w-8 bg-slate-100 rounded-xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : assets.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 py-16 px-6 text-center space-y-3">
            <p className="font-display font-bold text-lg text-slate-800">
              Aset tidak ditemukan
            </p>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Coba ubah kata kunci pencarian atau reset filter kategori dan harga.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Tampilkan Semua Aset
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {assets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </section>

      {/* 4. DARK OBSIDIAN SPOTLIGHT: OFFICIAL VELTRIX STUDIO EDITION */}
      {studioDrops.length > 0 && (
        <section className="relative overflow-hidden rounded-[28px] bg-[#0A0A10] bg-dark-grid text-white border border-white/10 p-6 sm:p-10 shadow-2xl">
          <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-brand-600/20 blur-[110px] pointer-events-none" />
          <div className="absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-indigo-500/15 blur-[90px] pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/10">
              <div className="space-y-2.5 max-w-xl">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-300">
                  <span className="w-2 h-2 rounded-full bg-brand-400" />
                  Edisi Resmi · Veltrix Studio Collection
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                  Dari Studi Kasus Flagship ke Aset Siap Pakai
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Karya eksplorasi unggulan <strong className="text-slate-200">Veltrix Studio</strong> kini tersedia dalam bentuk paket digital terkurasi yang bisa langsung kamu pakai—terhubung real-time lintas website lewat API.
                </p>
              </div>

              <a
                href={`${STUDIO_URL}/work`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white hover:text-slate-950 border border-white/15 text-xs font-semibold tracking-wide transition-all self-start lg:self-auto"
              >
                <span>Jelajahi Arsip Veltrix Studio</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {studioDrops.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-brand-400/50 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Link to={`/aset/${item.slug}`} className="block w-full h-full">
                      <AssetArtwork asset={item} />
                    </Link>
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur text-[10px] font-mono uppercase tracking-wider text-brand-200 border border-white/15">
                      Case · {item.studioProjectSlug}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono text-brand-300">
                        {item.category} · .{item.fileFormat}
                      </p>
                      <Link
                        to={`/aset/${item.slug}`}
                        className="block font-display text-base font-bold text-white hover:text-brand-200 transition-colors"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-white text-sm">
                        {formatRupiah(item.price)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setQuickViewAsset(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-brand-600 text-white text-[11px] font-semibold transition-colors"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Intip</span>
                        </button>
                        <a
                          href={`${STUDIO_URL}/work/${item.studioProjectSlug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 hover:border-brand-400 text-slate-300 hover:text-white text-[11px] font-medium transition-colors"
                        >
                          <span>Studio</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. LUXURY BENTO VALUE PILLARS */}
      <section className="space-y-5 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
              Standar Kurasi Veltrix
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Dirancang untuk Tim yang Bergerak Cepat
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-sm">
            Setiap aset diuji agar mudah dikustomisasi, ringan, dan langsung memberi dampak visual maupun efisiensi kerja.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card hover:shadow-card-hover hover:border-brand-200 transition-all space-y-3"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${pillar.tint}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-[15px] text-slate-900">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. SOCIAL PROOF / TESTIMONIALS */}
      <section className="space-y-5 pt-2">
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
            Ulasan Pembeli Terverifikasi
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Dipakai Kreator, Desainer & Founder
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-brand-300" />
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{t.name}</p>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-500 truncate max-w-[125px]">
                  {t.asset}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TEAM CREATOR BANNER (ONLY FOR LOGGED-IN STUDIO TEAM) OR CUSTOM STUDIO CTA FOR VISITORS */}
      {isTeamMember ? (
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-brand-50 via-violet-50 to-indigo-100/80 border border-brand-200/70 p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
              <Sparkles className="w-3.5 h-3.5" />
              Portal Tim Veltrix Studio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Publikasikan aset digital baru ke katalog resmi
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sebagai anggota Tim Veltrix Studio, kamu bisa langsung menambahkan template web, workflow n8n, atau AI skill dan menyambungkannya ke studi kasus Studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSellModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white text-sm font-semibold shadow-md shadow-brand-600/20 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Jual Aset Sekarang</span>
            </button>
            <Link
              to="/kreator"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold transition-colors"
            >
              <span>Buka Pusat Kreator</span>
            </Link>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-brand-50 via-violet-50 to-indigo-100/80 border border-brand-200/70 p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
              <Sparkles className="w-3.5 h-3.5" />
              Dikurasi Resmi oleh Tim Veltrix Studio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Butuh kustomisasi penuh atau proyek digital eksklusif?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Seluruh aset di Veltrix Market dirancang langsung oleh tim inti Veltrix Studio. Konsultasikan proyek website, branding, atau workflow AI khusus untuk bisnismu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`${STUDIO_URL}/contact`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white text-sm font-semibold shadow-md shadow-brand-600/20 transition-all"
            >
              <span>Konsultasi dengan Veltrix Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={`${STUDIO_URL}/team`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold transition-colors"
            >
              <span>Kenali Tim Studio</span>
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
