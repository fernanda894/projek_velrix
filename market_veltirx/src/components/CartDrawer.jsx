import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, ShoppingBag, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import AssetArtwork from './AssetArtwork';
import { formatRupiah } from '../utils/format';

const PAYMENT_METHODS = ['QRIS Instan', 'Virtual Account (BCA / Mandiri)', 'GoPay / OVO / Dana'];

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    cart,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    handleCheckout,
  } = useMarket();

  const [buyerName, setBuyerName] = useState('Muhammad Ananda');
  const [buyerEmail, setBuyerEmail] = useState('ananda@veltrixstudio.id');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  if (!isCartOpen) return null;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setError('');
    setSubmitting(true);
    try {
      const order = await handleCheckout({
        buyerName,
        buyerEmail,
        paymentMethod,
      });
      setCompletedOrder(order);
    } catch (err) {
      setError(err.message || 'Gagal memproses pesanan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setCompletedOrder(null);
    setError('');
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
        onClick={handleClose}
      />

      <aside className="animate-slide-in-right relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-brand-600" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              Keranjang ({cart.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {completedOrder ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs text-brand-600 font-semibold">
                  {completedOrder.orderCode}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Pembayaran Berhasil!
                </h3>
                <p className="text-sm text-slate-500">
                  {completedOrder.items.length} aset digital sudah otomatis masuk ke{' '}
                  <strong>Koleksi Saya</strong> dan siap diunduh.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Metode</span>
                  <span className="font-medium text-slate-800">{completedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total</span>
                  <span className="font-bold text-slate-900">
                    {formatRupiah(completedOrder.total)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  navigate('/koleksi');
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition-colors"
              >
                <span>Buka Koleksi Saya & Unduh</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-semibold text-slate-800">Keranjang masih kosong</p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Tambahkan template web, workflow n8n, prompt, atau UI Kit untuk mulai checkout.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 p-3 rounded-2xl border border-slate-100 bg-slate-50/60"
                  >
                    <div className="w-20 h-14 rounded-xl overflow-hidden shrink-0">
                      <AssetArtwork asset={item} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.category} · {item.fileFormat}
                      </p>
                      <p className="text-xs font-bold text-brand-600 mt-0.5">
                        {formatRupiah(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Hapus item"
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form id="checkout-form" onSubmit={onSubmit} className="space-y-3.5 pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Data Pembeli & Pembayaran
                </p>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Email Pengiriman Lisensi
                  </label>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                  />
                </div>
                {cartTotal > 0 && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Metode Pembayaran (Simulasi API)
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                    >
                      {PAYMENT_METHODS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {error && (
                  <p className="text-xs text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">{error}</p>
                )}
              </form>
            </>
          )}
        </div>

        {!completedOrder && cart.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50/70 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Total Pembayaran</span>
              <span className="font-display text-lg font-bold text-slate-900">
                {formatRupiah(cartTotal)}
              </span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-colors"
            >
              {submitting
                ? 'Memproses Pesanan...'
                : cartTotal === 0
                  ? 'Klaim Aset Gratis Sekarang'
                  : 'Bayar & Simpan ke Koleksi'}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Akses unduh file instan via Veltrix Market API</span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
