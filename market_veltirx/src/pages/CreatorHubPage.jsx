import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Package,
  Download,
  Wallet,
  ShoppingBag,
  Trash2,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { marketApi } from '../services/api';
import { useMarket } from '../context/MarketContext';
import { formatDateId, formatRupiah, STUDIO_URL } from '../utils/format';

export default function CreatorHubPage() {
  const { setIsSellModalOpen, catalogVersion, notifyCatalogChanged, showToast } = useMarket();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Pusat Kreator — Veltrix Market';
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    marketApi
      .getCreatorDashboard()
      .then((res) => {
        if (active) setDashboard(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [catalogVersion]);

  const handleDelete = async (asset) => {
    try {
      await marketApi.deleteCreatorAsset(asset.id);
      notifyCatalogChanged();
      showToast(`"${asset.title}" dihapus dari katalog.`, 'default');
    } catch (err) {
      showToast(err.message || 'Gagal menghapus aset.', 'error');
    }
  };

  if (loading || !dashboard) {
    return (
      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-sm text-slate-400">
        Memuat Pusat Kreator...
      </main>
    );
  }

  const statCards = [
    {
      label: 'Total Aset Aktif',
      value: dashboard.stats.totalAssets,
      icon: Package,
      accent: 'bg-brand-50 text-brand-600',
    },
    {
      label: 'Total Unduhan',
      value: new Intl.NumberFormat('id-ID').format(dashboard.stats.totalDownloads),
      icon: Download,
      accent: 'bg-sky-50 text-sky-600',
    },
    {
      label: 'Total Pesanan',
      value: dashboard.stats.totalOrders,
      icon: ShoppingBag,
      accent: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Estimasi Pendapatan',
      value: formatRupiah(dashboard.stats.estimatedRevenue),
      icon: Wallet,
      accent: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider">
            Pusat Kreator · {dashboard.creator.organization}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Halo, {dashboard.creator.name}
          </h1>
          <p className="text-sm text-slate-500">
            Kelola katalog aset digital, pantau pesanan, dan lihat brief custom dari Veltrix Studio.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsSellModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Jual Aset Baru</span>
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card space-y-3"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.accent}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{card.label}</p>
                <p className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Published Assets Table */}
      <section className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-card">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-slate-900">
            Katalog Aset Terpublikasi ({dashboard.assets.length})
          </h2>
          <span className="font-mono text-[11px] text-slate-400">
            GET /api/assets
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Aset</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold">Harga</th>
                <th className="px-4 py-3 font-semibold">Unduhan</th>
                <th className="px-4 py-3 font-semibold">Sinkron Studio</th>
                <th className="px-6 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dashboard.assets.map((asset) => (
                <tr key={asset.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-3.5">
                    <Link
                      to={`/aset/${asset.slug}`}
                      className="font-semibold text-slate-900 hover:text-brand-600"
                    >
                      {asset.title}
                    </Link>
                    <p className="text-xs text-slate-400 font-mono">.{asset.fileFormat}</p>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{asset.category}</td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {formatRupiah(asset.price)}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 tabular-nums">
                    {asset.downloads || 0}
                  </td>
                  <td className="px-4 py-3.5">
                    {asset.studioProjectSlug ? (
                      <a
                        href={`${STUDIO_URL}/work/${asset.studioProjectSlug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-medium hover:bg-brand-100"
                      >
                        <span>/work/{asset.studioProjectSlug}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(asset)}
                      title="Hapus aset"
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Incoming Briefs from Veltrix Studio via Shared API */}
      <section className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-card">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand-600" />
            <h2 className="font-display font-bold text-base text-slate-900">
              Brief Proyek Masuk dari Veltrix Studio ({dashboard.inquiries.length})
            </h2>
          </div>
          <span className="font-mono text-[11px] text-slate-400">POST /api/inquiries</span>
        </div>

        <div className="p-6">
          {dashboard.inquiries.length === 0 ? (
            <p className="text-sm text-slate-500">
              Belum ada inquiry proyek custom masuk. Setiap brief yang dikirim lewat halaman{' '}
              <a
                href={`${STUDIO_URL}/contact`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-600 font-medium hover:underline"
              >
                Veltrix Studio Contact
              </a>{' '}
              akan otomatis tersimpan di sini via API.
            </p>
          ) : (
            <div className="space-y-3">
              {dashboard.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-slate-900">
                      {inq.name}{' '}
                      <span className="font-normal text-slate-500">({inq.email})</span>
                    </p>
                    <span className="text-xs text-slate-400">{formatDateId(inq.createdAt)}</span>
                  </div>
                  <p className="text-xs font-medium text-brand-600">
                    {inq.projectType} · {inq.budget}
                  </p>
                  <p className="text-sm text-slate-600">{inq.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
