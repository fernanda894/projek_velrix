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
      className="my-10 p-6 sm:p-8 border border-[#D6C7B2]/25 bg-[#121210]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6C7B2]">
            <ShoppingBag className="w-3.5 h-3.5 text-[#E0522D]" />
            <span>Available on Veltrix Market · Live API</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9] tracking-[-0.02em]">
            Gunakan aset turunan resmi dari {projectName}
          </h2>
          <p className="text-sm text-[#9B968D] font-light">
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
              className="group p-4 border border-[#F2EFE9]/15 hover:border-[#E0522D] bg-[#0B0B0A] transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C7B2]">
                  {asset.category} · .{asset.fileFormat}
                </p>
                <p className="font-display text-base text-[#F2EFE9] mt-0.5">{asset.title}</p>
                <p className="font-mono text-xs text-[#9B968D] mt-1">
                  {formatRupiah(asset.price)}
                </p>
              </div>
              <span className="w-9 h-9 border border-[#F2EFE9]/15 group-hover:bg-[#E0522D] group-hover:border-[#E0522D] flex items-center justify-center text-[#F2EFE9] shrink-0 transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
