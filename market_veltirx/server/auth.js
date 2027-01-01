import crypto from 'crypto';

/**
 * Daftar resmi anggota aktif Tim Veltrix Studio (sinkron dengan website_veltrik_studio/src/data/teamData.js).
 * Hanya anggota di daftar ini yang berhak login ke Pusat Kreator, menambah/menghapus produk,
 * dan membaca brief/inquiry klien di Veltrix Market.
 */
export const STUDIO_TEAM_MEMBERS = [
  {
    id: 'member-01',
    slug: 'muhammad-ananda',
    name: 'Muhammad Ananda',
    role: 'Founder & Creative Director',
    division: 'Direction & Ecosystem Architecture',
    email: 'ananda@veltrixhouse.id',
    handle: '@muhmdananda_',
    initials: 'MA',
    verified: true,
    aliases: ['ananda', 'muhmdananda_', 'muhammad-ananda', 'ananda@veltrixstudio.id'],
  },
  {
    id: 'member-02',
    slug: 'fernanda-pratama',
    name: '𝑭𝒆𝒓𝒏𝒂𝒏𝒅𝒂 𝑷𝒓𝒂𝒕𝒂𝒎𝒂',
    role: 'Lead Web Engineer',
    division: 'Frontend Architecture & Performance',
    email: 'zdanzxy622@gmail.com',
    handle: '@danxzyy_',
    initials: 'FP',
    verified: true,
    aliases: ['fernanda', 'fernanda-pratama', 'fernanda@veltrixhouse.id', 'danxzyy_', 'hazellcatti', 'fernanda894', 'fernanda.dev', 'justin', 'justin.dev', 'justin@veltrixstudio.id'],
  },
  {
    id: 'member-03',
    slug: 'sutan',
    name: 'Sutan Haidar',
    role: 'Business Consultant',
    division: 'Business Strategy & Growth Advisory',
    email: 'sutanhaidar7@gmail.com',
    handle: '@ssutn_hdr',
    initials: 'SH',
    verified: true,
    aliases: ['sutan', 'sutan-haidar', 'ssutn_hdr', 'zkky__3', 'sutan.visual', 'sutan@veltrixhouse.id', 'sutan@veltrixstudio.id'],
  },
  {
    id: 'member-04',
    slug: 'dikimbuy',
    name: 'Dikimbuy',
    role: 'Coffee Mixologist',
    division: 'Marindra Coffee · Beverage & Mixology Craft',
    email: 'dikimbuy@veltrixhouse.id',
    handle: '@dikimbuy',
    initials: 'DK',
    verified: true,
    aliases: ['dikimbuy', 'dikimbuy@veltrixstudio.id'],
  },
  {
    id: 'member-05',
    slug: 'malvin-mardiansah',
    name: 'Malvin Mardiansah',
    role: 'Photographer',
    division: 'Editorial Photography & Visual Direction',
    email: 'mlvnslow27@gmail.com',
    handle: '@mlvndevala_',
    initials: 'MM',
    verified: true,
    aliases: ['malvin', 'malvin-mardiansah', 'mlvndevala_', 'vinndevala_', 'mlvnslow27@gmail.com'],
  },
];

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 hari
const IS_PROD = Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';

function getSigningSecret() {
  const configured = (process.env.CREATOR_AUTH_SECRET || '').trim();
  if (configured) return configured;
  if (!IS_PROD) {
    return 'local-dev-only-veltrix-studio-signing-secret';
  }
  return '';
}

function getExpectedPasscodeForMember(member) {
  const rawJson = (process.env.TEAM_PASSCODES_JSON || '').trim();
  if (rawJson) {
    try {
      const map = JSON.parse(rawJson);
      const individual = map[member.email] || map[member.slug] || map[member.id];
      if (typeof individual === 'string' && individual.trim()) {
        return individual.trim();
      }
    } catch {
      // Abaikan jika JSON env tidak valid, lanjut ke TEAM_ACCESS_PASSCODE
    }
  }

  const shared = (process.env.TEAM_ACCESS_PASSCODE || '').trim();
  if (shared) return shared;
  if (!IS_PROD) {
    return 'veltrix-dev-local';
  }
  return '';
}

function safeEqual(inputA, inputB) {
  const hashA = crypto.createHash('sha256').update(String(inputA)).digest();
  const hashB = crypto.createHash('sha256').update(String(inputB)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function toPublicMember(member) {
  return {
    id: member.id,
    slug: member.slug,
    name: member.name,
    role: member.role,
    division: member.division,
    email: member.email,
    handle: member.handle,
    initials: member.initials,
    verified: member.verified,
  };
}

export function getPublicTeamRoster() {
  return STUDIO_TEAM_MEMBERS.map((m) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    role: m.role,
    division: m.division,
    initials: m.initials,
    handle: m.handle,
  }));
}

export function findStudioTeamMember(identifier) {
  const normalized = String(identifier || '')
    .trim()
    .toLowerCase()
    .replace(/^@/, '');
  if (!normalized) return null;

  return (
    STUDIO_TEAM_MEMBERS.find(
      (m) =>
        m.email.toLowerCase() === normalized ||
        m.slug.toLowerCase() === normalized ||
        m.handle.toLowerCase().replace(/^@/, '') === normalized ||
        m.name.toLowerCase() === normalized ||
        m.aliases.includes(normalized)
    ) || null
  );
}

export function isAuthConfigured() {
  return Boolean(
    getSigningSecret() &&
      ((process.env.TEAM_ACCESS_PASSCODE || '').trim() ||
        (process.env.TEAM_PASSCODES_JSON || '').trim() ||
        !IS_PROD)
  );
}

export function authenticateStudioMember(identifier, passcode) {
  if (!isAuthConfigured()) {
    return {
      ok: false,
      status: 503,
      message: 'Autentikasi tim belum dikonfigurasi di server.',
    };
  }

  const member = findStudioTeamMember(identifier);
  if (!member) {
    return {
      ok: false,
      status: 401,
      message: 'Akses ditolak. Akun tidak terdaftar sebagai anggota Tim Veltrix House.',
    };
  }

  const expected = getExpectedPasscodeForMember(member);
  const candidate = String(passcode || '').trim();
  if (!expected || !candidate || !safeEqual(candidate, expected)) {
    return {
      ok: false,
      status: 401,
      message: 'Email/akun atau passcode tim salah.',
    };
  }

  const token = signMemberToken(member);
  return {
    ok: true,
    status: 200,
    token,
    member: toPublicMember(member),
  };
}

export function signMemberToken(member) {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error('CREATOR_AUTH_SECRET is not configured');
  }

  const payload = {
    sub: member.id,
    slug: member.slug,
    email: member.email,
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  return `${encodedPayload}.${signature}`;
}

export function verifyMemberToken(token) {
  const secret = getSigningSecret();
  if (!secret || !token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  if (!safeEqual(providedSig, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf-8'));
    if (!payload?.sub || !payload?.exp || Date.now() > Number(payload.exp)) {
      return null;
    }
    const member = STUDIO_TEAM_MEMBERS.find(
      (m) => m.id === payload.sub && m.slug === payload.slug
    );
    return member ? toPublicMember(member) : null;
  } catch {
    return null;
  }
}

export function extractBearerToken(req) {
  const header = req.headers?.authorization || '';
  if (typeof header !== 'string') return '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

export function requireStudioTeam(req, res, next) {
  const token = extractBearerToken(req);
  const member = verifyMemberToken(token);
  if (!member) {
    return res.status(401).json({
      message: 'Akses ditolak. Fitur ini khusus untuk anggota Tim Veltrix House yang sudah login.',
    });
  }
  req.studioMember = member;
  return next();
}
