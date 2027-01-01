import { studioData } from '../data/studioData';
import { teamData } from '../data/teamData';
import { projectData } from '../data/projectData';
import { servicesData } from '../data/servicesData';
import { faqKnowledge } from '../data/faqData';
import { MARKET_WEB_URL } from './marketApi';

let ephemeralApiKey = '';

export function getAIConfigStatus() {
  return {
    externalEnabled: Boolean(ephemeralApiKey),
  };
}

export function setEphemeralCerebrasKey(key, enabled = true) {
  ephemeralApiKey = enabled ? String(key || '').trim() : '';
  return getAIConfigStatus();
}

export function clearEphemeralCerebrasKey() {
  ephemeralApiKey = '';
  return getAIConfigStatus();
}

function buildLocalReply(userText) {
  const q = String(userText || '').toLowerCase();

  for (const item of faqKnowledge) {
    if (item.keywords.some((kw) => q.includes(kw))) {
      return item.answer;
    }
  }

  if (q.includes('team') || q.includes('tim') || q.includes('siapa') || q.includes('anggota')) {
    const members = teamData
      .filter((m) => m.status !== 'Upcoming')
      .map((m) => `- **${m.name}** — ${m.role} (${m.division})`)
      .join('\n');
    return `Tim inti **${studioData.name}** berbasis di ${studioData.location}:\n\n${members}\n\nKunjungi halaman \`/team\` untuk profil lengkap dan karya masing-masing anggota.`;
  }

  if (
    q.includes('service') ||
    q.includes('layanan') ||
    q.includes('jasa') ||
    q.includes('buat') ||
    q.includes('bikin')
  ) {
    const list = servicesData.map((s) => `- **${s.number} ${s.title}** — ${s.shortTag}`).join('\n');
    return `**${studioData.name}** menyediakan 6 layanan terintegrasi:\n\n${list}\n\nSemua pengerjaan dilakukan langsung bersama tim tanpa lapisan birokrasi.`;
  }

  if (
    q.includes('work') ||
    q.includes('project') ||
    q.includes('portofolio') ||
    q.includes('karya') ||
    q.includes('proyek')
  ) {
    const list = projectData
      .map((p) => `- **${p.name}** (${p.category}, ${p.year}) — ${p.shortDescription}`)
      .join('\n');
    return `Berikut 4 studi konsep unggulan kami:\n\n${list}\n\nJelajahi detail lengkapnya di halaman \`/work\`.`;
  }

  if (q.includes('market') || q.includes('template') || q.includes('aset') || q.includes('beli')) {
    return `Untuk pembelian template web, workflow AI n8n, prompt pack, AI Skill, dan UI Kit siap pakai, kunjungi website terpisah kami **Veltrix Market** di ${MARKET_WEB_URL}. Seluruh katalognya tersinkron secara *real-time* lewat REST API.`;
  }

  if (
    q.includes('contact') ||
    q.includes('kontak') ||
    q.includes('harga') ||
    q.includes('budget') ||
    q.includes('wa') ||
    q.includes('whatsapp') ||
    q.includes('email')
  ) {
    return `Anda dapat menghubungi **${studioData.name}** langsung melalui:\n\n- **Email:** \`${studioData.contact.email}\`\n- **WhatsApp:** \`${studioData.contact.whatsappDisplay}\`\n- **Form Project Brief:** halaman \`/contact\` (otomatis terhubung ke WhatsApp, Email, & Veltrix API).\n\n${studioData.contact.responseNote}`;
  }

  return `Halo! Saya **VELTRIX AI** (mode lokal). Anda bisa menanyakan tentang **layanan studio**, **anggota tim**, **studi kasus portofolio** (AETHER, NOIR, ORBIT, FORMA), **Veltrix Market**, atau cara **memulai proyek** bersama kami.`;
}

export async function askVeltrixAI(messages) {
  const latestUser = [...messages].reverse().find((m) => m.role === 'user');
  const prompt = latestUser?.content || '';

  if (ephemeralApiKey) {
    try {
      const systemPrompt = [
        `You are VELTRIX AI, the concise, editorial studio assistant for ${studioData.name} (${studioData.location}).`,
        `Services: ${servicesData.map((s) => s.title).join(', ')}.`,
        `Flagship Concept Studies: ${projectData.map((p) => `${p.name} (${p.category})`).join(', ')}.`,
        `Core Team: ${teamData
          .filter((m) => m.status !== 'Upcoming')
          .map((m) => `${m.name} (${m.role})`)
          .join(', ')}.`,
        `Contact Email: ${studioData.contact.email}, WhatsApp: ${studioData.contact.whatsappDisplay}.`,
        `Digital Assets Store: Veltrix Market (${MARKET_WEB_URL}).`,
        'Reply concisely in the same language as the user (Indonesian or English) using clean Markdown.',
      ].join('\n');

      const response = await fetch('https://api.cerebras.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ephemeralApiKey}`,
        },
        body: JSON.stringify({
          model: 'llama3.1-8b',
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.5,
          max_tokens: 450,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const content = data?.choices?.[0]?.message?.content?.trim();
        if (content) {
          return { content, source: 'cerebras' };
        }
      }
    } catch {
      // Fall back gracefully to local studio assistant
    }
  }

  await new Promise((resolve) => window.setTimeout(resolve, 260));
  return {
    content: buildLocalReply(prompt),
    source: 'local',
  };
}
