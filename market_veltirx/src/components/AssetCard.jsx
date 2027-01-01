import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  ShoppingCart,
  Check,
  Download,
  Layout,
  Workflow,
  FileText,
  Sparkles,
  Grid2x2,
  Eye,
  Star,
  BadgeCheck,
  Flame,
} from 'lucide-react';
import AssetArtwork from './AssetArtwork';
import { useMarket } from '../context/MarketContext';
import { formatRupiah } from '../utils/format';

function CategoryIcon({ categoryId }) {
  const cls = 'w-3.5 h-3.5 text-slate-400 shrink-0';
  switch (categoryId) {
    case 'template-web':
      return <Layout className={cls} />;
    case 'workflow-ai':
      return <Workflow className={cls} />;
    case 'prompt':
      return <FileText className={cls} />;
    case 'skill-ai':
      return <Sparkles className={cls} />;
    case 'ui-kit':
      return <Grid2x2 className={cls} />;
    default:
      return <Layout className={cls} />;
  }
}

export default function AssetCard({ asset }) {
  const {
    cart,
    wishlistIds,
    collectionIds,
    addToCart,
    handleToggleWishlist,
    claimFreeAsset,
    setQuickViewAsset,
  } = useMarket();

  const isWishlisted = wishlistIds.includes(asset.id);
  const isOwned = collectionIds.includes(asset.id);
  const isInCart = cart.some((item) => item.id === asset.id);
  const isFree = asset.isFree || asset.price === 0;
  const isPopular = (asset.downloads || 0) >= 500;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-brand-300/80 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Cover Artwork + Badges + Quick View Hover Pill + Wishlist */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Link to={`/aset/${asset.slug}`} className="block w-full h-full">
          <AssetArtwork asset={asset} />
        </Link>

        {/* Top-Left Smart Editorial Badge */}
        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
          {isOwned ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/95 backdrop-blur text-white text-[10px] font-semibold shadow-sm">
              <Check className="w-3 h-3 stroke-[2.5]" />
              Dimiliki
            </span>
          ) : asset.studioProjectSlug ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-950/75 backdrop-blur-md text-brand-200 border border-white/15 text-[10px] font-semibold shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              Studio Edition
            </span>
          ) : isPopular ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-amber-700 border border-amber-200/80 text-[10px] font-semibold shadow-sm">
              <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
              Populer
            </span>
          ) : null}
        </div>

        {/* Top-Right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggleWishlist(asset);
          }}
          aria-label={isWishlisted ? 'Hapus dari wishlist' : 'Simpan ke wishlist'}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/92 backdrop-blur-md shadow-sm flex items-center justify-center transition-all hover:scale-110 ${
            isWishlisted ? 'text-rose-500' : 'text-slate-500 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Subtle Hover Quick Preview Pill */}
        <div className="absolute inset-x-3 bottom-2.5 z-10 flex justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewAsset(asset);
            }}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/82 hover:bg-brand-600 text-white backdrop-blur-md text-[11px] font-semibold shadow-lg border border-white/15 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Pratinjau Cepat</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
            <div className="flex items-center gap-1.5 min-w-0">
              <CategoryIcon categoryId={asset.categoryId} />
              <span className="truncate">{asset.category}</span>
              <span className="text-slate-300">·</span>
              <span className="font-mono text-[10.5px] text-slate-400 uppercase">
                {asset.fileFormat}
              </span>
            </div>

            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-600 shrink-0">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {asset.rating || 4.9}
            </span>
          </div>

          <Link
            to={`/aset/${asset.slug}`}
            className="block font-semibold text-[14.5px] text-slate-900 group-hover:text-brand-600 transition-colors leading-snug line-clamp-1"
          >
            {asset.title}
          </Link>

          {/* Subtle Creator Attribution */}
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1 truncate">
              <span className="truncate">{asset.creator?.name || 'Veltrix Studio'}</span>
              {asset.creator?.verified && (
                <BadgeCheck className="w-3.5 h-3.5 text-brand-500 shrink-0" />
              )}
            </span>
            <span className="tabular-nums shrink-0">{asset.downloads || 0}× unduh</span>
          </div>
        </div>

        {/* Footer: Price + Cart/Download Action */}
        <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
          <span
            className={`text-[14.5px] font-extrabold tracking-tight ${
              isFree ? 'text-brand-600' : 'text-slate-900'
            }`}
          >
            {formatRupiah(asset.price)}
          </span>

          {isOwned ? (
            <button
              type="button"
              onClick={() => claimFreeAsset(asset)}
              title="Unduh file aset"
              className="w-8 h-8 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white flex items-center justify-center transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(asset)}
              title={isInCart ? 'Sudah di keranjang' : 'Tambah ke keranjang'}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                isInCart
                  ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                  : 'bg-brand-50 hover:bg-brand-600 text-brand-600 hover:text-white'
              }`}
            >
              {isInCart ? (
                <Check className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <ShoppingCart className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
