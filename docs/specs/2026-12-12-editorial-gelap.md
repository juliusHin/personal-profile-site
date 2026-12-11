# Spesifikasi Desain: Redesign "Editorial Gelap"

* **Tanggal:** 12 Desember 2026
* **Status:** Menunggu persetujuan pemilik
* **Latar belakang:** Website v1 dirasa terlalu "AI-generated" — layout simetris seragam, palet Tailwind default, teks template tanpa suara pemilik. Redesign ini memberi identitas visual dan suara yang khas.
* **Tidak berubah:** arsitektur Astro, `src/data/content.ts` sebagai pusat data, rute `/id/` `/en/` `/zh/`, SEO (hreflang, sitemap, og), zero-JS, mobile-first, alur issue-driven.

---

## 1. Keputusan Desain (dipilih pemilik lewat diskusi)

| Keputusan | Nilai |
| :--- | :--- |
| Kepribadian | **Berani & tegas** |
| Kanvas | **Gelap dramatis** — hitam pekat |
| Warna tanda tangan | **Teal neon `#2DE1C2`** (identitas AI/data) |
| Pendekatan | **A. Editorial Gelap** — tipografi raksasa + mono + asimetri |
| Suara konten | **Formal** ("saya"), spesifik, berbahan data asli pemilik |

## 2. Identitas Pemilik (data asli)

* **Nama:** Julius Tanuwijaya
* **Ranah:** AI, investasi, wirausaha
* **Domisili:** Tangerang, Indonesia
* **Minat khas:** data & investasi

## 3. Sistem Visual

### Token warna (Tailwind v4 `@theme` di `global.css`)

```css
@import "tailwindcss";

@theme {
  --font-sans: "Space Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --color-ink: #0a0a0a;        /* latar utama */
  --color-ink-2: #111214;      /* latar bagian selang-seling */
  --color-paper: #f5f5f4;      /* teks judul */
  --color-mute: #a1a1aa;       /* teks sekunder */
  --color-neon: #2de1c2;       /* tanda tangan */
  --color-line: rgba(255, 255, 255, 0.1); /* border kartu */
}
```

### Tipografi (Google Fonts, 3 keluarga)

| Peran | Font | Pemakaian |
| :--- | :--- | :--- |
| Display + badan | **Space Grotesk** (400–700) | Nama kolosal, judul bagian, paragraf |
| Label data | **JetBrains Mono** (400–600) | Nomor bagian, eyebrow, lokasi, nav, pengalih bahasa, tombol sekunder |
| Aksara 中文 | **Noto Sans SC** (400–700) | Fallback teks Mandarin |

Nama hero: `font-sans font-bold` dengan `text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] tracking-tight`.

### Kontras & aksesibilitas

* Teal `#2DE1C2` di atas `#0A0A0A` ≈ **10.8:1** (WCAG AAA); teks gelap di tombol teal solid sama tinggi.
* Focus ring: `focus-visible:outline-2 outline-neon` pada semua interaksi.
* Target sentuh tetap `min-h-11` (44px).

## 4. Struktur & Layout

1. **Header sticky:** `bg-ink/90 backdrop-blur border-b border-line`; nama kecil bold; nav mono uppercase `text-xs tracking-widest`; pengalih `ID / EN / 中文` mono (aktif = teal).
2. **Hero asimetris (`#profil`):**
   * Eyebrow mono teal: `AI · INVESTASI · WIRAUSAHA` (per bahasa).
   * H1 = **nama pemilik dari `GLOBAL_CONFIG.ownerName`** (konsisten lintas bahasa), kata terakhir di-highlight teal.
   * Tagline formal 1 baris (per bahasa) + ringkasan 2–3 kalimat `max-w-xl text-mute`.
   * CTA: LinkedIn **solid teal** (`bg-neon text-ink font-semibold hover:bg-[#5cebd3]`) + Email **outline** (`border border-line font-mono uppercase text-xs tracking-widest`).
   * Foto profil: `size-28 md:size-36 rounded-2xl border border-neon/40` offset ke kanan atas teks (di mobile: di atas teks, rata kiri) + caption mono kecil `TANGERANG, ID`.
3. **Bagian bernomor:** `01 — Profil` / `02 — Jasa & Portofolio` / `03 — Produk`: nomor + label mono kecil teal, judul besar grotesk, pembatas `border-t border-line`.
4. **Jasa (`#jasa`, latar `ink-2`):** grid `md:grid-cols-2`; **kartu pertama `md:col-span-2`** (unggulan); kartu: nomor mono `01/02/03`, judul, deskripsi, CTA WhatsApp outline teal mono. Hover: `hover:border-neon/60 transition-colors`.
5. **Produk (`#produk`, latar `ink`):** kartu foto + label mono `PRODUK 01` di atas foto, nama, deskripsi, CTA WhatsApp outline teal.
6. **Footer (latar `ink`, border-line atas):** nama sedang bold, ringkasan 1 baris, kanal mono (`LINKEDIN / WHATSAPP / EMAIL / TOKO ONLINE`), `© 2026 — Tangerang, ID` mono kecil.
7. **404:** latar `ink`, angka `404` raksasa teal, judul 3 bahasa, tombol kembali solid teal.
8. **Aset placeholder baru (sengaja "inti", bukan dummy):**
   * `favicon.svg`: kotak gelap sudut membulat + "JT" teal mono.
   * `profile.svg`: latar `#111214` + "JT" besar teal + caption mono "TANGERANG, ID".
   * `products/produk-a.svg` & `produk-b.svg`: latar gelap + label mono "PRODUK 01/02".
   * `og-cover.jpg`: tetap placeholder 1×1 *(shortcut: kartu share belum rapi — ganti banner asli 1200×630 di issue #7)*.

## 5. Suara Konten (teks final untuk `content.ts`)

Semua teks formal ("saya"), spesifik, menyebut ranah nyata. Nama & data diambil dari identitas asli di §2.

### Bahasa Indonesia

* `seo.title`: `Julius Tanuwijaya — AI, Investasi & Wirausaha`
* `seo.description`: `Situs resmi Julius Tanuwijaya: solusi kecerdasan artifisial, analitik investasi berbasis data, dan kewirausahaan. Terhubung langsung via LinkedIn, WhatsApp, atau email.`
* `hero.badge` (eyebrow): `AI · INVESTASI · WIRAUSAHA`
* `hero.headline` (tagline di bawah nama): `Membangun solusi AI dan mengelola investasi dengan data.`
* `hero.summary`: `Saya Julius Tanuwijaya — menghabiskan waktu di persimpangan tiga dunia: membangun solusi kecerdasan artifisial, membaca pasar lewat data, dan menjalankan usaha. Bagi saya, keputusan terbaik lahir dari data yang tepat, bukan dari asumsi.`
* `hero.linkedinCta`: `Lihat Profil LinkedIn` · `hero.emailCta`: `Kirim Email`
* `servicesSection.title`: `Jasa & Portofolio` · `subtitle`: `Tiga ranah yang saya kerjakan langsung — satu klik untuk mendiskusikan.`
* `cta`: `Diskusikan via WhatsApp`
* Jasa (3, kartu pertama unggulan):
  1. `Konsultasi & Pengembangan Solusi AI` — `Perancangan dan implementasi kecerdasan artifisial untuk kebutuhan bisnis: dari analisis data, otomasi proses, hingga integrasi model.` · WA: `Halo Julius, saya ingin mendiskusikan layanan Konsultasi & Pengembangan Solusi AI.`
  2. `Analitik Investasi Berbasis Data` — `Evaluasi peluang investasi dengan pendekatan kuantitatif dan riset data yang disiplin.` · WA: `Halo Julius, saya ingin mendiskusikan layanan Analitik Investasi Berbasis Data.`
  3. `Pendampingan Digitalisasi Usaha` — `Pendampingan usaha kecil menengah dalam adopsi teknologi dan transformasi proses digital.` · WA: `Halo Julius, saya ingin mendiskusikan layanan Pendampingan Digitalisasi Usaha.`
* `productsSection.title`: `Produk` · `subtitle`: `Etalase produk pilihan — tanyakan langsung untuk detail terbaru.`
* `waLabel`: `Pesan via WhatsApp`
* Produk (2, placeholder jujur):
  1. `Produk 01` — `Detail produk menyusul — tanyakan langsung via WhatsApp.` · WA: `Halo Julius, saya ingin bertanya tentang Produk 01.`
  2. `Produk 02` — `Detail produk menyusul — tanyakan langsung via WhatsApp.` · WA: `Halo Julius, saya ingin bertanya tentang Produk 02.`
* `footer.summary`: `Situs satu pintu untuk profil, layanan, dan produk.` · `rights`: `© 2026 Julius Tanuwijaya · Tangerang, ID`

### Bahasa Inggris (terjemahan makna setara, formal)

* `seo.title`: `Julius Tanuwijaya — AI, Investing & Entrepreneurship`
* `seo.description`: `The official site of Julius Tanuwijaya: AI solutions, data-driven investment analytics, and entrepreneurship. Reach out directly via LinkedIn, WhatsApp, or email.`
* `hero.badge`: `AI · INVESTING · ENTREPRENEURSHIP`
* `hero.headline`: `Building AI solutions and managing investments with data.`
* `hero.summary`: `I am Julius Tanuwijaya — working at the intersection of three worlds: building artificial intelligence solutions, reading markets through data, and running a business. I believe the best decisions come from the right data, not assumptions.`
* `servicesSection.subtitle`: `Three fields I work in directly — one click to discuss.` · `cta`: `Discuss via WhatsApp`
* Jasa: `AI Solution Consulting & Development` / `Data-Driven Investment Analytics` / `Digitalization Coaching for Businesses` (deskripsi + WA setara).
* `productsSection.subtitle`: `A curated product showcase — ask directly for the latest details.` · `waLabel`: `Order via WhatsApp`
* Produk: `Product 01` / `Product 02` — `Product details coming soon — ask directly via WhatsApp.`
* `footer.summary`: `One hub for profile, services, and products.` · `rights`: `© 2026 Julius Tanuwijaya · Tangerang, ID`

### 中文 (terjemahan makna setara, formal)

* `seo.title`: `Julius Tanuwijaya — 人工智能、投资与创业`
* `seo.description`: `Julius Tanuwijaya 官方网站：人工智能解决方案、数据驱动投资分析与创业。欢迎通过 LinkedIn、WhatsApp 或电子邮件直接联系。`
* `hero.badge`: `人工智能 · 投资 · 创业`
* `hero.headline`: `以数据构建人工智能解决方案，管理投资。`
* `hero.summary`: `我是 Julius Tanuwijaya，工作于三个世界的交汇处：构建人工智能解决方案、通过数据解读市场、经营企业。我相信最好的决策来自准确的数据，而非假设。`
* `servicesSection.title`: `服务与作品` · `subtitle`: `三个直接深耕的领域 — 一键即可讨论。` · `cta`: `通过 WhatsApp 讨论`
* Jasa: `人工智能解决方案咨询与开发` / `数据驱动投资分析` / `企业数字化辅导` (deskripsi + WA setara)
* `productsSection.title`: `产品` · `subtitle`: `精选产品 — 直接咨询获取最新详情。` · `waLabel`: `通过 WhatsApp 订购`
* Produk: `产品 01` / `产品 02` — `产品详情即将推出 — 欢迎直接通过 WhatsApp 咨询。`
* `footer.summary`: `个人简介、服务与产品的一站式中心。` · `rights`: `© 2026 Julius Tanuwijaya · 印尼唐格朗`

## 6. Checklist Implementasi (satu issue GitHub, eksekusi inline)

- [ ] `src/styles/global.css` — tema token baru
- [ ] `src/data/content.ts` — data Julius + teks §5 (3 bahasa) + 3 jasa + 2 produk
- [ ] `src/layouts/BaseLayout.astro` — link font baru, header/footer gelap mono
- [ ] `src/components/PortfolioPage.astro` — hero kolosal asimetris, bagian bernomor, kartu unggulan
- [ ] `src/pages/404.astro` — 404 raksasa teal
- [ ] `public/favicon.svg`, `public/profile.svg`, `public/products/*.svg` — placeholder "JT" teal
- [ ] Verifikasi: `astro check` 0 error · `build` 5 halaman · grep hero/asets · smoke test rute · kontras teal≥10:1
- [ ] Commit `feat: redesign editorial gelap ... (Closes #N)` + push

## 7. Shortcut Tercatat

* `og-cover.jpg` tetap 1×1 — ganti banner asli 1200×630 di issue #7.
* Foto profil/produk placeholder bergaya "JT" — foto asli menyusul di issue #7.
* Konten produk jujur menyebut "menyusul" — data produk asli menunggu pemilik.
