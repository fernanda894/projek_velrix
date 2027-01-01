# VELTRIX STUDIO — Independent Digital Creative Studio Website

Website studio kreatif digital independen **VELTRIX STUDIO** berbasis di Indonesia, dibangun sebagai aplikasi Single Page Application (SPA) modern dengan **React 19**, **Vite 8**, **Tailwind CSS v3**, **GSAP + ScrollTrigger**, dan **Lenis Smooth Scroll**.

> **Catatan:** Seluruh proyek portofolio (`AETHER`, `NOIR`, `ORBIT`, `FORMA`) dan profil anggota tim yang tersedia secara bawaan merupakan contoh/konsep yang dirancang agar mudah diganti dengan data asli studio Anda melalui folder `src/data/`.

---

## 1. Tech Stack

- **Framework & Build:** React 19, Vite 8, JavaScript ES6+ & JSX (tanpa TypeScript, tanpa backend)
- **Routing:** React Router DOM v7 (dengan route-based code splitting)
- **Styling:** Tailwind CSS v3, `@tailwindcss/typography`, PostCSS, Autoprefixer, CSS Custom Properties
- **Motion & Smooth Scroll:** GSAP, GSAP ScrollTrigger, Lenis Smooth Scroll
- **Icons & Markdown:** Lucide React, React Icons, React Markdown

---

## 2. Cara Instalasi & Menjalankan Proyek

Pastikan **Node.js versi terbaru yang kompatibel dengan Vite 8** (disarankan Node.js v20.19+ / v22+ / v24+) sudah terpasang di komputer Anda.

> Proyek ini dapat diletakkan di dalam folder `www` milik Laragon, namun **tetap dijalankan secara independen menggunakan Node.js dan Vite** (tidak membutuhkan PHP/Apache).

### Instalasi Dependensi

```bash
npm install
```

*(Jika menggunakan Windows PowerShell dan kebijakan eksekusi skrip memblokir `npm.ps1`, gunakan `npm.cmd install`.)*

### Menjalankan Mode Development

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal (default: `http://localhost:5173`).

### Membangun Versi Produksi (Production Build)

```bash
npm run build
```

Hasil build produksi siap tayang akan tersimpan di folder `dist/`. Untuk menguji hasil build secara lokal:

```bash
npm run preview
```

---

## 3. Struktur Proyek

```text
veltrix-studio/
├── public/
│   ├── images/
│   │   ├── brand/        # Logo resmi VELTRIX STUDIO
│   │   ├── hero/         # Visual utama Hero Section
│   │   ├── studio/       # Foto ruang kerja studio
│   │   ├── team/         # Foto potret anggota tim (rasio 4:5)
│   │   └── projects/     # Cover & galeri proyek portofolio
│   ├── favicon.svg
│   ├── manifest.json
│   └── _redirects        # Fallback SPA untuk Netlify / Cloudflare Pages
├── src/
│   ├── components/
│   │   ├── layout/       # Navbar, Footer, Layout
│   │   ├── ui/           # Preloader, CustomCursor, Marquee, MagneticButton, dll.
│   │   ├── TeamCard.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── GitHubStats.jsx
│   │   └── AIChat.jsx
│   ├── sections/         # Hero, About, Team, SelectedWork, Services, TechStack, Contact
│   ├── pages/            # HomePage, AboutPage, TeamPage, TeamDetailPage, WorkPage, ProjectDetailPage, ServicesPage, ContactPage, NotFoundPage
│   ├── data/             # PUSAT KONTEN YANG MUDAH DIEDIT
│   │   ├── studioData.js
│   │   ├── teamData.js
│   │   ├── projectData.js
│   │   ├── servicesData.js
│   │   ├── navigationData.js
│   │   └── faqData.js
│   ├── hooks/            # useLenis, useGSAPAnimations, useMediaQuery
│   ├── services/         # github.js & cerebras.js
│   ├── utils/            # animations.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css         # Variabel global warna, tipografi, spacing, grain overlay
├── vercel.json           # Fallback SPA untuk Vercel
└── README.md
```

---

## 4. Panduan Kustomisasi Konten (CMS Berbasis File JS)

Seluruh teks, warna, profil tim, proyek, layanan, dan kontak dapat diubah tanpa menyentuh struktur JSX yang rumit.

### A. Cara Mengganti Foto Tim
1. Siapkan foto potret studio dengan rasio **4:5** (disarankan latar gelap netral agar serasi dengan tema studio).
2. Simpan file gambar ke folder `public/images/team/` (misalnya `budi-santoso.jpg` atau `.webp`).
3. Buka `src/data/teamData.js`, cari anggota terkait, lalu ubah properti `photo`:
   ```js
   photo: '/images/team/budi-santoso.jpg',
   ```

### B. Cara Mengubah Nama, Jabatan, Biografi & Media Sosial Anggota Tim
1. Buka `src/data/teamData.js`.
2. Edit properti `name`, `role`, `shortBio`, `intro`, `bio`, `skills`, `techStack`, `email`, dan `socials`.
3. **Aturan Tautan Media Sosial:** Ikon media sosial pada halaman profil hanya akan muncul jika URL diisi lengkap (`https://...`). Kosongkan string (`''`) untuk menyembunyikan platform tertentu.

### C. Cara Menambah Anggota Tim Baru
1. Buka `src/data/teamData.js`.
2. Salin salah satu objek di dalam array `teamData`, lalu tempel di bagian akhir array.
3. Pastikan `id`, `index` (misalnya `'07'`), dan `slug` (huruf kecil tanpa spasi, misalnya `'budi-santoso'`) bersifat unik.
4. Halaman profil `/team/budi-santoso` beserta navigasi Previous/Next akan otomatis terbuat.

### D. Cara Menambah atau Mengubah Proyek Portofolio
1. Simpan gambar cover dan galeri proyek ke `public/images/projects/`.
2. Buka `src/data/projectData.js` lalu tambahkan objek baru ke array `projectData`.
3. Isi `filterCategories` menggunakan satu atau lebih kategori yang tersedia (`'Website'`, `'UI/UX'`, `'Branding'`, `'Graphic Design'`) agar filter pada halaman `/work` bekerja otomatis.
4. Untuk proyek klien nyata, ubah `isConcept: false` dan sesuaikan `clientType` serta `liveUrl`.

### E. Cara Mengubah Layanan (Services)
Buka `src/data/servicesData.js` untuk mengedit judul layanan, deskripsi, daftar `deliverables`, `technologies`, dan gambar `previewImage`.

### F. Cara Mengubah Informasi Kontak, WhatsApp, & Detail Studio
1. Buka `src/data/studioData.js`.
2. Ubah objek `contact`:
   - `email`: Alamat email resmi studio.
   - `whatsappNumber`: Nomor WhatsApp format internasional **tanpa tanda `+` atau spasi** (contoh: `6281234567890`).
   - `whatsappDisplay`: Format tampilan nomor untuk pengunjung.
   - `projectTypes` & `budgetRanges`: Opsi dropdown pada formulir brief.
3. Ubah array `socials` untuk memperbarui link Instagram, GitHub, LinkedIn, dan WhatsApp.
4. Ubah `about.facts` untuk memperbarui tahun berdiri, lokasi, jumlah tim, dan fakta aktual studio.

### G. Cara Mengubah Warna & Tipografi Global
Buka `src/index.css` dan sesuaikan nilai variabel di dalam blok `:root` (seperti `--color-bg-primary`, `--color-accent-primary`, `--color-accent-secondary`, dan skala `clamp()`).

---

## 5. Konfigurasi Statistik GitHub (`GitHubStats`)

Komponen `src/components/GitHubStats.jsx` mengambil data publik langsung dari GitHub REST API (`https://api.github.com/users/{username}`) tanpa memerlukan token privat.

- **Cara mengaktifkan:** Isi properti `githubUsername` pada profil anggota di `src/data/teamData.js` (contoh: `githubUsername: 'username-github-anda'`).
- **Cara menyembunyikan:** Kosongkan menjadi `githubUsername: ''`.
- **Fitur bawaan:**
  - Menampilkan avatar, jumlah repositori publik, followers, following, dan tautan profil.
  - Menampilkan heatmap aktivitas Canvas 2D berdasarkan **public events terbaru (12 minggu terakhir / maksimal 100 event publik)** yang dikembalikan oleh API publik GitHub, dilengkapi label transparan mengenai batasan data API.
  - Dilengkapi loading skeleton, cache lokal selama 15 menit (`localStorage`), dan penanganan rate limit HTTP 403/429.

---

## 6. Konfigurasi VELTRIX AI Terminal (Opsional)

Website dilengkapi asisten terminal mengambang **VELTRIX AI** (`src/components/AIChat.jsx` & `src/services/cerebras.js`):

- **Mode Default (Lokal / Tanpa API Key):** Berjalan 100% di sisi browser menggunakan data studio (`studioData`, `teamData`, `projectData`, `servicesData`) dan pertanyaan saran di `src/data/faqData.js`.
- **Mode Cerebras Opsional:** Pengunjung atau admin dapat mengeklik ikon kunci di header terminal VELTRIX AI untuk memasukkan API key Cerebras sementara.
- **Catatan Keamanan Penting:**
  - Integrasi eksternal **nonaktif secara default**.
  - API key sementara **hanya disimpan di memori (RAM)** selama tab browser terbuka dan **tidak pernah disimpan ke `localStorage`** atau di-bundle ke file produksi Vite.
  - **Jangan pernah** menuliskan API key privat studio secara langsung ke dalam kode sumber atau variabel `VITE_*` yang ikut ter-build ke browser publik.

---

## 7. Panduan Deployment (Static Hosting SPA)

Karena aplikasi ini menggunakan React Router DOM (`BrowserRouter`), pastikan hosting statis mengarahkan seluruh route ke `index.html`:

- **Vercel:** File [`vercel.json`](./vercel.json) sudah tersedia dan otomatis menangani SPA rewrite.
- **Netlify / Cloudflare Pages:** File [`public/_redirects`](./public/_redirects) sudah tersedia (`/* /index.html 200`).
- **Nginx / Apache (VPS / Laragon):**
  - **Nginx:**
    ```nginx
    location / {
      try_files $uri $uri/ /index.html;
    }
    ```
  - **Apache (`.htaccess` di folder `dist/`):**
    ```apache
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
    ```

---

Designed & developed by **Veltrix Studio**.
