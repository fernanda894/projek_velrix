import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { marketApi } from '../services/api';
import AssetArtwork from './AssetArtwork';
import { formatRupiah } from '../utils/format';

export default function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlistIds,
    handleToggleWishlist,
    addToCart,
  } = useMarket();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isWishlistOpen) return;
    let mounted = true;
    setLoading(true);
    marketApi
      .getWishlist()
      .then((res) => {
        if (mounted) setItems(res.data || []);
      })
      .catch(() => {
        if (mounted) setItems([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [isWishlistOpen, wishlistIds]);

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
        onClick={() => setIsWishlistOpen(false)}
      />

      <aside className="animate-slide-in-right relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              Wishlist ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {loading ? (
            <p className="text-sm text-slate-400 text-center py-10">Memuat wishlist...</p>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <Heart className="w-8 h-8 mx-auto text-slate-300" />
              <p className="font-semibold text-slate-800">Belum ada aset disimpan</p>
              <p className="text-sm text-slate-500">
                Klik ikon hati pada kartu produk untuk menyimpannya di sini.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 p-3 rounded-2xl border border-slate-100 bg-slate-50/60"
              >
                <Link
                  to={`/aset/${item.slug}`}
                  onClick={() => setIsWishlistOpen(false)}
                  className="w-20 h-14 rounded-xl overflow-hidden shrink-0"
                >
                  <AssetArtwork asset={item} />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/aset/${item.slug}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="block text-sm font-semibold text-slate-900 hover:text-brand-600 truncate"
                  >
                    {item.title}
                  </Link>
                  <p className="text-[11px] text-slate-500">
                    {item.category} · {item.fileFormat}
                  </p>
                  <p className="text-xs font-bold text-brand-600 mt-0.5">
                    {formatRupiah(item.price)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    title="Tambah ke keranjang"
                    className="p-2 rounded-lg bg-brand-50 text-brand-600 hover:bg-brand-100"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleWishlist(item)}
                    title="Hapus dari wishlist"
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
