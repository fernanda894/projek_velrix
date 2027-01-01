import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INITIAL_DB_STATE } from './seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_VERCEL = Boolean(process.env.VERCEL);
const DB_PATH = IS_VERCEL
  ? '/tmp/veltrix-market-db.json'
  : path.join(__dirname, 'data', 'db.json');

let memoryState = null;

function cloneInitial() {
  return JSON.parse(JSON.stringify(INITIAL_DB_STATE));
}

export function readStore() {
  if (memoryState) return memoryState;

  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.assets)) {
        memoryState = {
          assets: parsed.assets,
          wishlistIds: Array.isArray(parsed.wishlistIds) ? parsed.wishlistIds : [],
          collectionIds: Array.isArray(parsed.collectionIds) ? parsed.collectionIds : [],
          orders: Array.isArray(parsed.orders) ? parsed.orders : [],
          inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        };
        return memoryState;
      }
    }
  } catch {
    // Fallback to initial seed in memory
  }

  memoryState = cloneInitial();
  writeStore(memoryState);
  return memoryState;
}

export function writeStore(nextState) {
  memoryState = nextState;
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(nextState, null, 2), 'utf-8');
  } catch {
    // Read-only filesystem fallback: keep state in memory
  }
  return memoryState;
}

export function buildDownloadableAssetFile(asset) {
  const format = (asset.fileFormat || 'TXT').toUpperCase();
  const safeSlug = (asset.slug || 'veltrix-asset').replace(/[^a-z0-9-_]/gi, '-');

  if (format === 'HTML') {
    return {
      filename: `${safeSlug}.html`,
      contentType: 'text/html; charset=utf-8',
      content: `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${asset.title} — Veltrix Market</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen bg-slate-950 text-white antialiased">
  <main class="max-w-5xl mx-auto px-6 py-24 space-y-8">
    <span class="inline-block px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
      ${asset.category} · v${asset.version || '1.0.0'}
    </span>
    <h1 class="text-4xl sm:text-6xl font-bold tracking-tight">${asset.title}</h1>
    <p class="text-lg text-slate-300 max-w-2xl leading-relaxed">${asset.description}</p>
    <div class="grid sm:grid-cols-2 gap-4 pt-6">
      ${(asset.highlights || [])
        .map(
          (item) =>
            `<div class="p-5 rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-200">${item}</div>`
        )
        .join('\n      ')}
    </div>
    <footer class="pt-12 border-t border-white/10 text-xs font-mono text-slate-500">
      Downloaded from Veltrix Market · Commercial License Included
    </footer>
  </main>
</body>
</html>`,
    };
  }

  if (format === 'JSON') {
    return {
      filename: `${safeSlug}.json`,
      contentType: 'application/json; charset=utf-8',
      content: JSON.stringify(
        {
          name: asset.title,
          slug: asset.slug,
          publisher: 'Veltrix Market',
          version: asset.version || '1.0.0',
          description: asset.description,
          nodes: [
            {
              id: 'trigger-webhook',
              name: 'Webhook Trigger',
              type: 'n8n-nodes-base.webhook',
              typeVersion: 2,
              position: [240, 300],
              parameters: { httpMethod: 'POST', path: safeSlug },
            },
            {
              id: 'llm-orchestrator',
              name: 'AI Orchestrator',
              type: '@n8n/n8n-nodes-langchain.agent',
              typeVersion: 1,
              position: [540, 300],
              parameters: { prompt: `Execute workflow for ${asset.title}` },
            },
            {
              id: 'output-notify',
              name: 'Deliver Output',
              type: 'n8n-nodes-base.respondToWebhook',
              typeVersion: 1,
              position: [840, 300],
              parameters: { respondWith: 'json' },
            },
          ],
          connections: {
            'Webhook Trigger': { main: [[{ node: 'AI Orchestrator', type: 'main', index: 0 }]] },
            'AI Orchestrator': { main: [[{ node: 'Deliver Output', type: 'main', index: 0 }]] },
          },
          active: false,
        },
        null,
        2
      ),
    };
  }

  if (format === 'MD') {
    return {
      filename: `${safeSlug}.md`,
      contentType: 'text/markdown; charset=utf-8',
      content: `# ${asset.title}

> Official AI Skill by **Veltrix Market** · Version \`v${asset.version || '1.0.0'}\`

## Deskripsi
${asset.description}

## Keunggulan Paket
${(asset.highlights || []).map((h) => `- ${h}`).join('\n')}

## System Prompt Template
\`\`\`text
Act as an expert specialist for ${asset.title}.
Analyze the user's input systematically, prioritize high-impact improvements,
and return clear, immediately executable deliverables.
\`\`\`
`,
    };
  }

  return {
    filename: `${safeSlug}.txt`,
    contentType: 'text/plain; charset=utf-8',
    content: [
      '====================================================================',
      `VELTRIX MARKET — ${asset.title.toUpperCase()}`,
      `Category: ${asset.category} | Version: v${asset.version || '1.0.0'}`,
      '====================================================================',
      '',
      asset.description,
      '',
      'HIGHLIGHTS:',
      ...(asset.highlights || []).map((h, i) => `${i + 1}. ${h}`),
      '',
      'MASTER PROMPT TEMPLATE:',
      `Create a flagship output inspired by ${asset.title} for {{PROJECT_NAME}}.`,
      'Include clear visual direction, typography hierarchy, and actionable steps.',
    ].join('\n'),
  };
}
