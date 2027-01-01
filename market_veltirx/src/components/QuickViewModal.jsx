import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Check,
  Download,
  Heart,
  ShoppingCart,
  Star,
  BadgeCheck,
  ArrowUpRight,
  Code2,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import AssetArtwork from './AssetArtwork';
import { formatRupiah, STUDIO_URL } from '../utils/format';
import { getAssetPreviewSnippet } from '../utils/previewSnippet';

export default function QuickViewModal() {
  const {
    quickViewAsset: asset,
    setQuickViewAsset,
    cart,
    wishlistIds,
    collectionIds,
    addToCart,
    setIsCartOpen,
    handleToggleWishlist,
    claimFreeAsset,
  } = useMarket();

  const [previewTab, setPreviewTab] = useState('visual'); // visual | code

  if (!asset) return null;

  const isWishlisted = wishlistIds.includes(asset.id);
  const isOwned = collectionIds.includes(asset.id);
  const isInCart = cart.some((item) => item.id === asset.id);
  const isFree = asset.isFree || asset.price === 0;
  const snippet = getAssetPreviewSnippet(asset);

  const handleClose = () => {
    setPreviewTab('visual');
    setQuickViewAsset(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="animate-modal-pop relative z-10 w-full max-w-4xl rounded-[28px] bg-white shadow-2xl border border-slate-200/80 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
              {asset.category}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 font-mono text-[11px]">
              .{asset.fileFormat} · v{asset.version || '1.0.0'}
            </span>
            {asset.studioProjectSlug && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-brand-200 text-[11px] font-medium">
                Official Veltrix Studio
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup Pratinjau"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left: Visual / Code Snippet Tabs */}
          <div className="lg:col-span-7 p-6 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-100 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewTab('visual')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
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
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    previewTab === 'code'
                      ? 'bg-white text-brand-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Intip Isi File</span>
                </button>
              </div>

              <span className="text-xs text-slate-400 font-mono">
                {asset.fileSize || '120 KB'}
              </span>
            </div>

            {previewTab === 'visual' ? (
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/80 shadow-card">
                <AssetArtwork asset={asset} />
              </div>
            ) : (
              <div className="rounded-2xl bg-[#0D0E14] text-slate-100 border border-slate-800 overflow-hidden shadow-lg">
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[11px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-slate-400">{snippet.filename}</span>
                  </div>
                  <span className="text-brand-300">{snippet.language}</span>
                </div>
                <pre className="p-4 text-[12px] leading-relaxed font-mono text-indigo-100/90 overflow-x-auto max-h-[260px]">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            )}

            {/* Highlights */}
            {asset.highlights?.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Isi Paket & Keunggulan
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {asset.highlights.slice(0, 4).map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2 text-xs text-slate-600 bg-white rounded-xl p-2.5 border border-slate-100"
                    >
                      <Check className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span className="leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Purchase & Info */}
          <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 leading-tight">
                  {asset.title}
                </h2>
                <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
                  {asset.description}
                </p>
              </div>

              <div className="flex items-center justify-between py-3.5 border-y border-slate-100">
                <div>
                  <p className="text-[11px] text-slate-400">Harga Lisensi Komersial</p>
                  <p
                    className={`font-display text-3xl font-extrabold tracking-tight ${
                      isFree ? 'text-brand-600' : 'text-slate-900'
                    }`}
                  >
                    {formatRupiah(asset.price)}
                  </p>
                </div>
                <div className="text-right space-y-0.5">
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{asset.rating || 4.9}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{asset.downloads || 0} unduhan</p>
                </div>
              </div>

              {/* Creator Mini Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold text-[11px] flex items-center justify-center">
                    {asset.creator?.initials || 'VS'}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 inline-flex items-center gap-1">
                      {asset.creator?.name || 'Veltrix Studio'}
                      {asset.creator?.verified && (
                        <BadgeCheck className="w-3.5 h-3.5 text-brand-600" />
                      )}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {asset.creator?.handle || '@veltrix.studio'}
                    </p>
                  </div>
                </div>

                {asset.studioProjectSlug && (
                  <a
                    href={`${STUDIO_URL}/work/${asset.studioProjectSlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-600 hover:underline"
                  >
                    <span>Studi Kasus</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              {isOwned ? (
                <button
                  type="button"
                  onClick={() => claimFreeAsset(asset)}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh File .{asset.fileFormat}</span>
                </button>
              ) : isFree ? (
                <button
                  type="button"
                  onClick={() => claimFreeAsset(asset)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm shadow-brand-600/20"
                >
                  <Download className="w-4 h-4" />
                  <span>Klaim & Unduh Gratis</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (!isInCart) addToCart(asset);
                    handleClose();
                    setIsCartOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm shadow-brand-600/20"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{isInCart ? 'Lanjut Checkout' : 'Beli Sekarang'}</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleWishlist(asset)}
                  className={`py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                    isWishlisted
                      ? 'border-rose-200 bg-rose-50 text-rose-600'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                  <span>{isWishlisted ? 'Disimpan' : 'Wishlist'}</span>
                </button>

                <Link
                  to={`/aset/${asset.slug}`}
                  onClick={handleClose}
                  className="py-2.5 rounded-xl border border-slate-200 hover:border-brand-300 hover:text-brand-600 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Halaman Penuh</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Update minor gratis & lisensi komersial penuh</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
