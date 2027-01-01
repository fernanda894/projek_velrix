import express from 'express';
import cors from 'cors';
import { CATEGORY_DEFINITIONS, CATEGORY_LABEL_MAP } from './seedData.js';
import { buildDownloadableAssetFile, readStore, writeStore } from './store.js';
import {
  authenticateStudioMember,
  extractBearerToken,
  getPublicTeamRoster,
  requireStudioTeam,
  verifyMemberToken,
} from './auth.js';

const app = express();

function parseAllowedOrigins() {
  const raw = process.env.CORS_ORIGINS || '';
  return raw
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, '');
      const allowed = parseAllowedOrigins();
      if (
        allowed.includes(normalized) ||
        /^https?:\/\/localhost(:\d+)?$/i.test(normalized) ||
        /^https?:\/\/127\.0\.0\.1(:\d+)?$/i.test(normalized) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(normalized)
      ) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));

const apiRouter = express.Router();

apiRouter.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'Veltrix Market REST API',
    version: '1.1.0',
    studioUrl: process.env.STUDIO_URL || process.env.VITE_STUDIO_URL || 'http://localhost:5173',
    marketWebUrl: process.env.MARKET_WEB_URL || 'http://localhost:5174',
    auth: 'Studio Team Bearer Token required for creator & inquiry-read routes',
    endpoints: [
      'GET /api/health',
      'GET /api/auth/team',
      'POST /api/auth/login',
      'GET /api/auth/me',
      'POST /api/auth/logout',
      'GET /api/categories',
      'GET /api/assets',
      'GET /api/assets/:slug',
      'GET /api/assets/:slug/download',
      'GET /api/wishlist',
      'POST /api/wishlist/toggle',
      'GET /api/collection',
      'POST /api/orders',
      'GET /api/creator/dashboard [TEAM ONLY]',
      'POST /api/creator/assets [TEAM ONLY]',
      'DELETE /api/creator/assets/:id [TEAM ONLY]',
      'GET /api/inquiries [TEAM ONLY]',
      'POST /api/inquiries',
    ],
  });
});

apiRouter.get('/health', (_req, res) => {
  const db = readStore();
  res.json({
    ok: true,
    service: 'veltrix-market-api',
    totalAssets: db.assets.length,
    teamAuthEnabled: true,
    timestamp: new Date().toISOString(),
  });
});

// === AUTHENTICATION (KHUSUS TIM VELTRIX STUDIO) ===
apiRouter.get('/auth/team', (_req, res) => {
  res.json({
    members: getPublicTeamRoster(),
  });
});

apiRouter.post('/auth/login', (req, res) => {
  const { identifier = '', email = '', passcode = '' } = req.body || {};
  const result = authenticateStudioMember(identifier || email, passcode);
  if (!result.ok) {
    return res.status(result.status).json({ message: result.message });
  }
  return res.json({
    token: result.token,
    member: result.member,
  });
});

apiRouter.get('/auth/me', (req, res) => {
  const token = extractBearerToken(req);
  const member = verifyMemberToken(token);
  if (!member) {
    return res.status(401).json({
      authenticated: false,
      message: 'Sesi tidak valid atau sudah berakhir.',
    });
  }
  return res.json({
    authenticated: true,
    member,
  });
});

apiRouter.post('/auth/logout', (_req, res) => {
  res.json({ ok: true });
});

// === PUBLIC MARKETPLACE CATALOG ===
apiRouter.get('/categories', (_req, res) => {
  const db = readStore();
  const counts = {};
  for (const asset of db.assets) {
    counts[asset.categoryId] = (counts[asset.categoryId] || 0) + 1;
  }

  res.json({
    categories: [
      { id: 'all', label: 'Semua Aset', count: db.assets.length },
      ...CATEGORY_DEFINITIONS.map((cat) => ({
        ...cat,
        count: counts[cat.id] || 0,
      })),
    ],
  });
});

apiRouter.get('/assets', (req, res) => {
  const db = readStore();
  const {
    q = '',
    category = 'all',
    price = 'all',
    format = '',
    sort = 'recommended',
    featured = '',
    studioProjectSlug = '',
    limit = '',
  } = req.query;

  let list = [...db.assets];

  if (category && category !== 'all') {
    list = list.filter((a) => a.categoryId === String(category));
  }

  if (price === 'free') {
    list = list.filter((a) => a.isFree || Number(a.price) === 0);
  } else if (price === 'paid') {
    list = list.filter((a) => !a.isFree && Number(a.price) > 0);
  }

  if (format) {
    const targetFmt = String(format).toUpperCase();
    list = list.filter((a) => String(a.fileFormat || '').toUpperCase() === targetFmt);
  }

  if (featured === 'true') {
    list = list.filter((a) => Boolean(a.featured));
  }

  if (studioProjectSlug) {
    const targetSlug = String(studioProjectSlug).toLowerCase();
    list = list.filter(
      (a) => String(a.studioProjectSlug || '').toLowerCase() === targetSlug
    );
  }

  if (q && String(q).trim()) {
    const needle = String(q).trim().toLowerCase();
    list = list.filter((a) => {
      const haystack = [
        a.title,
        a.subtitle,
        a.description,
        a.category,
        a.fileFormat,
        a.studioProjectSlug,
        ...(a.tags || []),
        a.creator?.name,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }

  switch (sort) {
    case 'popular':
      list.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
      break;
    case 'newest':
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      break;
    case 'cheapest':
      list.sort((a, b) => (a.price || 0) - (b.price || 0));
      break;
    case 'expensive':
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
      break;
    default:
      list.sort((a, b) => {
        if (Boolean(b.featured) !== Boolean(a.featured)) {
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        }
        return (b.downloads || 0) - (a.downloads || 0);
      });
      break;
  }

  const total = list.length;
  const maxItems = Number(limit);
  if (Number.isFinite(maxItems) && maxItems > 0) {
    list = list.slice(0, maxItems);
  }

  res.json({ data: list, total });
});

apiRouter.get('/assets/:slug', (req, res) => {
  const db = readStore();
  const asset = db.assets.find(
    (a) => a.slug === req.params.slug || a.id === req.params.slug
  );
  if (!asset) {
    return res.status(404).json({ message: 'Aset tidak ditemukan.' });
  }

  const related = db.assets
    .filter((a) => a.id !== asset.id && a.categoryId === asset.categoryId)
    .slice(0, 4);

  return res.json({ data: asset, related });
});

apiRouter.get('/assets/:slug/download', (req, res) => {
  const db = readStore();
  const asset = db.assets.find(
    (a) => a.slug === req.params.slug || a.id === req.params.slug
  );
  if (!asset) {
    return res.status(404).json({ message: 'Aset tidak ditemukan.' });
  }

  asset.downloads = (asset.downloads || 0) + 1;
  writeStore(db);

  const file = buildDownloadableAssetFile(asset);
  res.setHeader('Content-Type', file.contentType);
  res.setHeader('Content-Disposition', `attachment; filename="${file.filename}"`);
  return res.send(file.content);
});

apiRouter.get('/wishlist', (_req, res) => {
  const db = readStore();
  const ids = db.wishlistIds.filter((id) => db.assets.some((a) => a.id === id));
  const data = db.assets.filter((a) => ids.includes(a.id));
  res.json({ ids, data });
});

apiRouter.post('/wishlist/toggle', (req, res) => {
  const { assetId } = req.body || {};
  if (!assetId) {
    return res.status(400).json({ message: 'assetId wajib diisi.' });
  }

  const db = readStore();
  const exists = db.assets.some((a) => a.id === assetId);
  if (!exists) {
    return res.status(404).json({ message: 'Aset tidak ditemukan.' });
  }

  const already = db.wishlistIds.includes(assetId);
  if (already) {
    db.wishlistIds = db.wishlistIds.filter((id) => id !== assetId);
  } else {
    db.wishlistIds = [assetId, ...db.wishlistIds];
  }
  writeStore(db);

  const data = db.assets.filter((a) => db.wishlistIds.includes(a.id));
  return res.json({
    wishlisted: !already,
    ids: db.wishlistIds,
    data,
  });
});

apiRouter.get('/collection', (_req, res) => {
  const db = readStore();
  const ids = db.collectionIds.filter((id) => db.assets.some((a) => a.id === id));
  const data = db.assets.filter((a) => ids.includes(a.id));
  res.json({
    ids,
    data,
    orders: db.orders,
  });
});

apiRouter.post('/orders', (req, res) => {
  const { assetIds = [], buyerName = '', buyerEmail = '', paymentMethod = 'QRIS Instan' } =
    req.body || {};

  if (!Array.isArray(assetIds) || assetIds.length === 0) {
    return res.status(400).json({ message: 'Minimal pilih 1 aset untuk checkout.' });
  }
  if (!String(buyerName).trim() || !String(buyerEmail).trim()) {
    return res.status(400).json({ message: 'Nama dan email pembeli wajib diisi.' });
  }

  const db = readStore();
  const selectedAssets = assetIds
    .map((id) => db.assets.find((a) => a.id === id))
    .filter(Boolean);

  if (selectedAssets.length === 0) {
    return res.status(404).json({ message: 'Aset yang dipilih tidak ditemukan.' });
  }

  const total = selectedAssets.reduce(
    (sum, item) => sum + (item.isFree ? 0 : Number(item.price) || 0),
    0
  );

  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
  const seq = String(db.orders.length + 1).padStart(3, '0');
  const order = {
    id: `ord-${Date.now()}`,
    orderCode: `VLX-${datePart}-${seq}`,
    buyerName: String(buyerName).trim(),
    buyerEmail: String(buyerEmail).trim(),
    paymentMethod: total === 0 ? 'Gratis (Klaim Instan)' : String(paymentMethod),
    items: selectedAssets.map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.title,
      price: a.isFree ? 0 : Number(a.price) || 0,
    })),
    total,
    status: 'paid',
    createdAt: now.toISOString(),
  };

  for (const asset of selectedAssets) {
    if (!db.collectionIds.includes(asset.id)) {
      db.collectionIds.unshift(asset.id);
    }
    asset.downloads = (asset.downloads || 0) + 1;
  }

  db.orders.unshift(order);
  writeStore(db);

  return res.status(201).json({
    order,
    collectionIds: db.collectionIds,
  });
});

// === PROTECTED CREATOR ROUTES (KHUSUS TIM VELTRIX STUDIO) ===
apiRouter.get('/creator/dashboard', requireStudioTeam, (req, res) => {
  const db = readStore();
  const totalDownloads = db.assets.reduce((sum, a) => sum + (a.downloads || 0), 0);
  const orderRevenue = db.orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const catalogBaseline = db.assets.reduce(
    (sum, a) => sum + (a.isFree ? 0 : (a.price || 0) * Math.min(a.downloads || 0, 12)),
    0
  );

  res.json({
    creator: {
      name: req.studioMember.name,
      role: req.studioMember.role,
      handle: req.studioMember.handle,
      initials: req.studioMember.initials,
      organization: 'Veltrix Studio Team',
    },
    stats: {
      totalAssets: db.assets.length,
      totalDownloads,
      totalOrders: db.orders.length,
      estimatedRevenue: orderRevenue + catalogBaseline,
    },
    assets: db.assets,
    inquiries: db.inquiries,
  });
});

apiRouter.post('/creator/assets', requireStudioTeam, (req, res) => {
  const {
    title = '',
    categoryId = 'template-web',
    fileFormat = 'HTML',
    price = 0,
    tags = '',
    description = '',
    studioProjectSlug = null,
  } = req.body || {};

  const cleanTitle = String(title).trim();
  if (cleanTitle.length < 3) {
    return res.status(400).json({ message: 'Judul aset minimal 3 karakter.' });
  }

  const db = readStore();
  const baseSlug = cleanTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  let slug = baseSlug || `asset-${Date.now()}`;
  if (db.assets.some((a) => a.slug === slug)) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const numericPrice = Math.max(0, Number(price) || 0);
  const parsedTags = Array.isArray(tags)
    ? tags.map((t) => String(t).trim()).filter(Boolean)
    : String(tags)
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

  const newAsset = {
    id: `ast-${Date.now()}`,
    slug,
    title: cleanTitle,
    subtitle:
      String(description).trim().slice(0, 110) ||
      `Aset digital ${CATEGORY_LABEL_MAP[categoryId] || 'Kreatif'} resmi dari Tim Veltrix Studio.`,
    description:
      String(description).trim() ||
      `${cleanTitle} dipublikasikan oleh ${req.studioMember.name} (Tim Veltrix Studio) dengan lisensi komersial dan unduhan instan.`,
    categoryId,
    category: CATEGORY_LABEL_MAP[categoryId] || 'Template Web',
    fileFormat: String(fileFormat || 'HTML').toUpperCase(),
    fileSize: '86 KB',
    version: '1.0.0',
    price: numericPrice,
    isFree: numericPrice === 0,
    rating: 5.0,
    downloads: 1,
    featured: false,
    coverType: 'graphic',
    thumbnail: null,
    coverOverlay: null,
    graphicKey: 'custom',
    studioProjectSlug: studioProjectSlug ? String(studioProjectSlug).trim() : null,
    tags: parsedTags.length > 0 ? parsedTags : ['Veltrix', String(fileFormat).toUpperCase()],
    highlights: [
      `Format file .${String(fileFormat || 'HTML').toUpperCase()} siap unduh langsung`,
      'Lisensi komersial untuk proyek pribadi & klien',
      'Terintegrasi otomatis dengan Veltrix Market REST API',
    ],
    creator: {
      name: req.studioMember.name,
      handle: req.studioMember.handle,
      initials: req.studioMember.initials,
      verified: true,
    },
    createdAt: new Date().toISOString(),
  };

  db.assets.unshift(newAsset);
  writeStore(db);

  return res.status(201).json({ data: newAsset });
});

apiRouter.delete('/creator/assets/:id', requireStudioTeam, (req, res) => {
  const db = readStore();
  const targetId = req.params.id;
  const idx = db.assets.findIndex((a) => a.id === targetId || a.slug === targetId);
  if (idx === -1) {
    return res.status(404).json({ message: 'Aset tidak ditemukan.' });
  }

  const [removed] = db.assets.splice(idx, 1);
  db.wishlistIds = db.wishlistIds.filter((id) => id !== removed.id);
  db.collectionIds = db.collectionIds.filter((id) => id !== removed.id);
  writeStore(db);

  return res.json({ ok: true, id: removed.id });
});

// Reading client inquiries is strictly Studio Team only; submitting from Studio Contact stays public
apiRouter.get('/inquiries', requireStudioTeam, (_req, res) => {
  const db = readStore();
  res.json({ data: db.inquiries });
});

apiRouter.post('/inquiries', (req, res) => {
  const {
    name = '',
    email = '',
    projectType = 'Website Development',
    budget = 'Custom Scope',
    message = '',
  } = req.body || {};

  if (!String(name).trim() || !String(email).trim() || !String(message).trim()) {
    return res.status(400).json({ message: 'Nama, email, dan pesan brief wajib diisi.' });
  }

  const db = readStore();
  const inquiry = {
    id: `inq-${Date.now()}`,
    name: String(name).trim(),
    email: String(email).trim(),
    projectType: String(projectType).trim(),
    budget: String(budget).trim(),
    message: String(message).trim(),
    source: 'veltrix-studio',
    createdAt: new Date().toISOString(),
  };

  db.inquiries.unshift(inquiry);
  writeStore(db);

  return res.status(201).json({ data: inquiry });
});

app.use('/api', apiRouter);
app.use('/', apiRouter);

app.use((_req, res) => {
  res.status(404).json({ message: 'Endpoint API tidak ditemukan.' });
});

export default app;
