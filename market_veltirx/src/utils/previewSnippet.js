export function getAssetPreviewSnippet(asset) {
  if (!asset) {
    return {
      filename: 'preview.txt',
      language: 'TEXT',
      code: '// Preview tidak tersedia',
    };
  }

  const format = (asset.fileFormat || 'TXT').toUpperCase();
  const slug = asset.slug || 'veltrix-asset';

  if (format === 'HTML') {
    return {
      filename: `${slug}.html`,
      language: 'HTML5 · Tailwind',
      code: `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${asset.title} — Veltrix Market</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-950 text-white antialiased">
  <section class="max-w-6xl mx-auto px-6 py-24">
    <span class="text-xs font-mono uppercase tracking-widest text-violet-400">
      ${asset.category} · v${asset.version || '1.0.0'}
    </span>
    <h1 class="mt-4 text-5xl font-bold tracking-tight">${asset.title}</h1>
    <p class="mt-4 text-slate-400 max-w-2xl">${asset.subtitle || asset.description}</p>
  </section>
</body>
</html>`,
    };
  }

  if (format === 'JSON') {
    return {
      filename: `${slug}.n8n.json`,
      language: 'n8n Workflow JSON',
      code: JSON.stringify(
        {
          name: asset.title,
          meta: {
            publisher: 'Veltrix Market',
            version: asset.version || '1.0.0',
            category: asset.category,
          },
          nodes: [
            {
              id: 'trigger-1',
              name: 'Webhook / Schedule Trigger',
              type: 'n8n-nodes-base.webhook',
              position: [220, 260],
            },
            {
              id: 'ai-agent-2',
              name: 'LLM Content & Brief Orchestrator',
              type: '@n8n/n8n-nodes-langchain.agent',
              position: [500, 260],
            },
            {
              id: 'deliver-3',
              name: 'Notion / Slack / Telegram Dispatch',
              type: 'n8n-nodes-base.httpRequest',
              position: [780, 260],
            },
          ],
          active: true,
        },
        null,
        2
      ),
    };
  }

  if (format === 'MD') {
    return {
      filename: `${slug}.skill.md`,
      language: 'Markdown AI Skill',
      code: `# ${asset.title}
> Official Veltrix AI Skill · v${asset.version || '1.0.0'}

## Role & Objective
Kamu adalah spesialis senior untuk ${asset.title}. Evaluasi input pengguna secara terstruktur, berikan rekomendasi konkret, dan pertahankan konsistensi standar Veltrix Studio.

## Input Schema
- **Brand / Product Context**: Ringkasan target audiens & nilai utama
- **Deliverable Goal**: Output spesifik yang diharapkan

## Output Format
1. Executive Diagnosis (maks. 3 poin tajam)
2. Actionable Matrix (Prioritas Tinggi -> Rendah)
3. Ready-to-Use Rewrite / Blueprint`,
    };
  }

  return {
    filename: `${slug}.txt`,
    language: 'Prompt Pack TXT',
    code: `====================================================
VELTRIX MARKET — ${asset.title.toUpperCase()}
Version: v${asset.version || '1.0.0'} | License: Commercial
====================================================

[SYSTEM CONTEXT]
Act as a senior art director & digital strategist from Veltrix Studio.

[MASTER PROMPT #01]
Create a cohesive direction for {{BRAND_NAME}} focused on:
- Visual mood: ${asset.subtitle || 'Editorial minimalism with crisp contrast'}
- Target audience: {{AUDIENCE}}
- Core deliverable: {{DELIVERABLE}}

[OUTPUT RULES]
Deliver structured variations with clear rationale, typography cues, and lighting notes.`,
  };
}
