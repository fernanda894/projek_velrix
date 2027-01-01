import React, { useState } from 'react';
import { X, UploadCloud, Sparkles } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { marketApi } from '../services/api';

const CATEGORY_OPTIONS = [
  { id: 'template-web', label: 'Template Web', defaultFormat: 'HTML' },
  { id: 'workflow-ai', label: 'Workflow AI', defaultFormat: 'JSON' },
  { id: 'prompt', label: 'Prompt', defaultFormat: 'TXT' },
  { id: 'skill-ai', label: 'Skill AI', defaultFormat: 'MD' },
  { id: 'ui-kit', label: 'UI Kit', defaultFormat: 'HTML' },
];

const STUDIO_PROJECTS = [
  { value: '', label: 'Tidak terhubung ke studi kasus Studio' },
  { value: 'orbit', label: 'ORBIT — SaaS Dashboard (Veltrix Studio)' },
  { value: 'forma', label: 'FORMA — Architecture (Veltrix Studio)' },
  { value: 'aether', label: 'AETHER — Spatial Audio (Veltrix Studio)' },
  { value: 'noir', label: 'NOIR — Fashion Identity (Veltrix Studio)' },
];

export default function SellAssetModal() {
  const {
    isSellModalOpen,
    setIsSellModalOpen,
    isTeamMember,
    teamMember,
    notifyCatalogChanged,
    showToast,
  } = useMarket();
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('template-web');
  const [fileFormat, setFileFormat] = useState('HTML');
  const [price, setPrice] = useState('79000');
  const [tags, setTags] = useState('Landing Page, SaaS');
  const [description, setDescription] = useState('');
  const [studioProjectSlug, setStudioProjectSlug] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isSellModalOpen || !isTeamMember) return null;

  const handleCategoryChange = (nextId) => {
    setCategoryId(nextId);
    const found = CATEGORY_OPTIONS.find((c) => c.id === nextId);
    if (found) setFileFormat(found.defaultFormat);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await marketApi.createCreatorAsset({
        title,
        categoryId,
        fileFormat,
        price: Number(price) || 0,
        tags,
        description,
        studioProjectSlug: studioProjectSlug || null,
      });
      notifyCatalogChanged();
      showToast(`"${res.data.title}" berhasil dipublikasikan ke Veltrix Market!`, 'success');
      setTitle('');
      setDescription('');
      setPrice('79000');
      setStudioProjectSlug('');
      setIsSellModalOpen(false);
    } catch (err) {
      setError(err.message || 'Gagal mempublikasikan aset.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
        onClick={() => setIsSellModalOpen(false)}
      />

      <div className="animate-modal-pop relative z-10 w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-brand-50/80 to-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base text-slate-900">
                Jual Aset Digital Baru
              </h2>
              <p className="text-xs text-slate-500">
                Dipublikasikan oleh <strong className="text-slate-700">{teamMember?.name}</strong> (Tim Veltrix Studio)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsSellModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Judul Aset *
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Noir — Lookbook Landing Template"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
              <select
                value={categoryId}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-500"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Format File</label>
              <select
                value={fileFormat}
                onChange={(e) => setFileFormat(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-500"
              >
                {['HTML', 'JSON', 'TXT', 'MD'].map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Harga (Rp) · 0 = Gratis
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi Singkat
            </label>
            <textarea
              rows="3"
              placeholder="Jelaskan kegunaan aset, isi paket, dan siapa yang paling cocok memakainya..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tag Pencarian (pisah koma)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="n8n, Landing Page, UI Kit"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tautkan ke Proyek Veltrix Studio
              </label>
              <select
                value={studioProjectSlug}
                onChange={(e) => setStudioProjectSlug(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-500"
              >
                {STUDIO_PROJECTS.map((proj) => (
                  <option key={proj.value} value={proj.value}>
                    {proj.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl bg-brand-50/70 border border-brand-100 p-3 flex items-start gap-2.5 text-xs text-brand-800">
            <Sparkles className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
            <span>
              Jika kamu menautkan ke proyek Studio (mis. <strong>NOIR</strong>), aset ini akan otomatis muncul di halaman studi kasus website <strong>Veltrix Studio</strong> lewat REST API.
            </span>
          </div>

          {error && (
            <p className="text-xs text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">{error}</p>
          )}

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsSellModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm"
            >
              {submitting ? 'Mempublikasikan...' : 'Publikasikan Aset'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
