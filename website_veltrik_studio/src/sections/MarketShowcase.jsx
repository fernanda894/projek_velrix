import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ShoppingBag, Layers, Star, Download } from 'lucide-react';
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
 * dengan desain Swiss editorial monokrom-hangat tanpa glow neon ungu generik.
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
      className="relative section-spacing bg-[#0B0B0A] border-b border-[#F2EFE9]/10 overflow-hidden"
    >
      <div className="site-container relative z-10 space-y-12">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#F2EFE9]/10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="section-label">ECOSYSTEM / VELTRIX MARKET</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[10px] uppercase tracking-[0.18em] ${
                  status === 'live'
                    ? 'border-[#D6C7B2]/35 bg-[#121210] text-[#D6C7B2]'
                    : 'border-[#F2EFE9]/10 text-[#635F57]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    status === 'live'
                      ? 'bg-emerald-400'
                      : status === 'loading'
                        ? 'bg-[#E0522D] animate-pulse'
                        : 'bg-[#635F57]'
                  }`}
                />
                {status === 'live'
                  ? 'Live API Connected'
                  : status === 'loading'
                    ? 'Syncing API...'
                    : 'Standalone Storefront'}
              </span>
            </div>

            <h2 id="market-bridge-heading" className="display-section uppercase text-[#F2EFE9]">
              DIGITAL ASSETS,
              <br />
              <span className="display-hero-serif normal-case text-[1.12em] font-normal">
                ready to ship.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:text-right">
            <p className="text-[#9B968D] text-sm sm:text-base font-light leading-relaxed lg:ml-auto max-w-md">
              Veltrix House adalah bagian dari ekosistem Veltrix. Untuk pembelian template web, workflow AI n8n, prompt, dan UI Kit siap pakai, seluruh transaksi dikelola di website terpisah{' '}
              <span className="text-[#F2EFE9] font-normal">Veltrix Market</span>.
            </p>
            <a
              href={MARKET_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorState('OPEN MARKET', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F2EFE9] hover:bg-[#E0522D] text-[#0B0B0A] hover:text-[#F2EFE9] font-mono text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300"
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
                      isActive ? 'text-[#F2EFE9]' : 'text-[#635F57] hover:text-[#D8D3C8]'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#E0522D] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#635F57]">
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
                className="border border-[#F2EFE9]/10 bg-[#121210] animate-pulse overflow-hidden"
              >
                <div className="aspect-[16/10] bg-[#F2EFE9]/5" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-24 bg-[#F2EFE9]/10" />
                  <div className="h-5 w-3/4 bg-[#F2EFE9]/15" />
                  <div className="h-4 w-20 bg-[#F2EFE9]/10" />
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
                  className="group border border-[#F2EFE9]/10 hover:border-[#D6C7B2]/60 bg-[#121210] hover:bg-[#1A1917] transition-all duration-400 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Visual Preview Header */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1917] border-b border-[#F2EFE9]/10">
                      {thumbUrl ? (
                        <img
                          src={thumbUrl}
                          alt={asset.title}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D6C7B2]/80">
                            .{asset.fileFormat}
                          </span>
                          <span className="font-display text-lg font-medium text-[#F2EFE9] mt-1 line-clamp-1">
                            {asset.title.split('—')[0].trim()}
                          </span>
                        </div>
                      )}
                      <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#0B0B0A]/85 backdrop-blur border border-[#F2EFE9]/10 font-mono text-[9px] uppercase tracking-[0.2em] text-[#D6C7B2]">
                        {asset.fileFormat}
                      </span>
                      <span className="absolute top-3 right-3 font-mono text-[10px] text-[#F2EFE9]/65 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span className="text-[#D6C7B2] truncate">{asset.category}</span>
                        <span className="inline-flex items-center gap-1 text-[#9B968D] shrink-0">
                          <Star className="w-3 h-3 text-[#D6C7B2] fill-[#D6C7B2]" />
                          {asset.rating || 4.9}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-medium text-[#F2EFE9] group-hover:text-[#D6C7B2] transition-colors leading-snug line-clamp-1">
                        {asset.title}
                      </h3>

                      <p className="text-xs text-[#9B968D] font-light leading-relaxed line-clamp-2">
                        {asset.subtitle || asset.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-[#F2EFE9]/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-sm font-semibold text-[#F2EFE9] block">
                        {formatRupiah(asset.price)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#635F57]">
                        <Download className="w-2.5 h-2.5" />
                        {asset.downloads || 0}×
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9B968D] group-hover:text-[#E0522D] transition-colors">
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
          <div className="p-8 border border-[#F2EFE9]/10 bg-[#121210] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6C7B2]">
                <Layers className="w-3.5 h-3.5 text-[#E0522D]" />
                <span>Veltrix Market API Bridge</span>
              </p>
              <p className="font-display text-xl text-[#F2EFE9]">
                Jelajahi template web, workflow AI n8n, prompt, dan UI Kit langsung di Veltrix Market.
              </p>
              <p className="text-xs font-mono text-[#635F57]">
                Katalog produk digital siap pakai dikelola melalui storefront Veltrix Market.
              </p>
            </div>
            <a
              href={MARKET_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#F2EFE9]/20 hover:border-[#E0522D] text-xs font-mono uppercase tracking-[0.18em] text-[#F2EFE9] shrink-0"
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
