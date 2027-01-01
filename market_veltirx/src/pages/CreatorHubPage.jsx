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
  ShieldAlert,
  LogOut,
  ArrowLeft,
} from 'lucide-react';
import { marketApi } from '../services/api';
import { useMarket } from '../context/MarketContext';
import { TeamLoginForm } from '../components/TeamLoginModal';
import { formatDateId, formatRupiah, STUDIO_URL } from '../utils/format';

export default function CreatorHubPage() {
  const {
    isTeamMember,
    teamMember,
    authChecked,
    logoutTeam,
    setIsSellModalOpen,
    catalogVersion,
    notifyCatalogChanged,
    showToast,
  } = useMarket();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Pusat Kreator (Tim Studio) — Veltrix Market';
  }, []);

  useEffect(() => {
    if (!isTeamMember) {
      setDashboard(null);
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError('');
    marketApi
      .getCreatorDashboard()
      .then((res) => {
        if (active) setDashboard(res);
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401) {
          logoutTeam();
          return;
        }
        setError(err.message || 'Gagal memuat Pusat Kreator.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isTeamMember, catalogVersion, logoutTeam]);

  const handleDelete = async (asset) => {
    try {
      await marketApi.deleteCreatorAsset(asset.id);
      notifyCatalogChanged();
      showToast(`"${asset.title}" dihapus dari katalog.`, 'default');
    } catch (err) {
      if (err.status === 401) {
        logoutTeam();
        return;
      }
      showToast(err.message || 'Gagal menghapus aset.', 'error');
    }
  };

  if (!authChecked) {
    return (
      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-slate-400">
        Memverifikasi sesi Tim Veltrix Studio...
      </main>
    );
  }

  // Gate eksklusif untuk pengunjung umum yang belum login sebagai Tim Veltrix Studio
  if (!isTeamMember) {
    return (
      <main className="max-w-[540px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Jelajahi Aset</span>
        </Link>

        <section className="rounded-3xl border border-slate-200/80 bg-white shadow-card overflow-hidden">
          <div className="px-6 py-6 bg-gradient-to-br from-[#0B0B11] via-[#131124] to-brand-900 text-white space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-600/30 border border-brand-400/40 text-brand-200 text-[11px] font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Akses Terbatas · Khusus Tim Veltrix Studio</span>
            </span>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Portal Manajemen Produk
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Hanya anggota resmi yang terdaftar di tim{' '}
              <a
                href={`${STUDIO_URL}/team`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-200 underline hover:text-white"
              >
                Veltrix Studio
              </a>{' '}
              yang dapat menambah, menghapus produk, dan melihat brief klien masuk.
            </p>
          </div>

          <div className="p-6">
            <TeamLoginForm />
          </div>
        </section>
      </main>
    );
  }

  if (loading || !dashboard) {
    return (
      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-sm text-slate-400">
        {error ? <span className="text-rose-600">{error}</span> : 'Memuat Pusat Kreator...'}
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
            Pusat Kreator · {dashboard.creator.organization} ({teamMember?.role})
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Halo, {dashboard.creator.name}
          </h1>
          <p className="text-sm text-slate-500">
            Kelola katalog aset digital resmi, pantau pesanan, dan lihat brief custom dari Veltrix Studio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsSellModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Jual Aset Baru</span>
          </button>

          <button
            type="button"
            onClick={logoutTeam}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-sm font-semibold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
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
          <span className="font-mono text-[11px] text-emerald-600">
            Protected · Studio Team Only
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
                    <p className="text-xs text-slate-400 font-mono">
                      .{asset.fileFormat} · {asset.creator?.name || 'Veltrix Studio'}
                    </p>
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
          <span className="font-mono text-[11px] text-slate-400">Protected · GET /api/inquiries</span>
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
