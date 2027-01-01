import {
  SiInstagram,
  SiGithub,
  SiTiktok,
  SiTelegram,
  SiYoutube,
  SiDribbble,
  SiBehance,
  SiX,
  SiWhatsapp,
} from 'react-icons/si';
import { Globe, Linkedin } from 'lucide-react';

const PLATFORM_META = [
  { key: 'instagram', label: 'Instagram', Icon: SiInstagram },
  { key: 'tiktok', label: 'TikTok', Icon: SiTiktok },
  { key: 'telegram', label: 'Telegram', Icon: SiTelegram },
  { key: 'x', label: 'X', Icon: SiX },
  { key: 'github', label: 'GitHub', Icon: SiGithub },
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'youtube', label: 'YouTube', Icon: SiYoutube },
  { key: 'dribbble', label: 'Dribbble', Icon: SiDribbble },
  { key: 'behance', label: 'Behance', Icon: SiBehance },
  { key: 'whatsapp', label: 'WhatsApp', Icon: SiWhatsapp },
  { key: 'website', label: 'Website', Icon: Globe },
];

function extractHandle(url, key) {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    const cleaned = parsed.pathname.replace(/^\/+|\/+$/g, '');
    if (key === 'whatsapp') return 'Direct Chat';
    if (!cleaned) return parsed.hostname.replace(/^www\./, '');
    const segment = cleaned.split('/').pop();
    return segment.startsWith('@') ? segment : `@${segment}`;
  } catch {
    return url;
  }
}

export function getActiveMemberSocials(member) {
  if (!member || !member.socials) return [];
  return PLATFORM_META.map((meta) => {
    const raw = member.socials[meta.key];
    if (!raw) return null;
    if (typeof raw === 'string') {
      const url = raw.trim();
      if (!url) return null;
      return {
        ...meta,
        url,
        handle: extractHandle(url, meta.key),
      };
    }
    if (typeof raw === 'object' && raw.url) {
      return {
        ...meta,
        url: raw.url,
        handle: raw.handle || extractHandle(raw.url, meta.key),
      };
    }
    return null;
  }).filter(Boolean);
}
