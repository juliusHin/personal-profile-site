# Panduan Teknis Penambahan Halaman Katalog Venturox

## Untuk Junior Developer atau Model AI Ringan/Murah

* **Target Proyek:** Website Portofolio, CV & Etalase Terpadu (`Astro + Tailwind CSS`)
* **Tujuan Tugas:** Menambahkan halaman khusus etalase teknis **Venturox Roof Air Ventilator** (`/[lang]/venturox/`) dalam 3 bahasa (`ID`, `EN`, `中文`) beserta pembaruan tautan pada halaman utama (`/[lang]/`).
* **Dokumen Sumber:** `Companyprofile_VENTUROX.pdf` (dengan koreksi dimensi teknis plat dasar V18" dan V24").

---

## 1. Aturan Ketat (WAJIB DIPATUHI)

1. **Pertahankan Arsitektur Statis:** Jangan menambah database, server backend, keranjang belanja, atau form login.
2. **Gaya Visual Konsisten:** Gunakan palet minimalis-profesional yang sama (`bg-slate-50`, `bg-white`, `text-slate-900`, `border-slate-200`) dengan tipografi bersih dan tabel responsif di layar HP.
3. **Koreksi Data Teknis (PENTING):** Pada dokumen PDF asli terdapat salah ketik pada teks plat dasar V18" (`700 x 86 cm`) dan V24" (`706 x 86 cm`). Gunakan angka yang benar sesuai gambar tekniknya, yaitu **`100 x 86 cm`** (V18") dan **`106 x 86 cm`** (V24").
4. **Pastikan 3 Bahasa & SEO Lengkap:** Halaman baru wajib memiliki tag `<title>`, `<meta name="description">`, `<link rel="alternate" hreflang="...">`, serta dukungan rute `/id/venturox/`, `/en/venturox/`, dan `/zh/venturox/`.
5. **Keamanan Link Eksternal:** Semua tautan WhatsApp dan Instagram wajib memiliki atribut `target="_blank" rel="noopener noreferrer"`.

---

## 2. Daftar File yang Perlu Dibuat / Diubah

1. **[BARU]** `src/data/venturox.ts` $\rightarrow$ Data terstruktur 3 bahasa untuk Venturox (proposisi nilai, garansi, daftar klien korporat, tabel spesifikasi V18"–V36", panduan instalasi, dan kontak kantor/workshop).
2. **[BARU]** `src/pages/[lang]/venturox.astro` $\rightarrow$ Halaman mendarat (*landing page*) teknis dan edukasi pembeli untuk produk Venturox.
3. **[UBAH]** `src/layouts/BaseLayout.astro` $\rightarrow$ Memperbaiki tombol pengalih bahasa (`ID | EN | 中文`) agar tetap berada di halaman yang sama saat berpindah bahasa (misalnya dari `/id/venturox/` pindah ke `/en/venturox/`).
4. **[UBAH]** `src/components/PortfolioPage.astro` & `src/data/content.ts` $\rightarrow$ Menambahkan tombol **"Lihat Spesifikasi & Ukuran"** pada kartu produk Venturox di halaman utama agar mengarah ke `/${lang}/venturox/`.

---

## 3. Instruksi Langkah demi Langkah

### Langkah 1: Perbarui Pengalih Bahasa di `src/layouts/BaseLayout.astro`

Agar tombol bahasa berfungsi baik di halaman utama maupun di halaman `/venturox/`, perbarui bagian frontmatter dan navigasi pada `src/layouts/BaseLayout.astro` agar mendukung parameter opsional `pageSlug` dan `customSeo`:

```astro
---
import { CONTENT, GLOBAL_CONFIG, type Lang } from '../data/content';

interface Props {
  lang: Lang;
  pageSlug?: string; // Contoh: '' untuk beranda, 'venturox' untuk halaman Venturox
  customSeo?: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

const { lang, pageSlug = '', customSeo } = Astro.props;
const t = CONTENT[lang];
const siteUrl = Astro.site?.toString().replace(/\/$/, '') || 'https://juliustanuwijaya.68sib2.my.id';
const normalizedSlug = pageSlug ? `${pageSlug.replace(/^\/|\/$/g, '')}/` : '';
const currentUrl = `${siteUrl}/${lang}/${normalizedSlug}`;
const languages: Lang[] = ['id', 'en', 'zh'];

const seoTitle = customSeo?.title || t.seo.title;
const seoDescription = customSeo?.description || t.seo.description;
const seoOgImage = customSeo?.ogImage || t.seo.ogImage;
---
```

Pastikan juga bagian `<head>` dan `<header>` di `BaseLayout.astro` menggunakan variabel dinamis di atas:
* Tag `hreflang`: `<link rel="alternate" hreflang={code} href={`${siteUrl}/${code}/${normalizedSlug}`} />`
* Tombol pengalih bahasa: `href={`/${code}/${normalizedSlug}`}`
* Link navigasi menu atas diarahkan ke beranda dengan anchor (`/${lang}/#profil`, `/${lang}/#jasa`, `/${lang}/#investasi`, `/${lang}/#produk`) agar tetap berfungsi saat diklik dari dalam halaman `/venturox/`.

---

### Langkah 2: Buat File Data `src/data/venturox.ts`

Buat file baru `src/data/venturox.ts` dan isi dengan kode berikut:

```typescript
import type { Lang } from './content';

export interface VenturoxSpec {
  model: string;
  throatInch: string;
  outerDiameterCm: string;
  baseDimensionCm: string;
  totalHeightCm: string;
  basePlateCm: string;
  material: string;
  suctionCapacity: string;
}

export interface VenturoxContent {
  seo: {
    title: string;
    description: string;
  };
  backToHome: string;
  badge: string;
  headline: string;
  subheadline: string;
  originStory: string;
  primaryCta: string;
  secondaryCta: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  howItWorks: {
    title: string;
    description: string;
    imageCaption: string;
  };
  specsSection: {
    title: string;
    subtitle: string;
    headers: {
      model: string;
      diameter: string;
      base: string;
      height: string;
      plate: string;
      capacity: string;
    };
    componentsNote: string;
  };
  installationSection: {
    title: string;
    subtitle: string;
    steps: {
      tag: string;
      title: string;
      detail: string;
    }[];
  };
  customersSection: {
    title: string;
    subtitle: string;
  };
  contactSection: {
    title: string;
    headOfficeLabel: string;
    workshopLabel: string;
    ctaButton: string;
  };
}

export const VENTUROX_CONFIG = {
  brandName: 'VENTUROX',
  whatsappNumber: '6281809797981', // Nomor resmi Venturox dari Company Profile
  email: 'venturox.id@gmail.com',
  instagram: '@venturox.id',
  instagramUrl: 'https://instagram.com/venturox.id',
  headOffice: 'Westpoint, Jl. Daan Mogot, Gg. Macan, Kedoya, Jakarta Barat',
  workshop: 'KP Jl. Cibolerang, RT.1/RW.1, Rahayu, Kec. Margaasih, Kab. Bandung, Jawa Barat 40218',
  diagramImage: '/venturox/cara-kerja-gudang.webp',
  galleryImages: [
    '/venturox/proyek-1.webp',
    '/venturox/proyek-2.webp',
    '/venturox/proyek-3.webp',
  ],
};

export const VENTUROX_SPECS: VenturoxSpec[] = [
  {
    model: 'Venturox V18"',
    throatInch: '18"',
    outerDiameterCm: '50 cm',
    baseDimensionCm: '59 x 59 cm',
    totalHeightCm: '80 cm',
    basePlateCm: '100 x 86 cm',
    material: 'High Grade Aluminium / Stainless Steel',
    suctionCapacity: '42,4 m³/menit',
  },
  {
    model: 'Venturox V20"',
    throatInch: '20"',
    outerDiameterCm: '55 cm',
    baseDimensionCm: '59 x 59 cm',
    totalHeightCm: '80 cm',
    basePlateCm: '100 x 86 cm',
    material: 'High Grade Aluminium / Stainless Steel',
    suctionCapacity: '110,6 m³/menit',
  },
  {
    model: 'Venturox V24"',
    throatInch: '24"',
    outerDiameterCm: '80 cm',
    baseDimensionCm: '60 x 60 cm',
    totalHeightCm: '85 cm',
    basePlateCm: '106 x 86 cm',
    material: 'High Grade Aluminium / Stainless Steel',
    suctionCapacity: '145,6 m³/menit',
  },
  {
    model: 'Venturox V30"',
    throatInch: '30"',
    outerDiameterCm: '85 cm',
    baseDimensionCm: '90 x 90 cm',
    totalHeightCm: '90 cm',
    basePlateCm: '132 x 122 cm',
    material: 'High Grade Aluminium / Stainless Steel',
    suctionCapacity: '169,56 m³/menit',
  },
  {
    model: 'Venturox V36"',
    throatInch: '36"',
    outerDiameterCm: '102 cm',
    baseDimensionCm: '96 x 96 cm',
    totalHeightCm: '100 cm',
    basePlateCm: '139 x 122 cm',
    material: 'High Grade Aluminium / Stainless Steel',
    suctionCapacity: '180,2 m³/menit',
  },
];

export const VENTUROX_CUSTOMERS: string[] = [
  'PT Pacific Paint',
  'PT Union Logistics',
  'KAI Indonesia',
  'Gedung Indomarco',
  'PT Komatsu',
  'Hotel Narita Tangerang',
  'PT Mahakarya Marmer',
  'PT DLT Cikarang',
  'PT Agung Mulia Chemindo (AMC)',
  'Sahabat Motor Pupuk Lampung',
  'PT Wonderful Indah Jaya',
  'PT Hengbituo Mekanik Indonesia',
];

export const VENTUROX_CONTENT: Record<Lang, VenturoxContent> = {
  id: {
    seo: {
      title: 'Venturox Roof Air Ventilator — Spesifikasi Teknis V18"–V36" & Panduan Instalasi',
      description:
        'Produsen resmi Venturox Turbine Ventilator atap pabrik, gudang, dan rumah. 100% bebas listrik, garansi bebas bocor 5 tahun, material aluminium/stainless steel, tersedia ukuran V18" hingga V36".',
    },
    backToHome: '← Kembali ke Profil Utama',
    badge: 'Manufaktur Resmi • Hulu ke Hilir',
    headline: 'VENTUROX — Sistem Sirkulasi Udara Atap Alami Tanpa Listrik',
    subheadline:
      'Solusi pembuangan udara panas, pengap, dan lembap untuk pabrik, gudang, bengkel, maupun hunian dengan harga langsung dari produsen.',
    originStory:
      'Berbekal pengalaman bertahun-tahun memproduksi sistem ventilasi atap untuk ratusan mitra industri, Venturox hadir dengan kendali penuh atas proses produksi dari hulu ke hilir—menjamin presisi komponen, ketahanan cuaca tropis, serta harga tangan pertama yang kompetitif.',
    primaryCta: 'Konsultasi Ukuran & Penawaran (WA)',
    secondaryCta: 'Lihat Tabel Spesifikasi',
    highlights: [
      {
        title: '100% Bebas Biaya Listrik',
        detail: 'Digerakkan sepenuhnya oleh hembusan angin alami dan tekanan udara panas (thermal) dari dalam bangunan.',
      },
      {
        title: 'Garansi Bebas Bocor 5 Tahun',
        detail: 'Dilengkapi Water Breaker (pemecah air) serta garansi kebocoran manufaktur/instalasi 5 tahun + sparepart 1 tahun.',
      },
      {
        title: 'Double Ball Bearing Stainless',
        detail: 'Menggunakan bantalan bola standar industri dengan segel pelumas permanen (lubricated-for-life) tanpa suara bising.',
      },
    ],
    howItWorks: {
      title: 'Cara Kerja Venturox di Bangunan & Gudang',
      description:
        'Udara panas dan lembap yang terperangkap di bawah atap menekan sirip-sirip (blade) Venturox sehingga turbin berputar otomatis melepaskan hawa panas ke luar. Saat ada angin luar, putaran semakin cepat; saat cuaca tenang tanpa angin, perbedaan tekanan suhu dalam ruangan tetap menjaga turbin berputar.',
      imageCaption: 'Skema sirkulasi udara alami: udara segar masuk dari ventilasi bawah, udara panas ditarik keluar melalui atap.',
    },
    specsSection: {
      title: 'Spesifikasi Teknis V-Series (V18" – V36")',
      subtitle: 'Seluruh unit menggunakan Cup Aluminium 1 mm, Flipper Fan Aluminium 0,4/0,5 mm, Shaft Assental 12 mm, serta Transition Throat & Base Plate Zincalume.',
      headers: {
        model: 'Model',
        diameter: 'Diameter Luar',
        base: 'Dimensi Base',
        height: 'Tinggi Total',
        plate: 'Plat Dasar',
        capacity: 'Kapasitas Hisap',
      },
      componentsNote: 'Komponen standar: Double Flipper Fan (4/6 pcs), Double Ball Bearing Stainless Steel, & Water Breaker anti-tampias.',
    },
    installationSection: {
      title: 'Standar Instalasi Profesional',
      subtitle: 'Metode pemasangan disesuaikan dengan struktur atap untuk memaksimalkan pembuangan panas dan mencegah rembesan.',
      steps: [
        {
          tag: 'Metode #1',
          title: 'Pemasangan Ridge (Bubungan Atap)',
          detail: 'Ditempatkan tepat di titik tertinggi atap (nok/bubungan) untuk membuang akumulasi udara panas secara maksimal.',
        },
        {
          tag: 'Metode #2',
          title: 'Pemasangan Slope (Kemiringan Samping)',
          detail: 'Menggunakan baseplate custom yang dibentuk mengikuti profil dan kemiringan atap (genteng, spandek, zincalume, maupun asbes).',
        },
        {
          tag: 'Metode #3',
          title: 'High-Quality Weather Sealing',
          detail: 'Pengaplikasian silikon tahan cuaca di seluruh pertemuan plat dasar dan atap untuk menjamin instalasi bebas bocor jangka panjang.',
        },
      ],
    },
    customersSection: {
      title: 'Dipercaya Berbagai Perusahaan & Fasilitas Industri',
      subtitle: 'Sebagian mitra dan pelanggan yang telah menggunakan instalasi ventilasi atap Venturox:',
    },
    contactSection: {
      title: 'Konsultasi Kebutuhan Proyek & Pemesanan',
      headOfficeLabel: 'Kantor Pusat (Jakarta)',
      workshopLabel: 'Workshop & Produksi (Bandung)',
      ctaButton: 'Hubungi Tim Teknis Venturox via WhatsApp',
    },
  },

  en: {
    seo: {
      title: 'Venturox Roof Air Ventilator — Technical Specs V18"–V36" & Installation Guide',
      description:
        'Direct manufacturer of Venturox Roof Turbine Ventilators for factories, warehouses, and homes. Zero electricity, 5-year leak-free warranty, available from V18" to V36".',
    },
    backToHome: '← Back to Main Profile',
    badge: 'Direct Manufacturer • End-to-End Production',
    headline: 'VENTUROX — Zero-Electricity Natural Roof Ventilation System',
    subheadline:
      'Continuous heat, humidity, and stale air extraction for factories, warehouses, workshops, and residences at factory-direct pricing.',
    originStory:
      'Backed by years of manufacturing roof ventilation systems for hundreds of industrial partners, Venturox controls production end-to-end—ensuring precision engineering, tropical weather durability, and competitive factory-direct value.',
    primaryCta: 'Consult Sizing & Quote (WhatsApp)',
    secondaryCta: 'View Technical Specs',
    highlights: [
      {
        title: '100% Zero Electricity Cost',
        detail: 'Driven purely by natural wind and indoor thermal air pressure—cutting cooling energy costs from day one.',
      },
      {
        title: '5-Year Leak-Free Warranty',
        detail: 'Equipped with an integrated Water Breaker plus a 5-year manufacturing/installation leak warranty and 1-year spare parts coverage.',
      },
      {
        title: 'Stainless Double Ball Bearings',
        detail: 'Industrial-grade permanently lubricated bearings (lubricated-for-life) ensure silent, maintenance-free rotation.',
      },
    ],
    howItWorks: {
      title: 'How Venturox Works in Warehouses & Buildings',
      description:
        'Trapped hot air rising beneath the roof pushes against the turbine blades, initiating continuous rotation to exhaust heat outdoors. Outdoor wind accelerates extraction, while indoor thermal pressure keeps the turbine spinning even on calm, windless days.',
      imageCaption: 'Natural ventilation cycle: fresh air enters through lower wall louvers while trapped heat is exhausted through the roof.',
    },
    specsSection: {
      title: 'V-Series Technical Specifications (V18" – V36")',
      subtitle: 'Built with 1 mm Aluminium Top Cup, 0.4/0.5 mm Aluminium Flipper Fans, 12 mm Assental Shaft, and Zincalume Transition Throat & Base Plate.',
      headers: {
        model: 'Model',
        diameter: 'Outer Diameter',
        base: 'Base Size',
        height: 'Total Height',
        plate: 'Base Plate',
        capacity: 'Exhaust Capacity',
      },
      componentsNote: 'Standard features: Double Flipper Fan (4/6 pcs), Stainless Steel Double Ball Bearing, & Water Breaker.',
    },
    installationSection: {
      title: 'Professional Installation Standards',
      subtitle: 'Tailored mounting methods engineered for maximum heat extraction and weatherproof roof integration.',
      steps: [
        {
          tag: 'Method #1',
          title: 'Ridge Mounting',
          detail: 'Installed along the highest roof peak (ridge) to capture and exhaust rising thermal heat at its peak concentration.',
        },
        {
          tag: 'Method #2',
          title: 'Slope Mounting',
          detail: 'Custom-fabricated base plates contoured to match the exact pitch and profile of metal, tile, or corrugated roofs.',
        },
        {
          tag: 'Method #3',
          title: 'High-Quality Weather Sealing',
          detail: 'Sealed with industrial weather-resistant silicone around all flashing joints for guaranteed long-term leak protection.',
        },
      ],
    },
    customersSection: {
      title: 'Trusted by Industrial & Commercial Facilities',
      subtitle: 'Selected companies and facilities equipped with Venturox roof ventilation:',
    },
    contactSection: {
      title: 'Project Sizing Consultation & Orders',
      headOfficeLabel: 'Head Office (Jakarta)',
      workshopLabel: 'Manufacturing Workshop (Bandung)',
      ctaButton: 'Chat with Venturox Technical Team on WhatsApp',
    },
  },

  zh: {
    seo: {
      title: 'Venturox 屋顶无动力涡轮通风器 — V18"–V36" 技术参数与安装指南',
      description:
        'Venturox 屋顶涡轮通风器源头制造商，适用于厂房、仓库、车间及住宅。100% 零电费运行，5 年防漏水保修，提供 V18" 至 V36" 多种规格。',
    },
    backToHome: '← 返回个人主页',
    badge: '源头工厂直供 • 全产业链品控',
    headline: 'VENTUROX —— 零电费屋顶自然通风排热系统',
    subheadline:
      '专为厂房、仓库、汽修车间及住宅打造的全天候排热除湿方案，源头工厂直供，兼具耐用性与高性价比。',
    originStory:
      '凭借多年为数百家工业客户制造屋顶通风系统的经验，Venturox 实现了从原材料加工到成品出厂的全流程自主管控，确保部件高精度、适应热带气候且具备工厂一手价格优势。',
    primaryCta: '咨询选型与报价（WhatsApp）',
    secondaryCta: '查看技术参数表',
    highlights: [
      {
        title: '100% 零电费运行',
        detail: '完全依靠自然风力与室内外热压差自动旋转，安装首日即可降低厂房闷热感与空调能耗。',
      },
      {
        title: '5 年防漏水品质保证',
        detail: '内置专属挡水结构（Water Breaker），提供 5 年制造及安装防漏水保修 + 1 年核心配件保修。',
      },
      {
        title: '不锈钢双滚珠轴承',
        detail: '采用工业级永久润滑密封轴承（Lubricated-for-Life），运转顺滑静音，无需日常加油维护。',
      },
    ],
    howItWorks: {
      title: 'Venturox 在厂房与仓库中的工作原理',
      description:
        '聚集在屋顶下方的热空气与湿气向上推挤涡轮叶片，带动涡轮持续旋转并将热气排出室外。室外有风时风力加速抽排；即使在无风闷热天气，室内外温差产生的热压依然驱动涡轮稳定运转。',
      imageCaption: '自然对流循环示意：新鲜空气从低处百叶窗进入，闷热废气由屋顶涡轮持续抽出。',
    },
    specsSection: {
      title: 'V 系列技术规格参数（V18" – V36"）',
      subtitle: '全系采用 1mm 铝合金顶盖、0.4/0.5mm 铝合金双层叶片、12mm 实心主轴及镀铝锌（Zincalume）变径喉管与底座。',
      headers: {
        model: '型号',
        diameter: '外径尺寸',
        base: '喉管底座',
        height: '总高度',
        plate: '底板尺寸',
        capacity: '排风量',
      },
      componentsNote: '标准配置：双层导流叶片（4/6 片）、不锈钢双滚珠轴承及防雨挡水结构（Water Breaker）。',
    },
    installationSection: {
      title: '专业屋顶安装标准',
      subtitle: '根据不同建筑屋面结构定制安装工艺，兼顾最大排热效率与严密防水。',
      steps: [
        {
          tag: '工艺 #1',
          title: '屋脊安装（Ridge Mounting）',
          detail: '安装于建筑屋顶最高点（屋脊处），利用热空气上升原理实现最高效率的集中排热。',
        },
        {
          tag: '工艺 #2',
          title: '斜坡屋面安装（Slope Mounting）',
          detail: '根据彩钢瓦、镀铝锌板或瓦片屋面的实际坡度定制底座防雨板，确保水平垂直受力。',
        },
        {
          tag: '工艺 #3',
          title: '耐候级密封防水（Weather Sealing）',
          detail: '在底座与屋面搭接处全面施打耐候防水硅胶，配合挡水结构确保暴雨天气滴水不漏。',
        },
      ],
    },
    customersSection: {
      title: '众多工业与商业企业的共同选择',
      subtitle: '部分已安装 Venturox 屋顶通风系统的合作客户：',
    },
    contactSection: {
      title: '项目通风选型咨询与订购',
      headOfficeLabel: '雅加达总部（Head Office）',
      workshopLabel: '万隆生产基地（Workshop）',
      ctaButton: '通过 WhatsApp 联系 Venturox 技术团队',
    },
  },
};
```

---

### Langkah 3: Buat Halaman `src/pages/[lang]/venturox.astro`

Buat file baru `src/pages/[lang]/venturox.astro` dengan kode lengkap berikut:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import type { Lang } from '../../data/content';
import {
  VENTUROX_CONFIG,
  VENTUROX_CONTENT,
  VENTUROX_CUSTOMERS,
  VENTUROX_SPECS,
} from '../../data/venturox';

export function getStaticPaths() {
  return [
    { params: { lang: 'id' } },
    { params: { lang: 'en' } },
    { params: { lang: 'zh' } },
  ];
}

const { lang } = Astro.params as { lang: Lang };
const v = VENTUROX_CONTENT[lang];

const buildWaUrl = (customText?: string) => {
  const cleanPhone = VENTUROX_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  const defaultMsg =
    lang === 'id'
      ? 'Halo tim Venturox, saya ingin berkonsultasi mengenai ukuran dan harga Turbine Ventilator Atap.'
      : lang === 'en'
      ? 'Hi Venturox team, I would like to inquire about Roof Turbine Ventilator sizing and pricing.'
      : '您好 Venturox 团队，我想咨询屋顶涡轮通风器的尺寸选型与报价。';
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(customText || defaultMsg)}`;
};
---

<BaseLayout lang={lang} pageSlug="venturox" customSeo={v.seo}>
  <!-- BREADCRUMB KEMBALI -->
  <div class="mb-6">
    <a href={`/${lang}/#produk`} class="text-xs font-medium text-slate-500 transition hover:text-slate-900">
      {v.backToHome}
    </a>
  </div>

  <!-- 1. HERO PRODUK VENTUROX -->
  <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
    <span class="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
      {v.badge}
    </span>

    <h1 class="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
      {v.headline}
    </h1>

    <p class="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
      {v.subheadline}
    </p>

    <p class="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500">
      {v.originStory}
    </p>

    <div class="mt-7 flex flex-wrap items-center gap-3">
      <a
        href={buildWaUrl()}
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        {v.primaryCta} &rarr;
      </a>
      <a
        href="#spesifikasi"
        class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
      >
        {v.secondaryCta}
      </a>
    </div>

    <!-- 3 KEUNGGULAN UTAMA -->
    <div class="mt-10 grid gap-5 border-t border-slate-100 pt-8 md:grid-cols-3">
      {v.highlights.map((item) => (
        <div class="rounded-xl bg-slate-50 p-5">
          <h2 class="text-sm font-bold text-slate-900">{item.title}</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  </section>

  <!-- 2. CARA KERJA TURBIN VENTILATOR -->
  <section class="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
    <div class="grid items-center gap-8 lg:grid-cols-2">
      <div>
        <h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {v.howItWorks.title}
        </h2>
        <p class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          {v.howItWorks.description}
        </p>
      </div>

      <figure class="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        <img
          src={VENTUROX_CONFIG.diagramImage}
          alt={v.howItWorks.title}
          loading="lazy"
          class="h-auto w-full object-cover"
        />
        <figcaption class="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
          {v.howItWorks.imageCaption}
        </figcaption>
      </figure>
    </div>
  </section>

  <!-- 3. TABEL SPESIFIKASI TEKNIS V18" - V36" -->
  <section id="spesifikasi" class="mt-12 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
    <h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {v.specsSection.title}
    </h2>
    <p class="mt-2 text-sm leading-relaxed text-slate-600">
      {v.specsSection.subtitle}
    </p>

    <div class="mt-6 overflow-x-auto rounded-xl border border-slate-200">
      <table class="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-700">
          <tr>
            <th class="px-4 py-3.5">{v.specsSection.headers.model}</th>
            <th class="px-4 py-3.5">{v.specsSection.headers.diameter}</th>
            <th class="px-4 py-3.5">{v.specsSection.headers.base}</th>
            <th class="px-4 py-3.5">{v.specsSection.headers.height}</th>
            <th class="px-4 py-3.5">{v.specsSection.headers.plate}</th>
            <th class="px-4 py-3.5">{v.specsSection.headers.capacity}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 bg-white text-slate-700">
          {VENTUROX_SPECS.map((spec) => (
            <tr class="hover:bg-slate-50/70">
              <td class="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-900">{spec.model}</td>
              <td class="whitespace-nowrap px-4 py-3.5">{spec.outerDiameterCm}</td>
              <td class="whitespace-nowrap px-4 py-3.5">{spec.baseDimensionCm}</td>
              <td class="whitespace-nowrap px-4 py-3.5">{spec.totalHeightCm}</td>
              <td class="whitespace-nowrap px-4 py-3.5">{spec.basePlateCm}</td>
              <td class="whitespace-nowrap px-4 py-3.5 font-medium text-slate-900">{spec.suctionCapacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p class="mt-4 text-xs text-slate-500">
      {v.specsSection.componentsNote}
    </p>
  </section>

  <!-- 4. PANDUAN INSTALASI PROFESIONAL -->
  <section class="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
    <h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {v.installationSection.title}
    </h2>
    <p class="mt-2 text-sm text-slate-600">
      {v.installationSection.subtitle}
    </p>

    <div class="mt-6 grid gap-6 md:grid-cols-3">
      {v.installationSection.steps.map((step) => (
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-500">
            {step.tag}
          </span>
          <h3 class="mt-1.5 text-base font-semibold text-slate-900">
            {step.title}
          </h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {step.detail}
          </p>
        </div>
      ))}
    </div>
  </section>

  <!-- 5. DAFTAR PELANGGAN & LOKASI WORKSHOP -->
  <section class="mt-12 grid gap-6 lg:grid-cols-5">
    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
      <h2 class="text-lg font-bold text-slate-900 sm:text-xl">
        {v.customersSection.title}
      </h2>
      <p class="mt-1.5 text-xs text-slate-600 sm:text-sm">
        {v.customersSection.subtitle}
      </p>

      <div class="mt-5 flex flex-wrap gap-2">
        {VENTUROX_CUSTOMERS.map((customer) => (
          <span class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            {customer}
          </span>
        ))}
      </div>
    </div>

    <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
      <div>
        <h2 class="text-lg font-bold text-slate-900">
          {v.contactSection.title}
        </h2>

        <div class="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
          <div>
            <p class="font-semibold text-slate-900">{v.contactSection.headOfficeLabel}</p>
            <p>{VENTUROX_CONFIG.headOffice}</p>
          </div>
          <div>
            <p class="font-semibold text-slate-900">{v.contactSection.workshopLabel}</p>
            <p>{VENTUROX_CONFIG.workshop}</p>
          </div>
          <div class="pt-1">
            <p>Email: <a href={`mailto:${VENTUROX_CONFIG.email}`} class="underline">{VENTUROX_CONFIG.email}</a></p>
            <p>Instagram: <a href={VENTUROX_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" class="underline">{VENTUROX_CONFIG.instagram}</a></p>
          </div>
        </div>
      </div>

      <div class="mt-6">
        <a
          href={buildWaUrl()}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-center text-xs font-medium text-white transition hover:bg-slate-800"
        >
          {v.contactSection.ctaButton} &rarr;
        </a>
      </div>
    </div>
  </section>
</BaseLayout>
```

---

### Langkah 4: Hubungkan Kartu Produk di Halaman Utama (`content.ts` & `PortfolioPage.astro`)

1. Pada `src/data/content.ts`, tambahkan properti opsional `detailUrl?: string` dan `detailLabel?: string` pada `interface ProductItem`, lalu isi untuk produk pertama (`Turbin Ventilator Atap`) dengan:
   * **ID:** `detailLabel: 'Lihat Spesifikasi & Ukuran'`, `detailUrl: '/id/venturox/'`
   * **EN:** `detailLabel: 'View Specs & Sizes'`, `detailUrl: '/en/venturox/'`
   * **ZH:** `detailLabel: '查看技术规格与尺寸'`, `detailUrl: '/zh/venturox/'`
2. Pada `src/components/PortfolioPage.astro`, tampilkan tombol `product.detailUrl` tepat di atas tombol `storeUrl` dan `waMessage`:

```astro
{product.detailUrl && (
  <a
    href={product.detailUrl}
    class="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-center text-xs font-medium text-white transition hover:bg-slate-800"
  >
    {product.detailLabel || 'Lihat Detail'} &rarr;
  </a>
)}
```

---

## 4. Checklist Aset Gambar & Verifikasi Akhir (QA)

- [ ] **Siapkan Aset Gambar di `public/venturox/`:**
  - `public/venturox/cara-kerja-gudang.webp` (Ilustrasi diagram sirkulasi udara gudang dari halaman 4 PDF).
  - `public/venturox/proyek-1.webp`, `proyek-2.webp`, `proyek-3.webp` (Foto dokumentasi pemasangan proyek dari halaman 13–15 PDF).
- [ ] **Verifikasi Koreksi Angka:** Pastikan ukuran plat dasar pada tabel adalah **`100 x 86 cm`** (V18") dan **`106 x 86 cm`** (V24").
- [ ] **Uji Pengalih Bahasa Lintas Halaman:** Di halaman `/id/venturox/`, klik `EN` dan `中文` untuk memastikan halaman tetap berada di `/en/venturox/` dan `/zh/venturox/`.
- [ ] **Uji Responsivitas Tabel:** Buka `/id/venturox/` di layar HP (`375px`) dan pastikan tabel spesifikasi bisa digeser horizontal tanpa memotong layout halaman.