import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FolderCheck, Receipt, ArrowRight } from 'lucide-react';
import { marketApi } from '../services/api';
import { useMarket } from '../context/MarketContext';
import AssetArtwork from '../components/AssetArtwork';
import { formatDateId, formatRupiah } from '../utils/format';

export default function CollectionPage() {
  const { catalogVersion } = useMarket();
  const [tab, setTab] = useState('assets'); // assets | orders
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Koleksi Saya — Veltrix Market';
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    marketApi
      .getCollection()
      .then((res) => {
        if (!active) return;
        setItems(res.data || []);
        setOrders(res.orders || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [catalogVersion]);

  return (
    <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Koleksi Saya
          </h1>
          <p className="text-sm text-slate-500">
            Semua aset digital yang sudah kamu klaim atau beli siap diunduh kapan saja.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => setTab('assets')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'assets' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600'
            }`}
          >
            <FolderCheck className="w-3.5 h-3.5" />
            <span>Aset Dimiliki ({items.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'orders' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Riwayat Transaksi ({orders.length})</span>
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400 py-12 text-center">Memuat koleksi...</p>
      ) : tab === 'assets' ? (
        items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 py-16 text-center space-y-3">
            <p className="font-display font-bold text-lg text-slate-800">Koleksi masih kosong</p>
            <p className="text-sm text-slate-500">
              Jelajahi aset gratis atau premium untuk mulai mengisi perpustakaan asetmu.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold"
            >
              <span>Jelajahi Aset</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((asset) => (
              <div
                key={asset.id}
                className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-card flex flex-col"
              >
                <Link to={`/aset/${asset.slug}`} className="aspect-[16/9] block overflow-hidden">
                  <AssetArtwork asset={asset} />
                </Link>
                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">
                      {asset.category} · {asset.fileFormat} · v{asset.version}
                    </p>
                    <Link
                      to={`/aset/${asset.slug}`}
                      className="font-semibold text-base text-slate-900 hover:text-brand-600 mt-0.5 block"
                    >
                      {asset.title}
                    </Link>
                  </div>
                  <a
                    href={marketApi.getDownloadUrl(asset.slug)}
                    className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh File .{asset.fileFormat}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-brand-600">
                    {order.orderCode}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    Lunas
                  </span>
                  <span className="text-xs text-slate-400">{formatDateId(order.createdAt)}</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {order.items.map((i) => i.title).join(', ')}
                </p>
                <p className="text-xs text-slate-500">
                  {order.buyerName} ({order.buyerEmail}) · {order.paymentMethod}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-display text-lg font-bold text-slate-900">
                  {formatRupiah(order.total)}
                </p>
                <p className="text-[11px] text-slate-400">{order.items.length} item</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
