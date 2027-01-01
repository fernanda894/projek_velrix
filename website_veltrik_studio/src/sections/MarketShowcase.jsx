import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ShoppingBag, Sparkles, Star, Download } from 'lucide-react';
import {
  fetchMarketAssets,
  formatRupiah,
  getMarketAssetUrl,
  getMarketThumbnailUrl,
  MARKET_WEB_URL,
} from '../services/marketApi';
import { setCursorState } from '../utils/animations';

const QUICK_FILTERS = [
  { id: 'all', label: 'Featured' },
  { id: 'template-web', label: 'Templates' },
  { id: 'workflow-ai', label: 'Workflow AI' },
  { id: 'prompt', label: 'Prompts' },
  { id: 'ui-kit', label: 'UI Kit' },
];

/**
 * Ecosystem Bridge Section — menarik aset unggulan secara live dari Veltrix Market REST API
 * dengan filter kategori interaktif, visual preview, rating, dan fallback elegan saat offline.
 */
export default function MarketShowcase() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [assets, setAssets] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | live | offline

  useEffect(() => {
    let active = true;
    setStatus('loading');
    fetchMarketAssets({
      category: activeCategory,
      featured: activeCategory === 'all' ? 'true' : '',
      limit: 4,
    })
      .then((list) => {
        if (!active) return;
        setAssets(list);
        setStatus('live');
      })
      .catch(() => {
        if (active) setStatus('offline');
      });

    return () => {
      active = false;
    };
  }, [activeCategory]);

  return (
    <section
      aria-labelledby="market-bridge-heading"
      className="relative section-spacing bg-[#0A0A0F] border-y border-white/10 overflow-hidden"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#8B5CF6]/10 blur-[140px]"
      />

      <div className="site-container relative z-10 space-y-12">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="section-label">ECOSYSTEM / VELTRIX MARKET</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[10px] uppercase tracking-[0.18em] ${
                  status === 'live'
                    ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#C4B5FD]'
                    : 'border-white/10 text-[#71717A]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    status === 'live'
                      ? 'bg-emerald-400'
                      : status === 'loading'
                        ? 'bg-[#8B5CF6] animate-pulse'
                        : 'bg-zinc-500'
                  }`}
                />
                {status === 'live'
                  ? 'Live API Connected'
                  : status === 'loading'
                    ? 'Syncing API...'
                    : 'Standalone Storefront'}
              </span>
            </div>

            <h2 id="market-bridge-heading" className="display-section uppercase text-[#F5F5F5]">
              DIGITAL ASSETS,
              <br />
              <span className="text-[#C4B5FD]">READY TO SHIP.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:text-right">
            <p className="text-[#A1A1AA] text-sm sm:text-base font-light leading-relaxed lg:ml-auto max-w-md">
              Veltrix Studio adalah bagian dari ekosistem Veltrix. Untuk pembelian template web, workflow AI n8n, prompt, dan UI Kit siap pakai, seluruh transaksi dikelola di website terpisah{' '}
              <span className="text-[#F5F5F5] font-normal">Veltrix Market</span>.
            </p>
            <a
              href={MARKET_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorState('OPEN MARKET', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#8B5CF6] hover:bg-[#7C3AED] text-[#F5F5F5] font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buka Veltrix Market</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Live API Quick Filter Strip */}
        {status !== 'offline' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {QUICK_FILTERS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                      isActive ? 'text-[#F5F5F5]' : 'text-[#71717A] hover:text-[#D4D4D8]'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#8B5CF6] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
              GET /api/assets?category={activeCategory}
            </span>
          </div>
        )}

        {/* Loading Skeleton */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="border border-white/10 bg-[#101016] animate-pulse overflow-hidden"
              >
                <div className="aspect-[16/10] bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-24 bg-white/10" />
                  <div className="h-5 w-3/4 bg-white/15" />
                  <div className="h-4 w-20 bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live API Products Grid */}
        {status === 'live' && assets.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {assets.map((asset, idx) => {
              const thumbUrl = getMarketThumbnailUrl(asset.thumbnail);
              return (
                <a
                  key={asset.id}
                  href={getMarketAssetUrl(asset.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorState('BUY ASSET', true)}
                  onMouseLeave={() => setCursorState('', false)}
                  className="group border border-white/10 hover:border-[#8B5CF6] bg-[#101016] hover:bg-[#141320] transition-all duration-400 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Visual Preview Header */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#19162B] via-[#13121E] to-[#0B0B12] border-b border-white/10">
                      {thumbUrl ? (
                        <img
                          src={thumbUrl}
                          alt={asset.title}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C4B5FD]/80">
                            .{asset.fileFormat}
                          </span>
                          <span className="font-display text-lg font-medium text-[#F5F5F5] mt-1 line-clamp-1">
                            {asset.title.split('—')[0].trim()}
                          </span>
                        </div>
                      )}
                      <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#08080C]/80 backdrop-blur border border-white/10 font-mono text-[9px] uppercase tracking-[0.2em] text-[#C4B5FD]">
                        {asset.fileFormat}
                      </span>
                      <span className="absolute top-3 right-3 font-mono text-[10px] text-white/60 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span className="text-[#C4B5FD] truncate">{asset.category}</span>
                        <span className="inline-flex items-center gap-1 text-[#A1A1AA] shrink-0">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {asset.rating || 4.9}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-medium text-[#F5F5F5] group-hover:text-[#C4B5FD] transition-colors leading-snug line-clamp-1">
                        {asset.title}
                      </h3>

                      <p className="text-xs text-[#A1A1AA] font-light leading-relaxed line-clamp-2">
                        {asset.subtitle || asset.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-sm font-semibold text-[#F5F5F5] block">
                        {formatRupiah(asset.price)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#71717A]">
                        <Download className="w-2.5 h-2.5" />
                        {asset.downloads || 0}×
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] group-hover:text-[#C4B5FD] transition-colors">
                      <span>Market</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {status === 'offline' && (
          <div className="p-8 border border-white/10 bg-[#101016] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C4B5FD]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Veltrix Market API Bridge</span>
              </p>
              <p className="font-display text-xl text-[#F5F5F5]">
                Jelajahi template web, workflow AI n8n, prompt, dan UI Kit langsung di Veltrix Market.
              </p>
              <p className="text-xs font-mono text-[#71717A]">
                Jalankan API di folder market_veltirx (port 4000) untuk melihat katalog live di sini.
              </p>
            </div>
            <a
              href={MARKET_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 hover:border-[#8B5CF6] text-xs font-mono uppercase tracking-[0.18em] text-[#F5F5F5] shrink-0"
            >
              <span>Visit Market</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
