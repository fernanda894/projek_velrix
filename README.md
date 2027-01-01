# Projek Veltrix — Ekosistem Veltrix Market & Veltrix Studio

Monorepo yang berisi dua website terpisah yang terhubung secara *real-time* melalui REST API:

- **`market_veltirx/`** — Website **Veltrix Market** (Frontend React + Vite + Tailwind) sekaligus **Express / Vercel Serverless REST API** (`/api/*`).
- **`website_veltrik_studio/`** — Website **Veltrix Studio** (Divisi Agency & Portfolio — *Part of Veltrix*) yang mengonsumsi katalog & mengirim inquiry ke API Veltrix Market.

## Deployment di Vercel (2 Project dari 1 Repo)
1. **Project `veltrix-market`** → Root Directory: `market_veltirx`
2. **Project `veltrix-studio`** → Root Directory: `website_veltrik_studio`
