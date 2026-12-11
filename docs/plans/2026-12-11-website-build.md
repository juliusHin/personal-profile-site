# Website Build (Astro + Tailwind, 3 Bahasa + SEO) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) atau superpowers:executing-plans untuk mengimplementasikan rencana ini tugas demi tugas. Langkah memakai checkbox (`- [ ]`) untuk pelacakan.

**Goal:** Membangun website portofolio/CV/etalase statis 3 bahasa (`ID`/`EN`/`ZH`) dengan SEO dasar, sesuai PRD v2.0.

**Architecture:** Static site Astro v5 **tanpa JavaScript kustom** (zero-JS): rute manual `/id/` `/en/` `/zh/` via `getStaticPaths`, seluruh data konten terpusat di `src/data/content.ts` (validasi TypeScript sebagai "test"), Tailwind CSS v4 via plugin Vite, sitemap otomatis via `@astrojs/sitemap`.

**Tech Stack:** Astro 5, Tailwind CSS 4 (`@tailwindcss/vite`), TypeScript (strict), `@astrojs/sitemap`, Google Fonts (Inter + Noto Sans SC).

**Keputusan terkunci (jawaban PRD §9):**
1. Bahasa default: **Indonesia** (root `/` → redirect ke `/id/`).
2. Tombol produk: **fleksibel per produk** (`storeUrl`/`waMessage` opsional di skema data).
3. Konten: **placeholder realistis 3 bahasa** — pemilik mengganti via `src/data/content.ts` tanpa ngoding ulang.
4. **Langsung Astro** (tanpa prototype HTML terpisah).

**Mekanisme issue-driven:** setiap tugas di bawah = GitHub issue **#1–#6** (backlog masa depan **#7–#9**, dibiarkan terbuka). Commit tiap tugas menyertakan `Closes #N` sehingga issue tertutup otomatis saat push ke `main`. Permintaan perubahan di masa depan → **buat issue baru dulu** → AI/junior developer mengerjakan dari issue tersebut.

**Pengujian** *(shortcut: tanpa framework unit-test — situs 100% statis tanpa logika runtime; verifikasi = `npm run check` (validasi tipe data konten), `npm run build`, dan grep assert pada `dist/`. Tambahkan framework test bila kelak ada interaktivitas JS.)*

---

## File Structure

Persetujuan dengan `ARCHITECTURE.md` §4, dengan 2 penyimpangan sadar (Tailwind v4 tidak butuh `tailwind.config.mjs` — tema lewat CSS `@theme`; aset placeholder memakai SVG buatan, bukan WebP, karena foto asli belum ada):

```text
personal-profile-site/
├── public/
│   ├── favicon.svg              # Task 1 — ikon tab browser (placeholder huruf "B")
│   ├── og-cover.jpg             # Task 6 — gambar pratinjau share (placeholder 1x1)
│   ├── profile.svg              # Task 2 — foto profil placeholder (1:1)
│   ├── robots.txt               # Task 6 — aturan perayapan Google
│   └── products/
│       ├── produk-a.svg         # Task 2 — foto produk placeholder A (4:3)
│       └── produk-b.svg         # Task 2 — foto produk placeholder B (4:3)
├── src/
│   ├── components/
│   │   └── PortfolioPage.astro  # Task 4 — hero, kartu jasa, kartu produk
│   ├── data/
│   │   └── content.ts           # Task 2 — seluruh konten 3 bahasa + kontak
│   ├── layouts/
│   │   └── BaseLayout.astro     # Task 3 — head SEO, hreflang, header sticky, footer
│   ├── pages/
│   │   ├── index.astro          # Task 1 — redirect `/` → `/id/` (meta refresh)
│   │   ├── 404.astro            # Task 5 — halaman tidak ditemukan
│   │   └── [lang]/
│   │       └── index.astro      # Task 5 — menghasilkan /id/, /en/, /zh/
│   └── styles/
│       └── global.css           # Task 1 — Tailwind + tema font
├── astro.config.mjs             # Task 1 — sitemap + vite plugin Tailwind
├── package.json                 # Task 1 — dependensi & perintah
└── tsconfig.json                # Task 1 — TypeScript strict
```

Warna (semua palet default Tailwind, tanpa konfigurasi kustom — sesuai UI/UX spec §3):
teks `slate-900` (#0F172A) / `slate-600` (#475569), latar `white` / `slate-50` (#F8FAFC), garis kartu `slate-200` (#E2E8F0), tombol utama `blue-900` (#1E3A8A), aksen WhatsApp `emerald-700` (#059669).

---

### Task 1: Scaffold Astro + Tailwind + Konfigurasi Dasar — `Closes #1`

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`, `src/pages/index.astro`, `public/favicon.svg`

- [ ] **Step 1.1: Buat `package.json`**

```json
{
  "name": "personal-profile-site",
  "type": "module",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check"
  },
  "dependencies": {
    "@astrojs/sitemap": "^3.2.0",
    "@tailwindcss/vite": "^4.0.0",
    "astro": "^5.0.0",
    "tailwindcss": "^4.0.0"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.4",
    "typescript": "^5.6.0"
  }
}
```

- [ ] **Step 1.2: Buat `astro.config.mjs`**

```js
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// shortcut: domain placeholder — ganti dengan domain asli saat sudah dibeli (issue #9)
const SITE = 'https://www.namadomain.com';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

- [ ] **Step 1.3: Buat `tsconfig.json`**

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 1.4: Buat `src/styles/global.css`**

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
}
```

- [ ] **Step 1.5: Buat `src/pages/index.astro`** (root redirect ke bahasa default)

```astro
---
// shortcut: meta refresh pengalihan sisi klien; saat deploy ganti dengan redirect rule 301 di Cloudflare/Vercel (issue #9)
const target = '/id/';
---
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <title>Mengalihkan…</title>
    <meta http-equiv="refresh" content={`0; url=${target}`} />
    <link rel="canonical" href={new URL(target, Astro.site)} />
  </head>
  <body>
    <p><a href={target}>Mengalihkan ke beranda…</a></p>
  </body>
</html>
```

- [ ] **Step 1.6: Buat `public/favicon.svg`** *(shortcut: huruf "B" placeholder — ganti logo asli saat konten asli, issue #7)*

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1E3A8A"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#FFFFFF" text-anchor="middle">B</text></svg>
```

- [ ] **Step 1.7: Install dependensi & build**

```bash
npm install
npm run check   # Expected: 0 error
npm run build   # Expected: "Complete!" — folder dist/ terbentuk
```

- [ ] **Step 1.8: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src/ public/
git commit -m "feat: scaffold Astro v5 + Tailwind v4 + sitemap + root redirect (Closes #1)"
```

---

### Task 2: Skema Data & Konten Placeholder 3 Bahasa — `Closes #2`

**Files:**
- Create: `src/data/content.ts`, `public/profile.svg`, `public/products/produk-a.svg`, `public/products/produk-b.svg`

- [ ] **Step 2.1: Buat `src/data/content.ts`** (seluruh konten situs — pengganti database, per ARCHITECTURE §3; `Record<Lang, Content>` memaksa 3 bahasa selalu lengkap)

```ts
export type Lang = 'id' | 'en' | 'zh';
export const LANGS: readonly Lang[] = ['id', 'en', 'zh'];

// shortcut: seluruh nilai di bawah adalah placeholder — pemilik mengganti data asli tanpa ngoding ulang (issue #7)
export const GLOBAL_CONFIG = {
  ownerName: 'Budi Santoso',
  profileImage: '/profile.svg',
  linkedinUrl: 'https://www.linkedin.com/in/budisantoso',
  email: 'halo@budisantoso.com',
  whatsappNumber: '6281234567890',
  onlineStoreUrl: 'https://shopee.co.id/budisantoso',
};

export interface ServiceItem {
  title: string;
  description: string;
  waMessage: string;
}

// Tombol fleksibel per produk (PRD §9 Q2): tanpa storeUrl = tanpa tombol toko; tanpa waMessage = tanpa tombol WhatsApp
export interface ProductItem {
  name: string;
  description: string;
  image: string;
  storeLabel?: string;
  storeUrl?: string;
  waMessage?: string;
}

export interface Content {
  seo: { title: string; description: string; ogImage: string };
  nav: { profile: string; services: string; products: string };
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
  productsSection: {
    title: string;
    subtitle: string;
    buyLabel: string;
    waLabel: string;
    items: ProductItem[];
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
      title: 'Budi Santoso — Profil, Jasa & Produk Terpadu',
      description:
        'Profil profesional, layanan, dan katalog produk Budi Santoso dalam satu website. Hubungi via LinkedIn, WhatsApp, atau email.',
      ogImage: '/og-cover.jpg',
    },
    nav: { profile: 'Profil', services: 'Jasa & Karya', products: 'Produk' },
    hero: {
      badge: 'Profil Profesional',
      headline: 'Budi Santoso — Konsultan Teknologi & Kreator Digital',
      summary:
        'Profesional dengan pengalaman 8+ tahun di bidang teknologi informasi dan solusi digital. Membantu individu dan bisnis menghadirkan kehadiran digital yang cepat, rapi, dan terpercaya.',
      linkedinCta: 'Lihat Profil di LinkedIn',
      emailCta: 'Kirim Email',
    },
    servicesSection: {
      title: 'Jasa & Portofolio',
      subtitle: 'Layanan yang dapat Anda gunakan langsung dengan satu kali klik.',
      cta: 'Tanya via WhatsApp',
      items: [
        {
          title: 'Pembuatan Website Profesional',
          description:
            'Website company profile, portofolio, dan landing page yang cepat, responsif, dan siap SEO.',
          waMessage:
            'Halo, saya tertarik mendiskusikan jasa Pembuatan Website Profesional.',
        },
        {
          title: 'Konsultasi Transformasi Digital',
          description:
            'Pendampingan digitalisasi proses bisnis, pemilihan teknologi, dan optimasi produktivitas.',
          waMessage:
            'Halo, saya tertarik mendiskusikan jasa Konsultasi Transformasi Digital.',
        },
      ],
    },
    productsSection: {
      title: 'Katalog Produk',
      subtitle: 'Produk pilihan yang tersedia di toko online kami.',
      buyLabel: 'Beli di Toko Online',
      waLabel: 'Pesan via WhatsApp',
      items: [
        {
          name: 'Produk Contoh A',
          description: 'Deskripsi singkat produk contoh A beserta varian yang tersedia.',
          image: '/products/produk-a.svg',
          storeLabel: 'Beli di Toko Online',
          storeUrl: 'https://shopee.co.id/budisantoso',
          waMessage: 'Halo, saya ingin memesan Produk Contoh A.',
        },
        {
          name: 'Produk Contoh B',
          description: 'Deskripsi singkat produk contoh B — hanya tersedia via WhatsApp.',
          image: '/products/produk-b.svg',
          waMessage: 'Halo, saya ingin memesan Produk Contoh B.',
        },
      ],
    },
    footer: {
      summary: 'Pusat informasi profil, jasa, dan produk terpadu.',
      rights: '© 2026 Budi Santoso. Hak cipta dilindungi.',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: 'Email',
      store: 'Toko Online',
    },
  },
  en: {
    seo: {
      title: 'Budi Santoso — Profile, Services & Products',
      description:
        "Budi Santoso's professional profile, services, and product catalog in one place. Reach out via LinkedIn, WhatsApp, or email.",
      ogImage: '/og-cover.jpg',
    },
    nav: { profile: 'Profile', services: 'Services & Work', products: 'Products' },
    hero: {
      badge: 'Professional Profile',
      headline: 'Budi Santoso — Technology Consultant & Digital Creator',
      summary:
        'Professional with 8+ years of experience in information technology and digital solutions. I help individuals and businesses build a fast, clean, and trusted digital presence.',
      linkedinCta: 'View LinkedIn Profile',
      emailCta: 'Send Email',
    },
    servicesSection: {
      title: 'Services & Portfolio',
      subtitle: 'Services you can engage with a single click.',
      cta: 'Ask via WhatsApp',
      items: [
        {
          title: 'Professional Website Development',
          description:
            'Company profile, portfolio, and landing page websites — fast, responsive, and SEO-ready.',
          waMessage:
            'Hello, I am interested in discussing the Professional Website Development service.',
        },
        {
          title: 'Digital Transformation Consulting',
          description:
            'Guidance on business process digitization, technology selection, and productivity optimization.',
          waMessage:
            'Hello, I am interested in discussing the Digital Transformation Consulting service.',
        },
      ],
    },
    productsSection: {
      title: 'Product Catalog',
      subtitle: 'Selected products available in our online store.',
      buyLabel: 'Buy at Online Store',
      waLabel: 'Order via WhatsApp',
      items: [
        {
          name: 'Sample Product A',
          description: 'Short description of sample product A and its available variants.',
          image: '/products/produk-a.svg',
          storeLabel: 'Buy at Online Store',
          storeUrl: 'https://shopee.co.id/budisantoso',
          waMessage: 'Hello, I would like to order Sample Product A.',
        },
        {
          name: 'Sample Product B',
          description: 'Short description of sample product B — WhatsApp orders only.',
          image: '/products/produk-b.svg',
          waMessage: 'Hello, I would like to order Sample Product B.',
        },
      ],
    },
    footer: {
      summary: 'One hub for my profile, services, and products.',
      rights: '© 2026 Budi Santoso. All rights reserved.',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: 'Email',
      store: 'Online Store',
    },
  },
  zh: {
    seo: {
      title: 'Budi Santoso — 个人简介、服务与产品',
      description:
        'Budi Santoso 的专业简介、服务与产品目录，一站式呈现。欢迎通过 LinkedIn、WhatsApp 或电子邮件联系。',
      ogImage: '/og-cover.jpg',
    },
    nav: { profile: '简介', services: '服务与作品', products: '产品' },
    hero: {
      badge: '专业简介',
      headline: 'Budi Santoso — 技术顾问与数字创作者',
      summary:
        '拥有八年以上信息技术与数字解决方案经验，帮助个人与企业打造快速、整洁且可信赖的数字形象。',
      linkedinCta: '查看 LinkedIn 简介',
      emailCta: '发送邮件',
    },
    servicesSection: {
      title: '服务与作品集',
      subtitle: '一键即可咨询的精选服务。',
      cta: '通过 WhatsApp 咨询',
      items: [
        {
          title: '专业网站开发',
          description: '企业官网、作品集与落地页，快速、响应式且对搜索引擎友好。',
          waMessage: '您好，我想咨询专业网站开发服务。',
        },
        {
          title: '数字化转型咨询',
          description: '业务流程数字化、技术选型与效率优化的全程陪跑。',
          waMessage: '您好，我想咨询数字化转型咨询服务。',
        },
      ],
    },
    productsSection: {
      title: '产品目录',
      subtitle: '在线商店精选产品。',
      buyLabel: '在线商店购买',
      waLabel: '通过 WhatsApp 订购',
      items: [
        {
          name: '示例产品 A',
          description: '示例产品 A 的简介与可选规格。',
          image: '/products/produk-a.svg',
          storeLabel: '在线商店购买',
          storeUrl: 'https://shopee.co.id/budisantoso',
          waMessage: '您好，我想订购示例产品 A。',
        },
        {
          name: '示例产品 B',
          description: '示例产品 B 的简介 — 仅支持 WhatsApp 订购。',
          image: '/products/produk-b.svg',
          waMessage: '您好，我想订购示例产品 B。',
        },
      ],
    },
    footer: {
      summary: '个人简介、服务与产品的一站式中心。',
      rights: '© 2026 Budi Santoso 版权所有。',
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

- [ ] **Step 2.2: Buat `public/profile.svg`** *(shortcut: foto SVG placeholder — ganti foto asli format WebP saat konten asli, issue #7)*

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#E2E8F0"/><text x="256" y="270" font-family="Arial, sans-serif" font-size="28" fill="#475569" text-anchor="middle">Foto Profil</text></svg>
```

- [ ] **Step 2.3: Buat `public/products/produk-a.svg` dan `public/products/produk-b.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#F1F5F9"/><text x="400" y="315" font-family="Arial, sans-serif" font-size="32" fill="#475569" text-anchor="middle">Produk A</text></svg>
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#E2E8F0"/><text x="400" y="315" font-family="Arial, sans-serif" font-size="32" fill="#475569" text-anchor="middle">Produk B</text></svg>
```

- [ ] **Step 2.4: Verifikasi skema (validasi tipe = "test" data konten)**

```bash
npm run check   # Expected: 0 error — Record<Lang, Content> gagal jika ada bahasa/kolom yang terlewat
npm run build   # Expected: "Complete!"
```

- [ ] **Step 2.5: Commit**

```bash
git add src/data/content.ts public/profile.svg public/products/
git commit -m "feat: skema data konten 3 bahasa + aset placeholder (Closes #2)"
```

---

### Task 3: BaseLayout — Header, Pengalih Bahasa, Footer, Meta SEO — `Closes #3`

**Files:**
- Create: `src/layouts/BaseLayout.astro`

- [ ] **Step 3.1: Buat `src/layouts/BaseLayout.astro`** (head SEO + hreflang + header sticky tanpa JS hamburger — `flex-wrap` merapikan tampilan HP; footer 4 kanal kontak)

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
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="min-h-screen bg-white font-sans text-slate-900 antialiased">
    <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/95">
      <div
        class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-6"
      >
        <a href="#profil" class="text-base font-semibold">
          {GLOBAL_CONFIG.ownerName}
        </a>
        <nav class="flex gap-5 text-sm">
          <a class="py-2 text-slate-600 hover:text-slate-900" href="#profil">
            {t.nav.profile}
          </a>
          <a class="py-2 text-slate-600 hover:text-slate-900" href="#jasa">
            {t.nav.services}
          </a>
          <a class="py-2 text-slate-600 hover:text-slate-900" href="#produk">
            {t.nav.products}
          </a>
        </nav>
        <nav class="flex gap-3 text-sm">
          {LANGS.map((l) => (
            <a
              href={langPath(l)}
              aria-current={l === lang ? 'page' : undefined}
              class={
                l === lang
                  ? 'py-2 font-semibold underline'
                  : 'py-2 text-slate-600 hover:text-slate-900'
              }
            >
              {l === 'zh' ? '中文' : l.toUpperCase()}
            </a>
          ))}
        </nav>
      </div>
    </header>
    <main>
      <slot />
    </main>
    <footer class="border-t border-slate-200 bg-slate-50">
      <div class="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-sm text-slate-600 sm:px-6">
        <div>
          <p class="font-semibold text-slate-900">{GLOBAL_CONFIG.ownerName}</p>
          <p class="mt-1">{t.footer.summary}</p>
        </div>
        <nav class="flex flex-wrap gap-x-6 gap-y-2">
          <a
            class="py-1 hover:text-slate-900"
            href={GLOBAL_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.linkedin}
          </a>
          <a
            class="py-1 hover:text-slate-900"
            href={`https://wa.me/${GLOBAL_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.whatsapp}
          </a>
          <a class="py-1 hover:text-slate-900" href={`mailto:${GLOBAL_CONFIG.email}`}>
            {t.footer.email}
          </a>
          <a
            class="py-1 hover:text-slate-900"
            href={GLOBAL_CONFIG.onlineStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.store}
          </a>
        </nav>
        <p>{t.footer.rights}</p>
      </div>
    </footer>
  </body>
</html>
```

- [ ] **Step 3.2: Verifikasi**

```bash
npm run check   # Expected: 0 error
npm run build   # Expected: "Complete!"
```

- [ ] **Step 3.3: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: BaseLayout — header sticky, pengalih bahasa, footer, meta SEO + hreflang (Closes #3)"
```

---

### Task 4: Komponen PortfolioPage — Hero, Jasa, Produk — `Closes #4`

**Files:**
- Create: `src/components/PortfolioPage.astro`

- [ ] **Step 4.1: Buat `src/components/PortfolioPage.astro`** (3 bagian: hero "5 detik", kartu jasa dengan pesan WA otomatis per jasa, kartu produk dengan tombol kondisional; tombol min 44px = `min-h-11`)

```astro
---
import { GLOBAL_CONFIG, CONTENT, waLink, type Lang } from '../data/content';

interface Props {
  lang: Lang;
}

const { lang } = Astro.props;
const t = CONTENT[lang];
---
<section id="profil" class="bg-white">
  <div
    class="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-16 sm:px-6 md:flex-row md:py-20 lg:py-24"
  >
    <img
      src={GLOBAL_CONFIG.profileImage}
      alt={`${GLOBAL_CONFIG.ownerName} — ${t.hero.headline}`}
      width="256"
      height="256"
      class="size-40 rounded-2xl object-cover md:size-56"
    />
    <div class="max-w-xl">
      <p class="text-sm font-semibold text-blue-900">{t.hero.badge}</p>
      <h1 class="mt-2 text-3xl font-bold md:text-4xl">{t.hero.headline}</h1>
      <p class="mt-4 text-slate-600">{t.hero.summary}</p>
      <div class="mt-6 flex flex-wrap gap-3">
        <a
          href={GLOBAL_CONFIG.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center rounded-xl bg-blue-900 px-5 font-medium text-white hover:bg-blue-800"
        >
          {t.hero.linkedinCta}
        </a>
        <a
          href={`mailto:${GLOBAL_CONFIG.email}`}
          class="inline-flex min-h-11 items-center rounded-xl border border-slate-300 px-5 font-medium hover:bg-slate-50"
        >
          {t.hero.emailCta}
        </a>
      </div>
    </div>
  </div>
</section>
<section id="jasa" class="bg-slate-50">
  <div class="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-24">
    <h2 class="text-2xl font-bold md:text-3xl">{t.servicesSection.title}</h2>
    <p class="mt-2 text-slate-600">{t.servicesSection.subtitle}</p>
    <ul class="mt-8 grid gap-6 md:grid-cols-2">
      {t.servicesSection.items.map((item) => (
        <li class="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
          <h3 class="text-lg font-semibold">{item.title}</h3>
          <p class="mt-2 flex-1 text-slate-600">{item.description}</p>
          <a
            href={waLink(item.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex min-h-11 items-center self-start rounded-xl border border-emerald-700 px-5 font-medium text-emerald-700 hover:bg-emerald-50"
          >
            {t.servicesSection.cta}
          </a>
        </li>
      ))}
    </ul>
  </div>
</section>
<section id="produk" class="bg-white">
  <div class="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-24">
    <h2 class="text-2xl font-bold md:text-3xl">{t.productsSection.title}</h2>
    <p class="mt-2 text-slate-600">{t.productsSection.subtitle}</p>
    <ul class="mt-8 grid gap-6 md:grid-cols-2">
      {t.productsSection.items.map((item) => (
        <li class="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
          <img
            src={item.image}
            alt={item.name}
            width="800"
            height="600"
            loading="lazy"
            class="aspect-[4/3] w-full object-cover"
          />
          <div class="flex flex-1 flex-col p-6">
            <h3 class="font-semibold">{item.name}</h3>
            <p class="mt-2 flex-1 text-slate-600">{item.description}</p>
            <div class="mt-4 flex flex-wrap gap-3">
              {item.storeUrl && (
                <a
                  href={item.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-11 items-center rounded-xl bg-blue-900 px-5 font-medium text-white hover:bg-blue-800"
                >
                  {item.storeLabel ?? t.productsSection.buyLabel}
                </a>
              )}
              {item.waMessage && (
                <a
                  href={waLink(item.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-11 items-center rounded-xl border border-emerald-700 px-5 font-medium text-emerald-700 hover:bg-emerald-50"
                >
                  {t.productsSection.waLabel}
                </a>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  </div>
</section>
```

- [ ] **Step 4.2: Verifikasi**

```bash
npm run check   # Expected: 0 error
npm run build   # Expected: "Complete!"
```

- [ ] **Step 4.3: Commit**

```bash
git add src/components/PortfolioPage.astro
git commit -m "feat: komponen PortfolioPage — hero, kartu jasa, kartu produk (Closes #4)"
```

---

### Task 5: Rute Multi-Bahasa + Halaman 404 — `Closes #5`

**Files:**
- Create: `src/pages/[lang]/index.astro`, `src/pages/404.astro`

- [ ] **Step 5.1: Buat `src/pages/[lang]/index.astro`**

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import PortfolioPage from '../../components/PortfolioPage.astro';
import { type Lang } from '../../data/content';

export function getStaticPaths() {
  return [{ params: { lang: 'id' } }, { params: { lang: 'en' } }, { params: { lang: 'zh' } }];
}

const { lang } = Astro.params as { lang: Lang };
---
<BaseLayout lang={lang}>
  <PortfolioPage lang={lang} />
</BaseLayout>
```

- [ ] **Step 5.2: Buat `src/pages/404.astro`**

```astro
---
import '../styles/global.css';
---
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Halaman tidak ditemukan · Page not found</title>
  </head>
  <body
    class="flex min-h-screen items-center justify-center bg-white font-sans text-slate-900 antialiased"
  >
    <main class="px-4 text-center">
      <p class="text-sm font-semibold text-blue-900">404</p>
      <h1 class="mt-2 text-2xl font-bold">Halaman tidak ditemukan</h1>
      <p class="mt-2 text-slate-600">Page not found · 页面未找到</p>
      <a
        href="/id/"
        class="mt-6 inline-flex min-h-11 items-center rounded-xl bg-blue-900 px-5 font-medium text-white hover:bg-blue-800"
      >
        Kembali ke Beranda
      </a>
    </main>
  </body>
</html>
```

- [ ] **Step 5.3: Verifikasi rute & assert isi**

```bash
npm run build
# Expected: 3 halaman bahasa + 404:
ls dist/id/index.html dist/en/index.html dist/zh/index.html dist/404.html
# Assert konten ID muncul di dist/id (bukan di dist/en):
grep -c "Jasa & Portofolio" dist/id/index.html     # Expected: 1
grep -c "Services & Portfolio" dist/en/index.html  # Expected: 1
grep -c "服务与作品集" dist/zh/index.html            # Expected: 1
```

- [ ] **Step 5.4: Commit**

```bash
git add "src/pages/[lang]/index.astro" src/pages/404.astro
git commit -m "feat: rute statis /id/ /en/ /zh/ + halaman 404 (Closes #5)"
```

---

### Task 6: Finalisasi SEO — robots.txt, og-cover, Verifikasi — `Closes #6`

**Files:**
- Create: `public/robots.txt`, `public/og-cover.jpg`

- [ ] **Step 6.1: Buat `public/robots.txt`** *(domain harus cocok dengan `SITE` di `astro.config.mjs`)*

```text
User-agent: *
Allow: /

Sitemap: https://www.namadomain.com/sitemap-index.xml
```

- [ ] **Step 6.2: Buat `public/og-cover.jpg`** *(shortcut: placeholder JPEG putih minimal — pratinjau share belum rapi; ganti banner asli 1200×630 px saat konten asli, issue #7)*

```bash
printf '%s' '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwA3/9k=' | base64 -d > public/og-cover.jpg
file public/og-cover.jpg   # Expected: JPEG image data
```

*(Jika `file` mengatakan corrupt: buat JPEG kosong dengan ImageMagick `magick -size 1200x630 xc:#F8FAFC public/og-cover.jpg` jika tersedia, atau simpan screenshot putih 1200×630.)*

- [ ] **Step 6.3: Verifikasi SEO lengkap pada hasil build**

```bash
npm run build
ls dist/sitemap-index.xml          # Expected: ada (integrasi sitemap dari Task 1)
grep -o 'hreflang' dist/id/index.html | wc -l   # Expected: 4 (id, en, zh, x-default)
grep -c 'og:image' dist/id/index.html            # Expected: 1
grep -c 'rel="canonical"' dist/id/index.html    # Expected: 1
grep -c 'alt=' dist/id/index.html               # Expected: 3 (foto profil + 2 produk)
grep -c 'wa.me' dist/id/index.html              # Expected: >= 4 (2 jasa + 1 produk + footer)
```

- [ ] **Step 6.4: Commit & push semua tugas**

```bash
git add public/robots.txt public/og-cover.jpg
git commit -m "feat: finalisasi SEO — robots.txt, og-cover, verifikasi sitemap/hreflang (Closes #6)"
git push origin main   # Semua issue #1–#6 tertutup otomatis
```

---

## Checklist Verifikasi Akhir (menutup Fase 2)

- [ ] `npm run build` sukses tanpa error.
- [ ] 3 rute bahasa + `/` redirect + `404.html` ada di `dist/`.
- [ ] `dist/sitemap-index.xml`, `robots.txt`, favicon ada di `dist/`.
- [ ] Buka `npm run preview` → klik semua: nav anchor, `ID|EN|中文`, tombol LinkedIn/Email/WhatsApp/Toko Online, kartu jasa & produk (pesan WA terisi otomatis).
- [ ] Cek tampilan HP via DevTools mobile view (≥360px) — tanpa scroll horizontal, tombol mudah ditekan.
- [ ] Push → issue #1–#6 tertutup; #7–#9 tetap terbuka sebagai backlog.

## Self-Review (writing-plans)

- **Cakupan spec:** F1→Task 5, F2→Task 2/4, F3→Task 4, F4→Task 4 (tombol fleksibel), F5→Task 3, F6→Task 6. NFR-02 (WebP) ditunda ke issue #7 karena foto asli belum ada — tercatat sebagai shortcut. ✓
- **Placeholder scan:** tidak ada "TBD/TODO"; semua langkah berisi kode/perintah lengkap. ✓
- **Konsistensi tipe:** `Lang`, `CONTENT`, `waLink`, `langPath`, `absUrl` dipakai konsisten antar Task 2–5. ✓
