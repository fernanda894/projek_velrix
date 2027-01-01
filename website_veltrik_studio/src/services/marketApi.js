export const MARKET_API_URL = (
  import.meta.env.VITE_MARKET_API_URL || 'http://localhost:4000/api'
).replace(/\/+$/, '');

export const MARKET_WEB_URL = (
  import.meta.env.VITE_MARKET_WEB_URL || 'http://localhost:5174'
).replace(/\/+$/, '');

export function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  if (numeric <= 0) return 'Gratis';
  return `Rp ${new Intl.NumberFormat('id-ID').format(numeric)}`;
}

export function getMarketAssetUrl(slug) {
  return `${MARKET_WEB_URL}/aset/${encodeURIComponent(slug)}`;
}

export function getMarketThumbnailUrl(thumbnail) {
  if (!thumbnail) return '';
  if (/^https?:\/\//i.test(thumbnail)) return thumbnail;
  return `${MARKET_WEB_URL}${thumbnail.startsWith('/') ? '' : '/'}${thumbnail}`;
}

export async function fetchMarketAssets({ category = 'all', featured = '', limit = 4 } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.set('category', category);
  if (featured) params.set('featured', String(featured));
  if (limit) params.set('limit', String(limit));

  const qs = params.toString();
  const res = await fetch(`${MARKET_API_URL}/assets${qs ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error(`Market API error (${res.status})`);
  const json = await res.json();
  return json.data || [];
}

export async function fetchMarketAssetsByProject(projectSlug) {
  if (!projectSlug) return [];
  const res = await fetch(
    `${MARKET_API_URL}/assets?studioProjectSlug=${encodeURIComponent(projectSlug)}`
  );
  if (!res.ok) throw new Error(`Market API error (${res.status})`);
  const json = await res.json();
  return json.data || [];
}

export async function submitStudioInquiry(payload) {
  const res = await fetch(`${MARKET_API_URL}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Inquiry API error (${res.status})`);
  return res.json();
}
