import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Download,
  Heart,
  ShoppingCart,
  Star,
  BadgeCheck,
  FileCode2,
  Eye,
  Code2,
  Share2,
  ShieldCheck,
  RefreshCw,
  HardDrive,
  FileType,
} from 'lucide-react';
import { marketApi } from '../services/api';
import { useMarket } from '../context/MarketContext';
import AssetArtwork from '../components/AssetArtwork';
import AssetCard from '../components/AssetCard';
import { formatRupiah, STUDIO_URL } from '../utils/format';
import { getAssetPreviewSnippet } from '../utils/previewSnippet';

export default function AssetDetailPage() {
  const { slug } = useParams();
  const {
    cart,
    wishlistIds,
    collectionIds,
    addToCart,
    setIsCartOpen,
    handleToggleWishlist,
    claimFreeAsset,
    showToast,
  } = useMarket();

  const [asset, setAsset] = useState(null);
  const [related, setRelated] = useState([]);
  const [previewTab, setPreviewTab] = useState('visual');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setPreviewTab('visual');
    marketApi
      .getAssetBySlug(slug)
      .then((res) => {
        if (!active) return;
        setAsset(res.data);
        setRelated(res.related || []);
        document.title = `${res.data.title} — Veltrix Market`;
      })
      .catch((err) => {
        if (active) setError(err.message || 'Aset tidak ditemukan.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Tautan aset berhasil disalin!', 'success');
    } catch {
      showToast('Salin tautan dari address bar browser.', 'info');
    }
  };

  if (loading) {
    return (
      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse space-y-6">
        <div className="h-4 w-32 bg-slate-100 rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 aspect-[16/10] bg-slate-100 rounded-3xl" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-8 w-3/4 bg-slate-200 rounded" />
            <div className="h-24 bg-slate-100 rounded-2xl" />
            <div className="h-12 bg-slate-200 rounded-xl" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !asset) {
    return (
      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900">Aset tidak ditemukan</h1>
        <p className="text-sm text-slate-500">{error}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Jelajahi
        </Link>
      </main>
    );
  }

  const isWishlisted = wishlistIds.includes(asset.id);
  const isOwned = collectionIds.includes(asset.id);
  const isInCart = cart.some((item) => item.id === asset.id);
  const isFree = asset.isFree || asset.price === 0;
  const snippet = getAssetPreviewSnippet(asset);

  const specs = [
    { icon: FileType, label: 'Format', value: `.${asset.fileFormat}` },
    { icon: HardDrive, label: 'Ukuran', value: asset.fileSize || '120 KB' },
    { icon: RefreshCw, label: 'Versi', value: `v${asset.version || '1.0.0'}` },
    { icon: ShieldCheck, label: 'Lisensi', value: 'Komersial' },
  ];

  return (
    <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb + Share */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Jelajahi</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-slate-400">
            {asset.category} · {asset.fileFormat} · v{asset.version || '1.0.0'}
          </span>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-brand-300 text-xs font-semibold text-slate-600 hover:text-brand-600 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Bagikan</span>
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Artwork / Live File Preview & Details */}
        <div className="lg:col-span-7 space-y-6">
          {/* Interactive Visual vs Code Preview Switcher */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewTab('visual')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    previewTab === 'visual'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Pratinjau Visual</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('code')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    previewTab === 'code'
                      ? 'bg-white text-brand-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Intip Struktur File (.{asset.fileFormat})</span>
                </button>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Cuplikan paket resmi
              </span>
            </div>

            {previewTab === 'visual' ? (
              <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200/80 shadow-card">
                <AssetArtwork asset={asset} />
              </div>
            ) : (
              <div className="rounded-3xl bg-[#0C0D14] text-slate-100 border border-slate-800 overflow-hidden shadow-xl">
                <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-slate-400">{snippet.filename}</span>
                  </div>
                  <span className="text-brand-300">{snippet.language}</span>
                </div>
                <pre className="p-5 sm:p-6 text-[12.5px] leading-relaxed font-mono text-indigo-100/90 overflow-x-auto min-h-[290px]">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* 4-Box Spec Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {specs.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-brand-600 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] text-slate-400">{spec.label}</p>
                    <p className="text-xs font-bold text-slate-900 truncate">{spec.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900">Tentang Aset Ini</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">{asset.description}</p>
          </div>

          {asset.highlights?.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6 space-y-3.5">
              <h3 className="font-display font-bold text-sm text-slate-900">
                Yang Kamu Dapatkan di Dalam Paket
              </h3>
              <ul className="space-y-2.5">
                {asset.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cross-Site Bridge Card if linked to Veltrix Studio Case Study */}
          {asset.studioProjectSlug && (
            <div className="rounded-2xl bg-[#0B0B11] bg-dark-grid text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 shadow-xl">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                  Official Case Study · Veltrix Studio
                </span>
                <p className="font-display font-semibold text-base text-white">
                  Lihat studi kasus lengkap proyek {asset.studioProjectSlug.toUpperCase()}
                </p>
                <p className="text-xs text-slate-400">
                  Aset ini diadaptasi langsung dari eksplorasi desain resmi di website Veltrix Studio.
                </p>
              </div>
              <a
                href={`${STUDIO_URL}/work/${asset.studioProjectSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-brand-100 text-xs font-semibold transition-colors shrink-0"
              >
                <span>Buka di Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Right: Sticky Purchase Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 font-semibold">
                {asset.category}
              </span>
              <span className="font-mono px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                .{asset.fileFormat}
              </span>
              <span className="inline-flex items-center gap-1 ml-auto text-amber-500 font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {asset.rating || 4.9}
              </span>
            </div>

            <h1 className="font-display text-2xl font-bold text-slate-900 leading-tight">
              {asset.title}
            </h1>
            <p className="text-sm text-slate-500">{asset.subtitle}</p>
          </div>

          <div className="py-4 border-y border-slate-100 flex items-end justify-between">
            <div>
              <p className="text-xs text-slate-400">Lisensi Komersial Standar</p>
              <p
                className={`font-display text-3xl font-extrabold tracking-tight mt-0.5 ${
                  isFree ? 'text-brand-600' : 'text-slate-900'
                }`}
              >
                {formatRupiah(asset.price)}
              </p>
            </div>
            <div className="text-right text-xs text-slate-400">
              <p>{asset.downloads || 0} unduhan</p>
              <p className="font-mono">{asset.fileSize || '120 KB'}</p>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-2.5">
            {isOwned ? (
              <button
                type="button"
                onClick={() => claimFreeAsset(asset)}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Unduh File ({asset.fileFormat})</span>
              </button>
            ) : isFree ? (
              <button
                type="button"
                onClick={() => claimFreeAsset(asset)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm shadow-brand-600/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Klaim & Unduh Gratis ({asset.fileFormat})</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (!isInCart) addToCart(asset);
                    setIsCartOpen(true);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm shadow-brand-600/20 transition-all"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{isInCart ? 'Lanjut ke Checkout' : 'Beli Sekarang'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(asset)}
                  className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-brand-300 hover:text-brand-600 text-slate-700 font-semibold text-sm transition-colors"
                >
                  {isInCart ? 'Sudah di Keranjang' : 'Tambah ke Keranjang'}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => handleToggleWishlist(asset)}
              className={`w-full py-2.5 rounded-xl border text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                isWishlisted
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
              <span>{isWishlisted ? 'Tersimpan di Wishlist' : 'Simpan ke Wishlist'}</span>
            </button>
          </div>

          {/* Creator Info */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-100 to-violet-200 text-brand-800 font-bold text-xs flex items-center justify-center">
                {asset.creator?.initials || 'VS'}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1">
                  <span>{asset.creator?.name || 'Veltrix Studio'}</span>
                  {asset.creator?.verified && (
                    <BadgeCheck className="w-4 h-4 text-brand-600" />
                  )}
                </p>
                <p className="text-xs text-slate-400">{asset.creator?.handle || '@veltrix.studio'}</p>
              </div>
            </div>
            <a
              href={`${STUDIO_URL}/contact`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              <span>Order Custom</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Tags */}
          {asset.tags?.length > 0 && (
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5 text-slate-400 mr-1" />
              {asset.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </aside>
      </div>

      {/* Related Assets */}
      {related.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <h2 className="font-display text-lg font-bold text-slate-900">Aset Serupa</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <AssetCard key={item.id} asset={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
