# Dokumen Arsitektur Sistem, Pilihan Teknologi, Rancangan Data & Struktur Proyek
## Website Portofolio, CV & Etalase Terpadu (3 Bahasa + SEO)

* **Versi Dokumen:** 1.0
* **Tanggal:** Desember 2026
* **Dokumen Referensi:** `PRD.md` (Versi 2.0) & `UI_UX_DESIGN_SPEC.md`
* **Status Arsitektur:** Disetujui (Static Site Architecture / Jamstack)

---

## 1. Arsitektur Sistem (System Architecture)

Berdasarkan kebutuhan pada `PRD.md`—di mana website berfungsi sebagai pusat identitas digital 3 bahasa (`ID`, `EN`, `中文`) dengan pembaruan konten yang jarang dan seluruh transaksi/komunikasi dialihkan ke kanal eksternal (**LinkedIn, WhatsApp, Email, dan Marketplace**)—sistem dirancang menggunakan **Arsitektur Statis (*Static Site Architecture*)**.

### Diagram Alur Arsitektur

```text
+-------------------------------------------------------------------+
|                   PENGUNJUNG (HP / LAPTOP)                        |
+---------------------------------+---------------------------------+
                                  |
                                  | HTTPS (Akses Halaman /id/, /en/, /zh/)
                                  v
+-------------------------------------------------------------------+
|            HOSTING & CDN GLOBAL (Cloudflare Pages / Vercel)       |
|  - Menyajikan file HTML, CSS, & gambar WebP dari server terdekat  |
|  - Sertifikat keamanan SSL/HTTPS otomatis                         |
+---------------------------------+---------------------------------+
                                  |
           +----------------------+----------------------+
           |                      |                      |
           v                      v                      v
  [Tautan LinkedIn]      [Tautan WhatsApp /      [Tautan Toko Online /
  (Profil CV Lengkap)     Email Otomatis]         Marketplace Eksternal]
```

### Penjelasan 8 Komponen Arsitektur
1. **Frontend (Antarmuka Pengguna):** Halaman statis responsif (*Mobile-First*) dengan tata letak minimalis-profesional. Mendukung jalur bahasa terpisah (`/id/`, `/en/`, `/zh/`) lengkap dengan tag SEO (`hreflang`, `sitemap.xml`, dan *Open Graph*).
2. **Backend (Server Pemroses):** **Tidak digunakan (*No-Backend*).** Tidak ada server aktif yang memproses logika bisnis; seluruh interaksi tombol berjalan langsung di browser pengunjung.
3. **Database:** **Tidak digunakan (*Database-less*).** Digantikan oleh file kamus teks terstruktur di dalam repositori proyek.
4. **Authentication (Login & Hak Akses):** **Tidak ada login pengunjung.** Pemilik mengelola pembaruan konten melalui akun GitHub yang dilindungi verifikasi dua langkah (*2FA*).
5. **API (Integrasi Eksternal):** Menggunakan **URL Deep Links standar** (tautan LinkedIn, tautan `wa.me` dengan pesan teks terenkode otomatis, tautan `mailto:`, dan tautan produk marketplace).
6. **Hosting:** **Cloudflare Pages** atau **Vercel** (*Free Tier* dengan jaringan CDN global).
7. **Security:** Permukaan serangan minimal (*Minimal Attack Surface*) karena ketiadaan database dan form login, didukung enkripsi HTTPS otomatis serta perlindungan DDoS bawaan CDN.
8. **Estimasi Biaya Operasional:** **Rp0 / bulan** untuk hosting, SSL, dan penyimpanan data. Satu-satunya biaya wajib adalah perpanjangan domain custom (**± Rp150.000 – Rp250.000 / tahun**).

---

## 2. Pilihan Teknologi (Tech Stack)

### Perbandingan Teknologi yang Dievaluasi

| Kriteria | Pilihan Terpilih: Astro + Tailwind CSS | Alternatif Pembanding: HTML + Tailwind + Vanilla JS |
| :--- | :--- | :--- |
| **Mekanisme Kerja** | *Static Site Generator* yang mengompilasi satu templat desain dan file data 3 bahasa menjadi halaman HTML murni. | Menulis tiga file HTML terpisah secara manual untuk masing-masing bahasa. |
| **Kelebihan** | • Otomatis menghasilkan jalur `/id/`, `/en/`, `/zh/`, tag `hreflang`, dan `sitemap.xml` untuk SEO.<br>• Desain cukup dibuat sekali; pembaruan konten dilakukan di satu file data.<br>• Menghasilkan HTML murni yang sangat ringan tanpa beban JavaScript berlebih. | • Tidak membutuhkan alat pembangun (*build tools*).<br>• Bisa langsung dibuka di browser tanpa instalasi Node.js. |
| **Kekurangan & Risiko** | Membutuhkan satu langkah proses *build* otomatis saat unggah perubahan ke hosting. | Duplikasi kode tinggi; perubahan tata letak harus disalin manual ke 3 file sehingga rawan tidak sinkron. |

### Daftar Teknologi yang Digunakan
* **Framework Utama:** **Astro** (v4/v5) — Pembangun website statis berkecepatan tinggi dengan dukungan bawaan untuk rute multi-bahasa (*i18n*).
* **Styling & UI:** **Tailwind CSS** — Kerangka kerja CSS berbasis utilitas untuk membangun desain minimalis-profesional dan responsif secara konsisten.
* **Bahasa Pemrograman & Skema Data:** **TypeScript** (`content.ts`) — Memberikan validasi otomatis agar tidak ada kolom terjemahan atau tautan yang terlewat saat pemilik mengedit konten.
* **Integrasi SEO:** **@astrojs/sitemap** + tag HTML `<meta>` & `<link rel="alternate" hreflang="...">`.
* **Optimasi Aset Gambar:** Format **WebP** dengan pemuatan malas (*lazy loading*) untuk katalog produk.
* **Version Control & Deployment:** **GitHub** terhubung otomatis (*CI/CD*) ke **Cloudflare Pages** atau **Vercel**.

---

## 3. Rancangan Database / Penyimpanan Data (Flat-File Data Schema)

Karena arsitektur ini tidak menggunakan database relasional maupun NoSQL, seluruh data aplikasi disimpan dalam **file terstruktur lokal (`src/data/content.ts`)** dan aset statis pada folder **`public/`**. Pendekatan ini menjamin waktu baca 0 milidetik saat website diakses pengunjung.

### A. Skema Pengaturan Global (`GLOBAL_CONFIG`)
Menyimpan data identitas dan tautan utama yang berlaku seragam di ketiga bahasa:

| Nama Field | Tipe Data | Wajib | Contoh Nilai | Keterangan |
| :--- | :--- | :---: | :--- | :--- |
| `ownerName` | `string` | Ya | `"Budi Santoso"` | Nama pemilik yang tampil di header, hero, dan footer. |
| `profileImage` | `string` | Ya | `"/profile.webp"` | Jalur file foto profil di dalam folder `public/`. |
| `linkedinUrl` | `string` | Ya | `"https://linkedin.com/in/..."` | Tautan langsung ke profil CV LinkedIn. |
| `email` | `string` | Ya | `"halo@namadomain.com"` | Alamat email aktif untuk tombol kontak. |
| `whatsappNumber` | `string` | Ya | `"6281234567890"` | Nomor WhatsApp format internasional tanpa tanda `+`. |
| `onlineStoreUrl` | `string` | Ya | `"https://shopee.co.id/..."` | Tautan utama toko online di bagian footer. |

### B. Skema Konten Per Bahasa (`CONTENT['id' | 'en' | 'zh']`)
Setiap bahasa memiliki struktur objek yang identik untuk menjamin konsistensi tampilan dan SEO:

1. **Entitas SEO (`seo`)**
   * `title` (`string`): Judul halaman pada tab browser & hasil pencarian Google.
   * `description` (`string`): Ringkasan deskripsi halaman (maksimal ±155 karakter).
   * `ogImage` (`string`): Jalur gambar pratinjau tautan saat dibagikan (`/og-cover.jpg`).
2. **Entitas Navigasi (`nav`)**
   * `profile` (`string`), `services` (`string`), `products` (`string`): Label menu navigasi atas.
3. **Entitas Profil / Hero (`hero`)**
   * `badge` (`string`): Label kecil di atas judul utama.
   * `headline` (`string`): Kalimat perkenalan utama.
   * `summary` (`string`): Ringkasan latar belakang 2–3 kalimat.
   * `linkedinCta` (`string`), `emailCta` (`string`): Label tombol aksi utama & sekunder.
4. **Entitas Jasa & Portofolio (`servicesSection.items[]` — Daftar/Array)**
   * `title` (`string`): Nama jasa atau judul studi kasus proyek.
   * `description` (`string`): Penjelasan singkat manfaat atau hasil proyek.
   * `waMessage` (`string`): Draf pesan otomatis yang akan terisi saat tombol WhatsApp diklik.
5. **Entitas Katalog Produk (`productsSection.items[]` — Daftar/Array)**
   * `name` (`string`): Nama produk.
   * `description` (`string`): Deskripsi singkat spesifikasi atau varian.
   * `image` (`string`): Jalur foto produk (`/products/nama-file.webp`).
   * `storeLabel` (`string`, *opsional*): Label tombol marketplace (misal: *"Beli di Toko Online"*).
   * `storeUrl` (`string`, *opsional*): Tautan langsung halaman produk di marketplace.
   * `waMessage` (`string`, *opsional*): Draf pesan otomatis pemesanan via WhatsApp.

---

## 4. Struktur Proyek (Project Directory Structure)

Susunan direktori dirancang agar pemisahan antara **data konten**, **komponen tampilan**, dan **aset gambar** mudah dipahami bahkan oleh pengguna non-teknis:

```text
website-portofolio/
├── public/                         # Aset statis yang dapat diakses langsung via URL
│   ├── favicon.svg                 # Ikon kecil pada tab browser
│   ├── og-cover.jpg                # Gambar banner pratinjau link (1200x630 px)
│   ├── profile.webp                # Foto profil utama (rasio 1:1, terkompresi)
│   ├── robots.txt                  # Aturan perayapan untuk mesin pencari (Google)
│   └── products/                   # Folder khusus foto katalog produk
│       ├── produk-1.webp
│       └── produk-2.webp
├── src/
│   ├── components/                 # Komponen antarmuka yang dapat digunakan ulang
│   │   └── PortfolioPage.astro     # Tata letak bagian Profil, Jasa/Karya, & Produk
│   ├── data/                       # Pusat penyimpanan data konten (pengganti database)
│   │   └── content.ts              # Kamus konten 3 bahasa (ID, EN, ZH) & konfigurasi kontak
│   ├── layouts/                    # Kerangka dasar HTML seluruh halaman
│   │   └── BaseLayout.astro        # Meta SEO, tag hreflang, sticky header, & footer
│   └── pages/                      # Penentu rute alamat URL website
│       ├── index.astro             # Halaman akar (/) yang mengalihkan ke bahasa bawaan (/id/)
│       ├── 404.astro               # Halaman penanganan tautan tidak ditemukan
│       └── [lang]/                 # Rute dinamis statis untuk 3 bahasa
│           └── index.astro         # Menghasilkan halaman /id/, /en/, dan /zh/
├── astro.config.mjs                # Konfigurasi Astro, Tailwind CSS, i18n, & Sitemap SEO
├── package.json                    # Daftar pustaka (dependencies) & perintah build
├── tailwind.config.mjs             # Konfigurasi tema warna & tipografi (Inter + Noto Sans SC)
└── tsconfig.json                   # Konfigurasi pemeriksaan tipe data TypeScript
```

### Panduan Pemeliharaan Konten di Masa Depan
* **Menambah atau Mengubah Jasa/Produk:** Buka file `src/data/content.ts`, tambahkan atau ubah item pada bagian `items` untuk ketiga bahasa (`id`, `en`, `zh`), lalu simpan.
* **Mengganti Foto Produk:** Letakkan foto baru berformat `.webp` di dalam folder `public/products/`, lalu sesuaikan nama filenya pada properti `image` di `src/data/content.ts`.
* **Publikasi Perubahan:** Unggah perubahan ke GitHub; layanan hosting (Cloudflare Pages / Vercel) akan otomatis membangun ulang dan menayangkan versi terbaru dalam hitungan detik.