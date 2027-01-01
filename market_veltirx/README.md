# VELTRIX MARKET — Digital Asset Marketplace & Shared REST API

Website penjualan aset digital **Veltrix Market** (Template Web, Workflow AI n8n, Prompt, Skill AI, UI Kit) yang dilengkapi **Express REST API** (siap berjalan secara lokal maupun sebagai **Vercel Serverless Function** di `api/index.js`) untuk menghubungkan **Veltrix Market** dengan **Veltrix Studio** (`../website_veltrik_studio`).

## Cara Menjalankan Lokal

```bash
npm.cmd install
npm.cmd run dev
```
- Frontend Veltrix Market: `http://localhost:5174`
- REST API Veltrix Market: `http://localhost:4000/api`

## Cara Deploy ke Vercel (2 Project Terpisah)

### 1. Deploy `market_veltirx` dulu (Frontend + `/api/*` Serverless)
- Deploy folder `market_veltirx` sebagai **Project 1** di Vercel (via `npx.cmd vercel --prod` atau GitHub import dengan Root Directory `market_veltirx`).
- File `vercel.json` dan `api/index.js` sudah otomatis menayangkan frontend Vite dari `dist/` sekaligus seluruh endpoint `/api/*`.
- Catat URL produksinya, misal: `https://veltrix-market.vercel.app`.

### 2. Deploy `website_veltrik_studio` (Project 2)
- Deploy folder `website_veltrik_studio` sebagai **Project 2** di Vercel.
- Tambahkan Environment Variables di Vercel Project Studio:
  - `VITE_MARKET_API_URL` = `https://veltrix-market.vercel.app/api`
  - `VITE_MARKET_WEB_URL` = `https://veltrix-market.vercel.app`
- Catat URL produksinya, misal: `https://veltrix-studio.vercel.app`.

### 3. Sambungkan Balik Link Studio di Project Market
- Di Vercel Project Market, tambahkan Environment Variables lalu redeploy:
  - `VITE_STUDIO_URL` = `https://veltrix-studio.vercel.app`
  - `STUDIO_URL` = `https://veltrix-studio.vercel.app`
  - `MARKET_WEB_URL` = `https://veltrix-market.vercel.app`
  - `CORS_ORIGINS` = `https://veltrix-market.vercel.app,https://veltrix-studio.vercel.app`

> **Catatan Database di Vercel:** Di Vercel Serverless, penyimpanan default `server/store.js` memakai `/tmp` (bersifat sementara / *ephemeral* saat fungsi cold-start). Data 12 produk bawaan selalu tersedia otomatis; untuk menyimpan transaksi & upload kreator secara permanen di produksi, ganti isi `server/store.js` ke database cloud seperti **Supabase** atau **Neon Postgres**.
