# Personal Profile Site

Website portofolio, CV & etalase jasa/produk terpadu dalam **3 bahasa (ID / EN / 中文)** dengan **SEO dasar** — dibangun sebagai *static site* (tanpa database, tanpa backend) menggunakan **Astro + Tailwind CSS + TypeScript**.

> Status: **Tahap dokumentasi selesai** — pengembangan kode (Tahap 2) menyusul.

## Dokumentasi

| Dokumen | Isi |
| :--- | :--- |
| [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md) | Ringkasan proyek, tujuan, target audiens, dan scope |
| [`docs/PRD.md`](docs/PRD.md) | Kebutuhan fitur (F1–F6) & kriteria keberhasilan |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Arsitektur sistem, tech stack, skema data, struktur proyek |
| [`docs/UI_UX_DESIGN_SPEC.md`](docs/UI_UX_DESIGN_SPEC.md) | Spesifikasi desain antarmuka (UI/UX) |
| [`docs/templates/`](docs/templates/) | Template proses kerja (code review, debugging, implementasi, UAT) |

## Pengembangan

```bash
npm install      # sekali saja — pasang dependensi
npm run dev      # server pengembangan di http://localhost:4321
npm run build    # hasilkan situs statis ke folder dist/
npm run check    # validasi tipe data konten (astro check)
```

Rencana implementasi lengkap: [`docs/plans/2026-12-11-website-build.md`](docs/plans/2026-12-11-website-build.md)

## Alur Kerja (Issue-Driven)

Seluruh pekerjaan dicatat sebagai [GitHub Issues](https://github.com/juliusHin/personal-profile-site/issues):

1. Perubahan/perbaikan apa pun → **buat issue dulu** (tujuan, file yang disentuh, acceptance criteria).
2. AI / junior developer mengerjakan dari issue tersebut: baca issue → ikuti rencana di `docs/plans/` → commit dengan pesan `Closes #N`.
3. Issue tertutup otomatis saat commit di-push ke branch `main`.

## Rencana Deployment

Hosting gratis (Rp0/bulan) via **Cloudflare Pages** atau **Vercel** — terhubung otomatis ke repositori ini (build command: `npm run build`, output: `dist/`). Seluruh interaksi pengunjung (LinkedIn, WhatsApp, Email, toko online) dialihkan ke kanal eksternal, tanpa form login maupun pembayaran di dalam website.
