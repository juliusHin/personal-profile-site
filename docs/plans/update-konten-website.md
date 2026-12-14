# Pembaruan Konten Asli, Bagian Investasi, Panduan Pembeli & Tema Terang/Gelap — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) atau superpowers:executing-plans untuk mengimplementasikan rencana ini tugas demi tugas. Langkah memakai checkbox (`- [ ]`) untuk pelacakan.

**Untuk:** Junior developer atau model AI ringan/murah.

**Status:** Sudah diterapkan di kode pada 14 Desember 2026. Dokumen ini memuat kode final lengkap — dipakai untuk mengulang, memeriksa, atau memahami perubahan. Seluruh blok kode di bawah disalin otomatis dari file asli, jadi **salin apa adanya, jangan diketik ulang**.

**Goal:** Mengganti konten placeholder dengan profil asli Julius Tanuwijaya (3 bahasa: ID, EN, 中文), menambah bagian **Perspektif Investasi** dan **Panduan Pembeli** di bawah katalog produk, serta menambah **tema terang/gelap dengan tombol saklar** di header.

**Architecture:** Tetap situs statis Astro tanpa database dan tanpa backend. Seluruh warna komponen memakai 7 *token* warna (nama variabel warna) di `src/styles/global.css`; tema hanya **menukar nilai token** pada `:root[data-theme="light"]`, jadi tidak ada satu pun kelas warna di komponen yang berubah. Tema diatur oleh skrip JavaScript inline kecil tanpa library: satu skrip di `<head>` memasang atribut `data-theme` **sebelum halaman digambar** (supaya tidak berkedip), satu skrip di akhir `<body>` mengikat tombol saklar. Pilihan pengunjung disimpan di `localStorage` (memori kecil milik browser).

**Tech Stack:** Astro 5, Tailwind CSS 4 (`@theme` + `@custom-variant dark`), TypeScript strict, JavaScript inline tanpa library, pengujian bawaan Node.js (`node:assert` + `node:vm`).

**Keputusan terkunci (dikonfirmasi pemilik, 14 Desember 2026):**

1. Gaya visual: desain **"Editorial Gelap"** tetap menjadi dasar; tema terang adalah versi terang dari desain yang sama (bukan desain lama).
2. Tema: ada **tombol saklar**; kunjungan pertama ikut pengaturan perangkat pengunjung, lalu pilihannya diingat. Aturan lama "zero-JS" dilonggarkan **hanya** untuk skrip tema.
3. Kartu produk: **WhatsApp saja** (PRD §9 Q2); tautan toko tetap ada di footer.
4. Foto produk: tetap memakai placeholder SVG yang sudah ada sampai foto asli tersedia (issue #7).
5. Panduan Pembeli: **dimasukkan** (edukasi pembeli + SEO).

---

## 1. Aturan Ketat (WAJIB DIPATUHI)

1. **Jangan mengubah arsitektur.** Tetap statis: tanpa database, tanpa server backend.
2. **Jangan menambah fitur di luar dokumen ini.** Dilarang keranjang belanja, pembayaran, formulir login, animasi berat, atau framework/library JavaScript baru.
3. **Warna hanya lewat token tema.** Yang boleh dipakai di komponen: `bg-ink`, `bg-ink-2`, `text-paper`, `text-mute`, `text-neon`, `bg-neon`, `bg-neon-hover`, `text-ink`, `border-line`, `border-neon/…`, `outline-neon`. **Dilarang** menulis warna Tailwind bawaan (`bg-white`, `text-slate-900`, dll.) atau kode hex langsung (`bg-[#5cebd3]`) — tema terang/gelap akan rusak.
4. **3 bahasa wajib sinkron.** Struktur `id`, `en`, dan `zh` di `CONTENT` harus persis sama. TypeScript (`Record<Lang, Content>`) akan **gagal build** jika ada bahasa atau kolom yang berbeda.
5. **Jangan menghapus yang dipakai layout:** `LANGS`, `waLink`, `GLOBAL_CONFIG.location`, `GLOBAL_CONFIG.onlineStoreUrl`, dan 6 kolom `footer` (`summary`, `rights`, `linkedin`, `whatsapp`, `email`, `store`).
6. **Tautan eksternal** (LinkedIn, WhatsApp, Toko Online) wajib `target="_blank"` dan `rel="noopener noreferrer"`.
7. **JavaScript hanya untuk tema.** Maksimal 3 skrip `is:inline`: 2 di `BaseLayout.astro` dan 1 di `404.astro`.

## 2. Daftar File yang Diubah

| File | Perubahan |
| :--- | :--- |
| `src/styles/global.css` | Token tema terang/gelap + token baru `--color-neon-hover` + varian `dark:` |
| `src/pages/404.astro` | Skrip init tema + hover tombol memakai token |
| `src/data/content.ts` | Profil asli, layanan baru, `investmentSection`, produk industri, `guides`, `nav.investment`, `nav.themeToggle` (3 bahasa) |
| `src/layouts/BaseLayout.astro` | Skrip init tema, skrip saklar tema, menu **Investasi**, tombol saklar tema |
| `src/components/PortfolioPage.astro` | Bagian `03 #investasi`, bagian `04 #produk` + blok Panduan Pembeli |
| `scripts/theme.test.mjs` *(baru)* | Uji otomatis logika tema (tanpa dependensi) |
| `package.json` | Perintah `npm test` |

Tidak ada file yang dihapus. Tidak ada dependensi baru.

## 3. Instruksi Langkah demi Langkah

Setiap tugas berakhir dengan verifikasi. **Jangan lanjut ke tugas berikutnya jika verifikasi gagal.**

### Task 1: Tema Terang/Gelap — `global.css` dan `404.astro`

**Cara kerja:** nilai token di `@theme` adalah **tema gelap** (bawaan). Blok `:root[data-theme="light"]` menimpa nilai yang sama dengan **tema terang**. Karena kelas seperti `bg-ink` hanya membaca variabel `--color-ink`, seluruh halaman berganti warna sekaligus.

Catatan nama token: nama token adalah **peran**, bukan warna — `ink` = latar, `paper` = teks (warisan dari tema gelap).

**Files:**
- Modify: `src/styles/global.css`, `src/pages/404.astro`

- [ ] **Step 1.1: Ganti seluruh isi `src/styles/global.css`**

```css
@import "tailwindcss";

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme {
  --font-sans: "Space Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  /* Nama token = peran (warisan tema gelap): ink = latar, paper = teks. Jangan pakai warna Tailwind bawaan di komponen. */
  --color-ink: #0a0a0a;
  --color-ink-2: #111214;
  --color-paper: #f5f5f4;
  --color-mute: #a1a1aa;
  --color-neon: #2de1c2;
  --color-neon-hover: #5cebd3;
  --color-line: rgba(255, 255, 255, 0.1);
}

:root {
  color-scheme: dark;
}

/* shortcut: tanpa JavaScript tema selalu gelap (tidak ada fallback prefers-color-scheme), tambahkan blok @media jika pengunjung JS-off penting */
:root[data-theme="light"] {
  color-scheme: light;
  --color-ink: #ffffff;
  --color-ink-2: #f8fafc;
  --color-paper: #0f172a;
  --color-mute: #475569;
  --color-neon: #0f766e;
  --color-neon-hover: #115e59;
  --color-line: rgba(15, 23, 42, 0.12);
}
```

- [ ] **Step 1.2: Ganti seluruh isi `src/pages/404.astro`** (skrip di `<head>` wajib tetap di posisi itu — sebelum `<body>` — supaya tidak berkedip)

```astro
---
import '../styles/global.css';
---
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>404 — Halaman tidak ditemukan</title>
    <script is:inline>
      (() => {
        let t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        try {
          const s = localStorage.getItem('theme');
          if (s === 'light' || s === 'dark') t = s;
        } catch {}
        document.documentElement.dataset.theme = t;
      })();
    </script>
  </head>
  <body class="flex min-h-screen items-center justify-center bg-ink font-sans text-paper antialiased">
    <main class="px-4 text-center">
      <p class="text-[clamp(6rem,20vw,12rem)] font-bold leading-none text-neon">404</p>
      <h1 class="mt-4 text-xl font-bold">Halaman tidak ditemukan</h1>
      <p class="mt-2 text-mute">Page not found · 页面未找到</p>
      <a
        href="/id/"
        class="mt-8 inline-flex min-h-11 items-center rounded-xl bg-neon px-6 font-semibold text-ink transition-colors hover:bg-neon-hover focus-visible:outline-2 focus-visible:outline-neon"
      >
        Kembali ke Beranda
      </a>
    </main>
  </body>
</html>
```

- [ ] **Step 1.3: Verifikasi**

```bash
npm run check   # Expected: 0 errors, 0 warnings, 0 hints
npm run build   # Expected: "5 page(s) built" dan "Complete!"
grep -c 'data-theme=light' dist/_astro/*.css   # Expected: minimal 1
```

- [ ] **Step 1.4: Commit**

```bash
git add src/styles/global.css src/pages/404.astro
git commit -m "feat: tema terang/gelap — token warna + skrip init tema di 404"
```

---

### Task 2: Data Konten Asli 3 Bahasa — `content.ts`

**Files:**
- Modify: `src/data/content.ts`

- [ ] **Step 2.1: Ganti seluruh isi `src/data/content.ts`**

Perhatikan: `image` produk tetap memakai placeholder yang sudah ada (`/products/produk-a.svg`, `/products/produk-b.svg`).

```ts
export type Lang = 'id' | 'en' | 'zh';
export const LANGS: readonly Lang[] = ['id', 'en', 'zh'];

// shortcut: foto produk & og-cover masih placeholder, domain belum dibeli — sisa data asli menyusul (issue #7)
// whatsappNumber wajib format internasional tanpa +, spasi, atau minus (format wa.me)
export const GLOBAL_CONFIG = {
  ownerName: 'Julius Tanuwijaya',
  location: 'Tangerang, ID',
  profileImage: '/photo-profile.webp',
  linkedinUrl: 'https://www.linkedin.com/in/julius-tanuwijaya/',
  email: 'juliustanuwijaya.indonesian@gmail.com',
  whatsappNumber: '6287782238049',
  onlineStoreUrl: 'https://shopee.co.id/samyong.store',
};

export interface ServiceItem {
  title: string;
  description: string;
  waMessage: string;
}

// Kartu produk hanya punya tombol WhatsApp (keputusan pemilik, PRD §9 Q2); tautan toko online ada di footer
export interface ProductItem {
  name: string;
  description: string;
  image: string;
  waMessage: string;
}

export interface GuideItem {
  title: string;
  detail: string;
}

export interface Content {
  seo: { title: string; description: string; ogImage: string };
  nav: {
    profile: string;
    services: string;
    investment: string;
    products: string;
    themeToggle: string;
  };
  hero: {
    badge: string;
    headline: string;
    summary: string;
    linkedinCta: string;
    emailCta: string;
  };
  servicesSection: {
    title: string;
    subtitle: string;
    cta: string;
    items: ServiceItem[];
  };
  investmentSection: {
    title: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
    disclaimer: string;
  };
  productsSection: {
    title: string;
    subtitle: string;
    waLabel: string;
    items: ProductItem[];
    guideTitle: string;
    guides: GuideItem[];
  };
  footer: {
    summary: string;
    rights: string;
    linkedin: string;
    whatsapp: string;
    email: string;
    store: string;
  };
}

export const CONTENT: Record<Lang, Content> = {
  id: {
    seo: {
      title: 'Julius Tanuwijaya — AI Solution Engineer, E-Commerce Operator & Investor',
      description:
        'Profil profesional Julius Tanuwijaya: rekayasa infrastruktur AI & server enterprise, otomasi operasional e-commerce, perspektif investasi IHSG, serta katalog turbin ventilator atap dan perkakas industri.',
      ogImage: '/og-cover.jpg',
    },
    nav: {
      profile: 'Profil',
      services: 'Keahlian',
      investment: 'Investasi',
      products: 'Produk',
      themeToggle: 'Mode gelap',
    },
    hero: {
      badge: 'Profil & Latar Belakang',
      headline: 'AI Solution Engineer, Operator E-Commerce & Investor Pasar Modal.',
      summary:
        'Sehari-hari saya bekerja di persimpangan antara infrastruktur teknologi dan operasional bisnis. Di PT Epsindo Prima Solusi, saya merancang arsitektur server, storage, dan klaster GPU enterprise agar sesuai dengan kebutuhan teknis maupun anggaran klien. Di luar pekerjaan korporat, saya membangun SamYong Store dengan pendekatan otomasi alur kerja, memasok perlengkapan industri, serta melakukan riset fundamental pada ekonomi makro dan pasar saham Indonesia (IHSG).',
      linkedinCta: 'Lihat Profil Lengkap di LinkedIn',
      emailCta: 'Hubungi via Email',
    },
    servicesSection: {
      title: 'Keahlian & Layanan',
      subtitle:
        'Pengalaman praktis dalam perencanaan infrastruktur IT, otomasi operasional, dan pengembangan sistem.',
      cta: 'Diskusi via WhatsApp',
      items: [
        {
          title: 'Perencanaan & Sizing Infrastruktur AI Enterprise',
          description:
            'Penyusunan spesifikasi teknis dan Bill of Materials (BOM) untuk server, storage, jaringan, serta komputasi GPU (NVIDIA DGX, HPE, Dell) agar selaras dengan beban kerja dan anggaran.',
          waMessage:
            'Halo Julius, saya ingin berdiskusi mengenai perencanaan infrastruktur server / AI.',
        },
        {
          title: 'Otomasi Alur Kerja & Operasional E-Commerce',
          description:
            'Pengelolaan toko multi-platform (Shopee, Tokopedia, TikTok Shop, Lazada) yang terintegrasi dengan otomasi pesanan (n8n, Desty) serta evaluasi margin berbasis data.',
          waMessage:
            'Halo Julius, saya tertarik berdiskusi seputar otomasi operasional e-commerce.',
        },
        {
          title: 'Pengembangan Backend & Aplikasi Web',
          description:
            'Fondasi rekayasa perangkat lunak mencakup pengembangan API pelaporan dan aplikasi web modern yang cepat, terstruktur, dan ramah mesin pencari (SEO).',
          waMessage: 'Halo Julius, saya ingin berkonsultasi mengenai pengembangan sistem/website.',
        },
      ],
    },
    investmentSection: {
      title: 'Kacamata Investor: Ekonomi Makro & Pasar Saham Indonesia',
      paragraphs: [
        'Saya memandang berita global, kebijakan suku bunga, dan dinamika industri bukan sekadar informasi harian, melainkan bagian dari siklus bisnis jangka panjang. Fokus riset saya tertuju pada perkembangan ekonomi Indonesia dan emiten di Bursa Efek Indonesia (IHSG)—terutama perusahaan dengan fundamental sehat dan tata kelola yang berkomitmen menciptakan nilai bagi investor ritel.',
        'Perjalanan berinvestasi mengajarkan bahwa kesabaran dan disiplin membaca laporan keuangan jauh lebih menentukan daripada kecepatan bereaksi. Melalui pendekatan tersebut, beberapa emiten pilihan berhasil tumbuh menjadi multibagger dan mendorong pertumbuhan portofolio pribadi saya hingga lebih dari +230%. Bagian ini saya tulis sebagai catatan perjalanan dan ruang bertukar pandangan sesama pemerhati pasar.',
      ],
      highlights: [
        { label: 'Fokus Riset', value: 'Ekonomi Makro & Emiten IHSG' },
        { label: 'Prinsip Seleksi', value: 'Fundamental & Ramah Investor Ritel' },
        { label: 'Pertumbuhan Portofolio', value: '+230% (Didukung Saham Multibagger)' },
      ],
      disclaimer: 'Catatan pribadi, bukan rekomendasi atau nasihat investasi.',
    },
    productsSection: {
      title: 'Katalog Produk Industri',
      subtitle:
        'Perlengkapan sirkulasi udara bangunan dan perkakas kerja dengan panduan pemilihan spesifikasi yang jelas.',
      waLabel: 'Konsultasi via WhatsApp',
      items: [
        {
          name: 'Turbin Ventilator Atap (Roof Turbine Ventilator)',
          description:
            'Solusi sirkulasi udara otomatis untuk atap rumah, gudang, bengkel, maupun ruang produksi tanpa konsumsi listrik 24 jam. Bekerja memanfaatkan angin alami dan tekanan udara panas ruangan untuk mengurangi hawa pengap dan kelembapan.',
          image: '/products/produk-a.svg',
          waMessage:
            'Halo Julius, saya ingin konsultasi ukuran Turbin Ventilator Atap untuk ruangan saya.',
        },
        {
          name: 'Perkakas Teknik & Industri (Workshop Tools)',
          description:
            'Pilihan perkakas tangan dan perlengkapan kerja untuk kebutuhan bengkel, teknisi lapangan, maupun perawatan mandiri di rumah. Dipilih berdasarkan ketahanan material, presisi ukuran, dan kenyamanan pakai.',
          image: '/products/produk-b.svg',
          waMessage:
            'Halo Julius, saya ingin menanyakan spesifikasi perkakas / tools yang tersedia.',
        },
      ],
      guideTitle: 'Panduan Singkat Sebelum Membeli',
      guides: [
        {
          title: '1. Menentukan Ukuran Turbin Ventilator Atap',
          detail:
            'Sesuaikan diameter leher turbin (misalnya 14", 16", atau 24") dengan volume ruangan dan tingkat panas atap. Untuk gudang luas atau atap metal rendah, pemasangan beberapa unit berukuran sedang lebih merata daripada satu unit besar.',
        },
        {
          title: '2. Operasional Tanpa Listrik & Pemasangan Anti-Rembes',
          detail:
            'Turbin ventilator menggunakan bearing tertutup tahan cuaca sehingga berputar otomatis tanpa biaya listrik. Pastikan dudukan (flashing) terpasang rapat mengikuti kemiringan atap agar bebas rembesan hujan.',
        },
        {
          title: '3. Memilih Perkakas Sesuai Beban Kerja',
          detail:
            'Untuk pemakaian rutin di bengkel atau proyek, utamakan perkakas berbahan Chrome Vanadium (Cr-V) atau baja karbon dengan proses pengerasan (heat-treated) agar kunci tidak mudah aus atau merusak kepala baut.',
        },
      ],
    },
    footer: {
      summary: 'AI Infrastructure, E-Commerce Operations, Equity Research & Industrial Supply',
      rights: '© 2026 Julius Tanuwijaya · Tangerang, ID',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: 'Email',
      store: 'Toko Online',
    },
  },
  en: {
    seo: {
      title: 'Julius Tanuwijaya — AI Solution Engineer, E-Commerce Operator & Investor',
      description:
        'Official profile of Julius Tanuwijaya: enterprise AI & server infrastructure sizing, omnichannel e-commerce automation, IDX/IHSG investment perspective, and industrial hardware catalog.',
      ogImage: '/og-cover.jpg',
    },
    nav: {
      profile: 'Profile',
      services: 'Capabilities',
      investment: 'Investing',
      products: 'Products',
      themeToggle: 'Dark mode',
    },
    hero: {
      badge: 'Profile & Background',
      headline: 'AI Solution Engineer, E-Commerce Operator & Equity Investor.',
      summary:
        'My work sits at the intersection of enterprise IT infrastructure and practical business operations. At PT Epsindo Prima Solusi, I design server, storage, and GPU cluster architectures tailored to technical workloads and commercial budgets. Outside corporate engineering, I run SamYong Store using workflow automation, supply industrial hardware, and research macroeconomics alongside Indonesian public equities (IDX/IHSG).',
      linkedinCta: 'View Full Profile on LinkedIn',
      emailCta: 'Send an Email',
    },
    servicesSection: {
      title: 'Capabilities & Services',
      subtitle:
        'Hands-on experience across enterprise infrastructure planning, e-commerce automation, and software systems.',
      cta: 'Chat on WhatsApp',
      items: [
        {
          title: 'Enterprise AI Infrastructure Sizing & Proposals',
          description:
            'Technical architecture and Bill of Materials (BOM) preparation for enterprise servers, storage, networking, and GPU systems (NVIDIA DGX, HPE, Dell)—translating workload requirements into cost-effective solutions.',
          waMessage:
            'Hi Julius, I would like to discuss enterprise server / AI infrastructure planning.',
        },
        {
          title: 'Omnichannel E-Commerce & Workflow Automation',
          description:
            'End-to-end store operations across Shopee, Tokopedia, TikTok Shop, and Lazada—integrating order workflows (n8n, Desty), inventory control, and data-driven margin optimization.',
          waMessage: 'Hi Julius, I would like to inquire about e-commerce workflow automation.',
        },
        {
          title: 'Backend & Web Application Engineering',
          description:
            'Software engineering background spanning reporting APIs and fast, SEO-ready modern web applications built for clarity and maintainability.',
          waMessage: 'Hi Julius, I would like to discuss a web or software project.',
        },
      ],
    },
    investmentSection: {
      title: 'Investor Perspective: Macroeconomics & Indonesian Equities',
      paragraphs: [
        'I follow global economic shifts, interest rate cycles, and industry trends through the lens of a long-term business owner. My research focuses on Indonesia’s economic trajectory and companies listed on the Indonesia Stock Exchange (IDX/IHSG)—specifically businesses with sound fundamentals and governance aligned with retail shareholders.',
        'Investing has reinforced a simple conviction: patience and disciplined fundamental research matter far more than reacting to daily market noise. Staying patient with high-conviction picks has resulted in several multibagger holdings, driving my personal portfolio return to over +230%. This section serves as a personal reflection and an open space to connect with fellow market observers.',
      ],
      highlights: [
        { label: 'Research Focus', value: 'Macroeconomics & IDX/IHSG Equities' },
        { label: 'Selection Principle', value: 'Fundamentals & Retail Shareholder Alignment' },
        { label: 'Portfolio Growth', value: '+230% (Driven by Multibagger Holdings)' },
      ],
      disclaimer: 'A personal record — not investment advice or a recommendation.',
    },
    productsSection: {
      title: 'Industrial Product Catalog',
      subtitle:
        'Zero-electricity roof ventilation and workshop hardware backed by practical sizing and specification guidance.',
      waLabel: 'Consult on WhatsApp',
      items: [
        {
          name: 'Roof Turbine Ventilator',
          description:
            'Passive, zero-electricity roof ventilation for homes, warehouses, workshops, and production facilities. Driven by natural wind and indoor thermal pressure to exhaust trapped heat and humidity continuously.',
          image: '/products/produk-a.svg',
          waMessage:
            'Hi Julius, I would like advice on sizing a Roof Turbine Ventilator for my building.',
        },
        {
          name: 'Workshop & Industrial Hand Tools',
          description:
            'Reliable hand tools and hardware built for automotive workshops, field technicians, and serious home maintenance—selected for material durability, dimensional accuracy, and long-term usability.',
          image: '/products/produk-b.svg',
          waMessage:
            'Hi Julius, I would like to ask about available industrial and workshop tools.',
        },
      ],
      guideTitle: 'Quick Buyer’s Guide',
      guides: [
        {
          title: '1. Sizing Your Roof Turbine Ventilator',
          detail:
            'Match the throat diameter (e.g., 14", 16", or 24") to your building volume and roof heat load. For wide warehouses or low-pitched metal roofs, installing multiple medium units distributes airflow more evenly than a single oversized unit.',
        },
        {
          title: '2. Zero Power & Weather-Sealed Bearings',
          detail:
            'Turbine ventilators rely on enclosed bearings engineered for continuous outdoor rotation without electricity. Proper flashing installation aligned with your roof slope ensures leak-free performance during heavy rain.',
        },
        {
          title: '3. Choosing Tools for Daily Duty',
          detail:
            'For frequent workshop or site use, prioritize heat-treated Chrome Vanadium (Cr-V) or hardened carbon steel tools to prevent rounding fasteners under high torque.',
        },
      ],
    },
    footer: {
      summary: 'AI Infrastructure, E-Commerce Operations, Equity Research & Industrial Supply',
      rights: '© 2026 Julius Tanuwijaya · Tangerang, ID',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: 'Email',
      store: 'Online Store',
    },
  },
  zh: {
    seo: {
      title: 'Julius Tanuwijaya — AI 解决方案工程师、全渠道电商运营者与股票投资者',
      description:
        'Julius Tanuwijaya 个人主页：企业级 AI 服务器与算力架构规划、全渠道电商自动化运营、印尼股市（IHSG）投资观察，以及屋顶无动力涡轮通风器与工业五金工具目录。',
      ogImage: '/og-cover.jpg',
    },
    nav: {
      profile: '简介',
      services: '能力与服务',
      investment: '投资视角',
      products: '产品目录',
      themeToggle: '深色模式',
    },
    hero: {
      badge: '个人简介与背景',
      headline: 'AI 解决方案工程师、全渠道电商运营者与股票投资者。',
      summary:
        '我的日常工作专注于企业级 IT 基础设施与实际商业运营的结合。目前在 PT Epsindo Prima Solusi 担任 AI 解决方案工程师，负责为企业客户规划服务器、存储及 GPU 算力集群方案，平衡技术性能与预算成本。在企业工作之外，我通过工作流自动化运营 SamYong Store 电商业务，供应工业五金与通风设备，并以长期价值投资者的视角持续研究全球宏观经济与印尼股票市场（IHSG）。',
      linkedinCta: '前往领英（LinkedIn）查看完整履历',
      emailCta: '发送电子邮件',
    },
    servicesSection: {
      title: '专业能力与服务',
      subtitle: '涵盖企业级算力基础设施规划、电商自动化运营与软件系统开发的实战经验。',
      cta: '通过 WhatsApp 沟通',
      items: [
        {
          title: '企业级 AI 基础设施规划与配置（BOM）',
          description:
            '针对服务器、存储、网络及 GPU 计算平台（NVIDIA DGX、HPE、Dell）提供架构设计与物料清单（BOM）核算，帮助企业将业务需求转化为高效、可落地的技术方案。',
          waMessage: '您好 Julius，我想咨询关于企业服务器或 AI 算力基础设施的配置规划。',
        },
        {
          title: '全渠道电商运营与工作流自动化',
          description:
            '统筹 Shopee、Tokopedia、TikTok Shop 与 Lazada 多平台店铺运营，结合自动化工具（n8n、Desty）优化订单流程，并通过数据分析持续改善利润率与定价策略。',
          waMessage: '您好 Julius，我想咨询关于全渠道电商运营与自动化流程的经验。',
        },
        {
          title: '后端与现代网页应用开发',
          description:
            '具备企业级后端接口与 Web 应用开发基础，以及轻量化、注重搜索引擎优化（SEO）的现代网站架构能力。',
          waMessage: '您好 Julius，我想咨询关于网站或系统开发的相关合作。',
        },
      ],
    },
    investmentSection: {
      title: '投资者视角：宏观经济与印尼股票市场（IHSG）',
      paragraphs: [
        '我习惯以长期企业经营者的视角观察全球经济走势、利率周期与产业变化。我的研究重点聚焦于印尼宏观经济发展以及印尼证券交易所（IHSG）上市企业——尤其是基本面扎实、公司治理规范且真正重视散户投资者长期回报的优质公司。',
        '多年的市场实践让我深信：在投资中，耐心与严谨的基本面研究远比追逐短期波动更有价值。凭借对高确定性标的的长期持有，多只持仓成长为翻倍牛股（Multibagger），推动我的个人投资组合累计实现超过 +230% 的增长。本栏目旨在记录投资思考，也欢迎志同道合的投资者交流探讨。',
      ],
      highlights: [
        { label: '研究方向', value: '印尼宏观经济与 IHSG 优质企业' },
        { label: '选股原则', value: '稳健基本面与散户股东利益一致' },
        { label: '组合表现', value: '+230% 累计增长（多只翻倍股驱动）' },
      ],
      disclaimer: '个人记录，不构成任何投资建议。',
    },
    productsSection: {
      title: '工业产品目录',
      subtitle: '专注建筑自然通风设备与耐用五金工具，提供清晰的规格选型指导。',
      waLabel: '通过 WhatsApp 咨询',
      items: [
        {
          name: '屋顶无动力涡轮通风器（Roof Turbine Ventilator）',
          description:
            '适用于厂房、仓库、汽修车间及住宅屋顶的全天候无动力通风设备。依靠自然风力与室内外温差热压自动旋转，无需消耗任何电力即可持续排出闷热空气与湿气。',
          image: '/products/produk-a.svg',
          waMessage: '您好 Julius，我想咨询厂房或屋顶安装无动力涡轮通风器的尺寸选型。',
        },
        {
          name: '工业与维修五金工具（Workshop & Industrial Tools）',
          description:
            '面向维修车间、现场工程师及家庭深度维护的手动工具与五金配件。严选高强度材质与精准公差，确保长期高负荷使用下的耐用性与安全性。',
          image: '/products/produk-b.svg',
          waMessage: '您好 Julius，我想咨询目前在售的工业及维修五金工具规格。',
        },
      ],
      guideTitle: '采购前实用指南',
      guides: [
        {
          title: '1. 如何选择合适的屋顶涡轮通风器尺寸',
          detail:
            '需根据建筑空间体积与屋顶吸热程度选择喉管直径（如 14 英寸、16 英寸或 24 英寸）。对于面积较大的仓库或低坡度彩钢瓦屋顶，均匀安装多台适中尺寸的通风器，排热效果通常优于单台超大尺寸设备。',
        },
        {
          title: '2. 零电费运行与防雨安装要点',
          detail:
            '涡轮通风器采用全封闭防尘防水轴承，无需用电且日常维护成本极低。安装时需确保底座防雨板（Flashing）与屋面坡度紧密贴合，以杜绝雨季渗水隐患。',
        },
        {
          title: '3. 按使用强度挑选五金工具',
          detail:
            '若用于高频维修或工程作业，建议优先选择经过热处理工艺的铬钒钢（Cr-V）或高碳钢工具，以防高扭矩作业时出现滑牙或变形。',
        },
      ],
    },
    footer: {
      summary: 'AI 基础设施 · 全渠道电商运营 · 股票研究 · 工业五金供应',
      rights: '© 2026 Julius Tanuwijaya · 印尼唐格朗',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: '邮件',
      store: '在线商店',
    },
  },
};

export const waLink = (message: string) =>
  `https://wa.me/${GLOBAL_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
```

- [ ] **Step 2.2: Verifikasi**

```bash
npm run check   # Expected: 0 errors — gagal jika struktur id/en/zh tidak sama
npm run build   # Expected: "Complete!"
```

- [ ] **Step 2.3: Commit**

```bash
git add src/data/content.ts
git commit -m "feat: konten asli Julius 3 bahasa — layanan, investasi, produk, panduan pembeli"
```

---

### Task 3: Menu Investasi + Tombol Saklar Tema — `BaseLayout.astro`

**Cara kerja:**
1. Skrip pertama (di `<head>`): baca pilihan tersimpan di `localStorage`. Kalau belum pernah memilih, ikuti pengaturan terang/gelap perangkat, lalu pasang `data-theme="light"` atau `data-theme="dark"` pada `<html>`.
2. Tombol `#theme-toggle`: ikon matahari saat terang, ikon bulan saat gelap (atur kelas `dark:hidden` / `dark:block`).
3. Skrip kedua (akhir `<body>`): saat tombol diklik, tukar `data-theme`, simpan pilihan, dan perbarui `aria-pressed` (penanda untuk pembaca layar).

**Files:**
- Modify: `src/layouts/BaseLayout.astro`

- [ ] **Step 3.1: Ganti seluruh isi `src/layouts/BaseLayout.astro`**

```astro
---
import '../styles/global.css';
import { GLOBAL_CONFIG, CONTENT, LANGS, type Lang } from '../data/content';

interface Props {
  lang: Lang;
}

const { lang } = Astro.props;
const t = CONTENT[lang];
const langPath = (l: Lang) => `/${l}/`;
const absUrl = (path: string) => new URL(path, Astro.site);
---
<!doctype html>
<html lang={lang} class="scroll-smooth">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <script is:inline>
      (() => {
        let t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        try {
          const s = localStorage.getItem('theme');
          if (s === 'light' || s === 'dark') t = s;
        } catch {}
        document.documentElement.dataset.theme = t;
      })();
    </script>
    <title>{t.seo.title}</title>
    <meta name="description" content={t.seo.description} />
    <link rel="canonical" href={absUrl(Astro.url.pathname)} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    {LANGS.map((l) => <link rel="alternate" hreflang={l} href={absUrl(langPath(l))} />)}
    <link rel="alternate" hreflang="x-default" href={absUrl('/id/')} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={absUrl(Astro.url.pathname)} />
    <meta property="og:title" content={t.seo.title} />
    <meta property="og:description" content={t.seo.description} />
    <meta property="og:image" content={absUrl(t.seo.ogImage)} />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="min-h-screen bg-ink font-sans text-paper antialiased">
    <header class="top-0 z-10 border-b border-line bg-ink/90 backdrop-blur md:sticky">
      <div
        class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-6"
      >
        <a href="#profil" class="text-base font-bold tracking-tight">
          {GLOBAL_CONFIG.ownerName}
        </a>
        <nav class="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs uppercase tracking-widest">
          <a class="py-2 text-mute transition-colors hover:text-neon" href="#profil">
            {t.nav.profile}
          </a>
          <a class="py-2 text-mute transition-colors hover:text-neon" href="#jasa">
            {t.nav.services}
          </a>
          <a class="py-2 text-mute transition-colors hover:text-neon" href="#investasi">
            {t.nav.investment}
          </a>
          <a class="py-2 text-mute transition-colors hover:text-neon" href="#produk">
            {t.nav.products}
          </a>
        </nav>
        <div class="flex items-center gap-3">
          <nav class="flex gap-3 font-mono text-xs uppercase tracking-widest">
            {LANGS.map((l) => (
              <a
                href={langPath(l)}
                aria-current={l === lang ? 'page' : undefined}
                class={
                  l === lang
                    ? 'py-2 font-semibold text-neon'
                    : 'py-2 text-mute transition-colors hover:text-paper'
                }
              >
                {l === 'zh' ? '中文' : l.toUpperCase()}
              </a>
            ))}
          </nav>
          <button
            type="button"
            id="theme-toggle"
            aria-pressed="false"
            aria-label={t.nav.themeToggle}
            class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line text-mute transition-colors hover:border-neon/60 hover:text-neon focus-visible:outline-2 focus-visible:outline-neon"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-4 dark:hidden"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path
                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="hidden size-4 dark:block"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    <main>
      <slot />
    </main>
    <footer class="border-t border-line bg-ink">
      <div class="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-sm sm:px-6">
        <div>
          <p class="text-base font-bold tracking-tight text-paper">{GLOBAL_CONFIG.ownerName}</p>
          <p class="mt-1 text-mute">{t.footer.summary}</p>
        </div>
        <nav
          class="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest"
        >
          <a
            class="py-1 text-mute transition-colors hover:text-neon"
            href={GLOBAL_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.linkedin}
          </a>
          <a
            class="py-1 text-mute transition-colors hover:text-neon"
            href={`https://wa.me/${GLOBAL_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.whatsapp}
          </a>
          <a
            class="py-1 text-mute transition-colors hover:text-neon"
            href={`mailto:${GLOBAL_CONFIG.email}`}
          >
            {t.footer.email}
          </a>
          <a
            class="py-1 text-mute transition-colors hover:text-neon"
            href={GLOBAL_CONFIG.onlineStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.store}
          </a>
        </nav>
        <p class="font-mono text-xs text-mute">{t.footer.rights}</p>
      </div>
    </footer>
    <script is:inline>
      (() => {
        const root = document.documentElement;
        const btn = document.getElementById('theme-toggle');
        const sync = () =>
          btn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
        btn.onclick = () => {
          root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
          try {
            localStorage.setItem('theme', root.dataset.theme);
          } catch {}
          sync();
        };
        sync();
      })();
    </script>
  </body>
</html>
```

- [ ] **Step 3.2: Verifikasi**

```bash
npm run check   # Expected: 0 errors
npm run build   # Expected: "Complete!"
grep -o 'id="theme-toggle"' dist/id/index.html | wc -l     # Expected: 1
grep -o '<script' dist/id/index.html | wc -l               # Expected: 2
```

- [ ] **Step 3.3: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: BaseLayout — menu Investasi + saklar tema anti-kedip"
```

---

### Task 4: Bagian Investasi + Panduan Pembeli — `PortfolioPage.astro`

**Cara kerja:** bagian bernomor menjadi `01 Profil` → `02 Keahlian` → `03 Investasi` → `04 Produk`. Latar selang-seling: `ink` → `ink-2` → `ink` → `ink-2`. Panduan Pembeli menjadi blok di bawah kartu produk (3 kolom di laptop, 1 kolom di HP).

**Files:**
- Modify: `src/components/PortfolioPage.astro`

- [ ] **Step 4.1: Ganti seluruh isi `src/components/PortfolioPage.astro`**

```astro
---
import { GLOBAL_CONFIG, CONTENT, waLink, type Lang } from '../data/content';

interface Props {
  lang: Lang;
}

const { lang } = Astro.props;
const t = CONTENT[lang];
const nameWords = GLOBAL_CONFIG.ownerName.split(' ');
const nameHead = nameWords.slice(0, -1).join(' ');
const nameTail = nameWords.at(-1) ?? '';
---

<section id="profil" class="bg-ink">
  <div class="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
    <div class="md:flex md:items-start md:justify-between md:gap-10">
      <div class="max-w-2xl">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon">
          {t.hero.badge}
        </p>
        <h1
          class="mt-4 text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-tight text-paper uppercase"
        >
          {nameHead}{' '}{nameTail && <span class="text-neon">{nameTail}</span>}
        </h1>
        <p class="mt-6 text-lg font-medium text-paper">{t.hero.headline}</p>
        <p class="mt-4 max-w-xl text-mute">{t.hero.summary}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href={GLOBAL_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center rounded-xl bg-neon px-6 font-semibold text-ink transition-colors hover:bg-neon-hover focus-visible:outline-2 focus-visible:outline-neon"
          >
            {t.hero.linkedinCta}
          </a>
          <a
            href={`mailto:${GLOBAL_CONFIG.email}`}
            class="inline-flex min-h-11 items-center rounded-xl border border-line px-6 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-neon/60 hover:text-neon focus-visible:outline-2 focus-visible:outline-neon"
          >
            {t.hero.emailCta}
          </a>
        </div>
      </div>
      <figure class="mt-12 md:mt-0 md:w-56 md:shrink-0 md:pt-20">
        <img
          src={GLOBAL_CONFIG.profileImage}
          alt={`${GLOBAL_CONFIG.ownerName} — ${t.hero.headline}`}
          width="256"
          height="256"
          class="size-28 rounded-2xl border border-neon/40 object-cover md:size-56"
        />
        <figcaption
          class="mt-2 font-mono text-[10px] uppercase tracking-widest text-mute"
        >
          {GLOBAL_CONFIG.location}
        </figcaption>
      </figure>
    </div>
  </div>
</section>

<section id="jasa" class="bg-ink-2">
  <div class="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
    <div class="border-t border-line pt-8">
      <p class="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon">02</p>
      <h2 class="mt-3 text-3xl font-bold tracking-tight text-paper md:text-5xl">
        {t.servicesSection.title}
      </h2>
      <p class="mt-3 max-w-xl text-mute">{t.servicesSection.subtitle}</p>
    </div>
    <ul class="mt-10 grid gap-4 md:grid-cols-2">
      {t.servicesSection.items.map((item, i) => (
        <li
          class:list={[
            'flex flex-col rounded-2xl border border-line bg-ink p-6 transition-colors hover:border-neon/60 md:p-8',
            i === 0 && 'md:col-span-2',
          ]}
        >
          <p class="font-mono text-xs text-mute">{String(i + 1).padStart(2, '0')}</p>
          <h3 class="mt-3 text-xl font-bold text-paper md:text-2xl">{item.title}</h3>
          <p class="mt-3 flex-1 text-mute">{item.description}</p>
          <a
            href={waLink(item.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 inline-flex min-h-11 items-center self-start rounded-xl border border-neon/60 px-5 font-mono text-xs uppercase tracking-widest text-neon transition-colors hover:bg-neon hover:text-ink focus-visible:outline-2 focus-visible:outline-neon"
          >
            {t.servicesSection.cta}
          </a>
        </li>
      ))}
    </ul>
  </div>
</section>

<section id="investasi" class="bg-ink">
  <div class="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
    <div class="border-t border-line pt-8">
      <p class="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon">03</p>
      <h2 class="mt-3 text-3xl font-bold tracking-tight text-paper md:text-5xl">
        {t.investmentSection.title}
      </h2>
    </div>
    <div class="mt-10 grid gap-8 md:grid-cols-2">
      {t.investmentSection.paragraphs.map((paragraph) => (
        <p class="text-mute">{paragraph}</p>
      ))}
    </div>
    <ul class="mt-8 grid gap-4 md:grid-cols-3">
      {t.investmentSection.highlights.map((item) => (
        <li class="rounded-2xl border border-line bg-ink-2 p-6">
          <p class="font-mono text-xs uppercase tracking-widest text-mute">{item.label}</p>
          <p class="mt-3 text-xl font-bold text-paper md:text-2xl">{item.value}</p>
        </li>
      ))}
    </ul>
    <p class="mt-6 font-mono text-xs text-mute">{t.investmentSection.disclaimer}</p>
  </div>
</section>

<section id="produk" class="bg-ink-2">
  <div class="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
    <div class="border-t border-line pt-8">
      <p class="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon">04</p>
      <h2 class="mt-3 text-3xl font-bold tracking-tight text-paper md:text-5xl">
        {t.productsSection.title}
      </h2>
      <p class="mt-3 max-w-xl text-mute">{t.productsSection.subtitle}</p>
    </div>
    <ul class="mt-10 grid gap-4 md:grid-cols-2">
      {t.productsSection.items.map((item, i) => (
        <li
          class="flex flex-col overflow-hidden rounded-2xl border border-line bg-ink transition-colors hover:border-neon/60"
        >
          <div class="relative">
            <img
              src={item.image}
              alt={item.name}
              width="800"
              height="600"
              loading="lazy"
              class="aspect-[4/3] w-full object-cover opacity-90"
            />
            <p
              class="absolute left-4 top-4 font-mono text-[10px] font-medium uppercase tracking-widest text-neon"
            >
              {String(i + 1).padStart(2, '0')}
            </p>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <h3 class="font-bold text-paper">{item.name}</h3>
            <p class="mt-2 flex-1 text-mute">{item.description}</p>
            <a
              href={waLink(item.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 inline-flex min-h-11 items-center self-start rounded-xl border border-neon/60 px-5 font-mono text-xs uppercase tracking-widest text-neon transition-colors hover:bg-neon hover:text-ink focus-visible:outline-2 focus-visible:outline-neon"
            >
              {t.productsSection.waLabel}
            </a>
          </div>
        </li>
      ))}
    </ul>
    <div class="mt-12 border-t border-line pt-8">
      <h3 class="text-xl font-bold text-paper md:text-2xl">{t.productsSection.guideTitle}</h3>
      <ul class="mt-6 grid gap-6 md:grid-cols-3">
        {t.productsSection.guides.map((guide) => (
          <li class="border-l-2 border-neon pl-4">
            <h4 class="font-bold text-paper">{guide.title}</h4>
            <p class="mt-2 text-mute">{guide.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>
```

- [ ] **Step 4.2: Verifikasi**

```bash
npm run check   # Expected: 0 errors
npm run build   # Expected: "Complete!"
grep -c 'Panduan Singkat Sebelum Membeli' dist/id/index.html   # Expected: 1
grep -c 'Quick Buyer’s Guide' dist/en/index.html                # Expected: 1
grep -c '采购前实用指南' dist/zh/index.html                       # Expected: 1
```

- [ ] **Step 4.3: Commit**

```bash
git add src/components/PortfolioPage.astro
git commit -m "feat: PortfolioPage — bagian Investasi + Panduan Pembeli"
```

---

### Task 5: Uji Otomatis Logika Tema — `scripts/theme.test.mjs`

**Cara kerja:** situs tidak punya framework test, jadi logika tema diuji dengan Node.js saja. Skrip tema dibaca dari file `.astro`, lalu dijalankan dengan `document` dan `localStorage` palsu (*stub*). Yang diuji: ikuti pengaturan perangkat, pilihan tersimpan menang, saklar mengganti tema dan mengingat pilihan, serta tetap aman saat browser memblokir penyimpanan (mode privat).

**Files:**
- Create: `scripts/theme.test.mjs`
- Modify: `package.json`

- [ ] **Step 5.1: Buat `scripts/theme.test.mjs`**

```js
// Uji logika skrip tema (satu-satunya JavaScript di situs) tanpa browser: DOM diganti stub sederhana.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const inlineScripts = (file) =>
  [...readFileSync(new URL(file, import.meta.url), 'utf8').matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1]);

const env = (systemLight, saved, blocked = false) => {
  const store = saved ? { theme: saved } : {};
  const root = { dataset: {} };
  const btn = { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } };
  const ctx = {
    document: { documentElement: root, getElementById: (id) => (id === 'theme-toggle' ? btn : null) },
    localStorage: {
      getItem: () => { if (blocked) throw new Error('blocked'); return store.theme ?? null; },
      setItem: (k, v) => { if (blocked) throw new Error('blocked'); store[k] = v; },
    },
    matchMedia: () => ({ matches: systemLight }),
  };
  return { run: (code) => vm.runInNewContext(code, ctx), root, btn, store };
};

const [init, toggle] = inlineScripts('../src/layouts/BaseLayout.astro');
const [init404] = inlineScripts('../src/pages/404.astro');

assert.equal(init404, init, 'skrip init 404 harus identik dengan BaseLayout');

// Tanpa pilihan tersimpan: ikuti pengaturan perangkat (juga di halaman 404, tanpa tombol).
for (const light of [true, false]) {
  for (const code of [init, init404]) {
    const e = env(light); e.run(code);
    assert.equal(e.root.dataset.theme, light ? 'light' : 'dark');
  }
}
// Pilihan tersimpan menang; nilai asing diabaikan.
for (const [saved, want] of [['dark', 'dark'], ['light', 'light'], ['blue', 'light']]) {
  const e = env(true, saved); e.run(init);
  assert.equal(e.root.dataset.theme, want);
}
// Penyimpanan diblokir (mode privat): tetap ikuti perangkat, tanpa error.
{
  const e = env(true, null, true); e.run(init);
  assert.equal(e.root.dataset.theme, 'light');
}
// Saklar: ganti tema, ingat pilihan, sinkronkan aria-pressed.
{
  const e = env(false); e.run(init); e.run(toggle);
  assert.equal(e.btn.attrs['aria-pressed'], 'true');
  e.btn.onclick();
  assert.deepEqual([e.root.dataset.theme, e.store.theme, e.btn.attrs['aria-pressed']], ['light', 'light', 'false']);
  e.btn.onclick();
  assert.deepEqual([e.root.dataset.theme, e.store.theme, e.btn.attrs['aria-pressed']], ['dark', 'dark', 'true']);
}
// Penyimpanan diblokir: saklar tetap bekerja.
{
  const e = env(false, null, true); e.run(init); e.run(toggle); e.btn.onclick();
  assert.deepEqual([e.root.dataset.theme, e.btn.attrs['aria-pressed']], ['light', 'false']);
}

console.log('OK: logika tema terang/gelap lulus (ikut perangkat, ingat pilihan, saklar, mode privat)');
```

- [ ] **Step 5.2: Tambah perintah `test` di `package.json`** — sisipkan satu baris setelah `"preview": "astro preview",`:

```json
    "test": "node scripts/theme.test.mjs",
```

- [ ] **Step 5.3: Verifikasi**

```bash
npm test   # Expected: "OK: logika tema terang/gelap lulus (ikut perangkat, ingat pilihan, saklar, mode privat)"
```

- [ ] **Step 5.4: Commit**

```bash
git add scripts/theme.test.mjs package.json
git commit -m "test: uji logika skrip tema (node:assert, tanpa dependensi)"
```

---

### Task 6: Verifikasi Akhir

- [ ] **Step 6.1: Jalankan semua pemeriksaan otomatis**

```bash
npm run check   # Expected: 0 errors
npm test        # Expected: "OK: logika tema terang/gelap lulus ..."
npm run build   # Expected: "5 page(s) built" dan "Complete!"
```

- [ ] **Step 6.2: Periksa isi hasil build** (angka di kanan adalah hasil yang benar)

```bash
grep -o 'id="investasi"' dist/id/index.html | wc -l                  # 1
grep -o 'id="theme-toggle"' dist/en/index.html | wc -l               # 1
grep -o '<script' dist/zh/index.html | wc -l                         # 2 (init + saklar)
grep -o '<script' dist/404.html | wc -l                              # 1 (init saja)
grep -o 'wa.me' dist/id/index.html | wc -l                           # 6 (3 jasa + 2 produk + footer)
grep -o 'alt=' dist/id/index.html | wc -l                            # 3 (foto profil + 2 produk)
grep -o 'target="_blank"' dist/id/index.html | wc -l                 # 9
grep -o 'rel="noopener noreferrer"' dist/id/index.html | wc -l       # 9
grep -o 'hreflang' dist/id/index.html | wc -l                        # 4 (id, en, zh, x-default)
```

- [ ] **Step 6.3: Pastikan tidak ada warna hardcode** (hasilnya harus kosong)

```bash
grep -rnE '\[(#|rgb)|(^|[^-[:alnum:]])(bg|text|border|outline|from|to|ring)-(slate|white|gray|zinc|neutral|black|red|blue|emerald)' src
```

- [ ] **Step 6.4: Uji manual di browser** — jalankan `npm run preview`, buka `http://localhost:4321/id/`

  * Klik tombol bulan/matahari di kanan atas: halaman berganti terang ↔ gelap tanpa berkedip.
  * Setelah mengganti tema, muat ulang halaman dan pindah ke `EN` / `中文`: tema yang dipilih tetap sama.
  * Buka jendela **penyamaran (mode privat)**: tema mengikuti pengaturan terang/gelap perangkat.
  * Ganti bahasa: seluruh teks berubah, tidak ada teks kosong (Profil, Keahlian, Investasi, Produk, Panduan Pembeli, footer).
  * Klik semua tautan: menu `INVESTASI` melompat ke bagian investasi; LinkedIn, WhatsApp, dan Toko Online terbuka di tab baru; pesan WhatsApp terisi otomatis sesuai kartu.
  * Mode HP (lebar 360px & 375px di ketiga bahasa): tidak ada scroll ke samping; kartu highlight investasi dan kartu panduan tersusun 1 kolom; tombol mudah ditekan.

- [ ] **Step 6.5: Commit dokumen & push**

```bash
git add docs/plans/update-konten-website.md
git commit -m "docs: panduan pembaruan konten, investasi, panduan pembeli & tema terang/gelap"
git push origin main
```

---

## 4. Shortcut Tercatat

* **Foto produk & og-cover masih placeholder** — ganti dengan foto asli (WebP, rasio 4:3) di issue #7; sekaligus perbarui `image` di `content.ts`.
* **Tanpa JavaScript, tema selalu gelap.** Fallback `prefers-color-scheme` di CSS sengaja tidak dibuat supaya palet tidak ditulis dua kali; tambahkan blok `@media (prefers-color-scheme: light)` jika pengunjung tanpa-JS menjadi penting.
* **Header tembus pandang (`bg-ink/90`) butuh `color-mix()`** — di browser sangat lawas (Safari ≤ 16.1 / Chromium < 111) latar header tetap gelap saat mode terang. Ganti ke `bg-ink` solid jika perlu mendukung perangkat sangat lama.
* **Label nomor `01`/`02` di atas foto produk** memakai warna aksen tema; di tema terang kurang terlihat di atas placeholder gelap. Periksa lagi saat foto asli dipasang.
* **`seo.description` (`id` & `en`) lebih dari ±160 karakter** — Google akan memotongnya. Pemilik boleh meringkas kapan saja.
* **Dokumen sejarah (`docs/specs/2026-12-12-editorial-gelap.md` & `ARCHITECTURE.md`) belum diperbarui** — masih menyebut "zero-JS", menu 3 item, dan header menempel (sticky) di semua ukuran layar. Header kini hanya menempel di layar ≥ 768px (`md:sticky`) karena di HP tingginya jadi 3 baris; kembalikan ke `sticky` jika mau tetap menempel di HP.

## Self-Review (writing-plans)

* **Cakupan:** profil asli + 3 layanan + investasi + 2 produk + 3 panduan × 3 bahasa → Task 2; tema terang/gelap + saklar → Task 1 & 3; bagian Investasi & Panduan Pembeli → Task 4; uji logika → Task 5; verifikasi → Task 6. ✓
* **Placeholder scan:** tidak ada "TBD/TODO"; semua blok kode adalah isi file final. ✓
* **Konsistensi nama:** token `ink`, `ink-2`, `paper`, `mute`, `neon`, `neon-hover`, `line` sama di CSS dan komponen; kolom `nav.themeToggle`, `investmentSection.*`, `productsSection.guideTitle/guides` sama di `content.ts` dan komponen; id `theme-toggle` sama di tombol dan skrip. ✓
