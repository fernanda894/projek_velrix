import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import {
  fetchMarketAssetsByProject,
  formatRupiah,
  getMarketAssetUrl,
} from '../services/marketApi';
import { setCursorState } from '../utils/animations';

/**
 * Menampilkan produk siap pakai dari Veltrix Market yang ditautkan ke studi kasus ini
 * melalui GET /api/assets?studioProjectSlug=:slug.
 */
export default function RelatedMarketAssets({ projectSlug, projectName }) {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    let active = true;
    fetchMarketAssetsByProject(projectSlug)
      .then((list) => {
        if (active) setAssets(list);
      })
      .catch(() => {
        if (active) setAssets([]);
      });
    return () => {
      active = false;
    };
  }, [projectSlug]);

  if (!assets.length) return null;

  return (
    <section
      aria-label="Available on Veltrix Market"
      className="my-10 p-6 sm:p-8 border border-[#8B5CF6]/40 bg-gradient-to-r from-[#13111E] via-[#101016] to-[#0D0D12]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C4B5FD]">
            <ShoppingBag className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Available on Veltrix Market · Live API</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F5F5] tracking-[-0.02em]">
            Gunakan aset turunan resmi dari {projectName}
          </h2>
          <p className="text-sm text-[#A1A1AA] font-light">
            Proyek ini tersedia dalam bentuk aset digital siap pakai di website penjualan terpisah Veltrix Market.
          </p>
        </div>

        <div className="flex flex-col gap-3 min-w-[260px]">
          {assets.map((asset) => (
            <a
              key={asset.id}
              href={getMarketAssetUrl(asset.slug)}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorState('OPEN MARKET', true)}
              onMouseLeave={() => setCursorState('', false)}
              className="group p-4 border border-white/15 hover:border-[#8B5CF6] bg-[#08080C] transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C4B5FD]">
                  {asset.category} · .{asset.fileFormat}
                </p>
                <p className="font-display text-base text-[#F5F5F5] mt-0.5">{asset.title}</p>
                <p className="font-mono text-xs text-[#A1A1AA] mt-1">
                  {formatRupiah(asset.price)}
                </p>
              </div>
              <span className="w-9 h-9 border border-white/15 group-hover:bg-[#8B5CF6] group-hover:border-[#8B5CF6] flex items-center justify-center text-[#F5F5F5] shrink-0 transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
