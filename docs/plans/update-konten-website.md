# **Panduan Teknis Pembaruan Konten & Tampilan**

## **Untuk Junior Developer atau Model AI Ringan/Murah**

* **Target Proyek:** Website Portofolio, CV & Etalase Terpadu (Astro \+ Tailwind CSS)  
* **Pemilik Profil:** Julius Tanuwijaya  
* **Tujuan Tugas:** Memperbarui data placeholder menjadi profil asli Julius Tanuwijaya (3 bahasa: ID, EN, 中文), menambahkan bagian **Perspektif Investasi**, serta menambahkan **Panduan Pembeli (SEO & Edukasi)** pada bagian Katalog Produk.

## **1\. Aturan Ketat (WAJIB DIPATUHI)**

1. **Jangan Mengubah Arsitektur:** Tetap gunakan pendekatan statis tanpa database dan tanpa server backend.  
2. **Jangan Menambah Fitur Baru di Luar Spesifikasi:** Dilarang menambahkan keranjang belanja, sistem pembayaran, formulir login, atau animasi berat.  
3. **Pertahankan Gaya Desain Minimalis & Profesional:** Gunakan palet warna bawaan (bg-slate-50, bg-white, text-slate-900, border-slate-200) dengan jarak antar-bagian yang lega.  
4. **Pastikan 3 Bahasa Tetap Sinkron:** Setiap perubahan pada content.ts harus memiliki struktur key yang sama persis untuk id, en, dan zh.  
5. **Lindungi Link Eksternal:** Semua tombol menuju LinkedIn, WhatsApp, dan Toko Online wajib memiliki atribut target="\_blank" rel="noopener noreferrer".

## **2\. Daftar File yang Perlu Diubah**

Hanya ada **3 file** yang perlu disentuh pada pembaruan ini:

1. src/data/content.ts ![][image1] Mengisi data asli Julius Tanuwijaya, narasi investasi, dan katalog produk \+ panduan pembeli dalam 3 bahasa.  
2. src/layouts/BaseLayout.astro ![][image1] Menambahkan tautan menu navigasi **Investasi** (\#investasi) di bilah atas.  
3. src/components/PortfolioPage.astro ![][image1] Merender bagian baru **Perspektif Investasi** dan blok **Panduan Singkat Sebelum Membeli** di bawah katalog produk.

## **3\. Instruksi Langkah demi Langkah**

### **Langkah 1: Perbarui src/data/content.ts**

Ganti seluruh isi file src/data/content.ts dengan kode berikut:

```
export type Lang = 'id' | 'en' | 'zh';

export interface ServiceItem {
  title: string;
  description: string;
  waMessage: string;
}

export interface ProductItem {
  name: string;
  description: string;
  image: string;
  storeLabel?: string;
  storeUrl?: string;
  waMessage?: string;
}

export interface GuideItem {
  title: string;
  detail: string;
}

export interface SiteContent {
  langLabel: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  nav: {
    profile: string;
    services: string;
    investment: string;
    products: string;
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
    waButtonLabel: string;
    items: ServiceItem[];
  };
  investmentSection: {
    title: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  productsSection: {
    title: string;
    subtitle: string;
    waButtonLabel: string;
    items: ProductItem[];
    guideTitle: string;
    guides: GuideItem[];
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const GLOBAL_CONFIG = {
  ownerName: 'Julius Tanuwijaya',
  profileImage: '/profile.webp',
  linkedinUrl: 'https://www.linkedin.com/in/julius-tanuwijaya',
  email: 'juliustanuwijaya.indonesian@gmail.com',
  whatsappNumber: '6287782238049',
  onlineStoreUrl: 'https://shopee.co.id', // TODO: Ganti dengan URL SamYong Store
};

export const CONTENT: Record<Lang, SiteContent> = {
  id: {
    langLabel: 'ID',
    seo: {
      title: 'Julius Tanuwijaya — AI Infrastructure Engineer, E-Commerce Operator & Investor',
      description:
        'Profil profesional Julius Tanuwijaya: rekayasa infrastruktur AI & server enterprise, otomasi operasional e-commerce, perspektif investasi IHSG, serta katalog turbin ventilator atap dan perkakas industri.',
      ogImage: '/og-cover.jpg',
    },
    nav: {
      profile: 'Profil',
      services: 'Keahlian',
      investment: 'Investasi',
      products: 'Produk',
    },
    hero: {
      badge: 'Profil & Latar Belakang',
      headline: 'Julius Tanuwijaya — AI Solution Engineer, Operator E-Commerce & Investor Pasar Modal.',
      summary:
        'Sehari-hari saya bekerja di persimpangan antara infrastruktur teknologi dan operasional bisnis. Di PT Epsindo Prima Solusi, saya merancang arsitektur server, storage, dan klaster GPU enterprise agar sesuai dengan kebutuhan teknis maupun anggaran klien. Di luar pekerjaan korporat, saya membangun SamYong Store dengan pendekatan otomasi alur kerja, memasok perlengkapan industri, serta melakukan riset fundamental pada ekonomi makro dan pasar saham Indonesia (IHSG).',
      linkedinCta: 'Lihat Profil Lengkap di LinkedIn',
      emailCta: 'Hubungi via Email',
    },
    servicesSection: {
      title: 'Keahlian & Layanan',
      subtitle: 'Pengalaman praktis dalam perencanaan infrastruktur IT, otomasi operasional, dan pengembangan sistem.',
      waButtonLabel: 'Diskusi via WhatsApp',
      items: [
        {
          title: 'Perencanaan & Sizing Infrastruktur AI Enterprise',
          description:
            'Penyusunan spesifikasi teknis dan Bill of Materials (BOM) untuk server, storage, jaringan, serta komputasi GPU (NVIDIA DGX, HPE, Dell) agar selaras dengan beban kerja dan anggaran.',
          waMessage: 'Halo Julius, saya ingin berdiskusi mengenai perencanaan infrastruktur server / AI.',
        },
        {
          title: 'Otomasi Alur Kerja & Operasional E-Commerce',
          description:
            'Pengelolaan toko multi-platform (Shopee, Tokopedia, TikTok Shop, Lazada) yang terintegrasi dengan otomasi pesanan (n8n, Desty) serta evaluasi margin berbasis data.',
          waMessage: 'Halo Julius, saya tertarik berdiskusi seputar otomasi operasional e-commerce.',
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
        { label: 'Pertumbuhan Portofolio', value: '+230%+ (Didukung Saham Multibagger)' },
      ],
    },
    productsSection: {
      title: 'Katalog Produk Industri',
      subtitle: 'Perlengkapan sirkulasi udara bangunan dan perkakas kerja dengan panduan pemilihan spesifikasi yang jelas.',
      waButtonLabel: 'Konsultasi via WhatsApp',
      items: [
        {
          name: 'Turbin Ventilator Atap (Roof Turbine Ventilator)',
          description:
            'Solusi sirkulasi udara otomatis untuk atap rumah, gudang, bengkel, maupun ruang produksi tanpa konsumsi listrik 24 jam. Bekerja memanfaatkan angin alami dan tekanan udara panas ruangan untuk mengurangi hawa pengap dan kelembapan.',
          image: '/products/turbin-ventilator.webp',
          storeLabel: 'Cek Ukuran di Toko Online',
          storeUrl: 'https://shopee.co.id',
          waMessage: 'Halo Julius, saya ingin konsultasi ukuran Turbin Ventilator Atap untuk ruangan saya.',
        },
        {
          name: 'Perkakas Teknik & Industri (Workshop Tools)',
          description:
            'Pilihan perkakas tangan dan perlengkapan kerja untuk kebutuhan bengkel, teknisi lapangan, maupun perawatan mandiri di rumah. Dipilih berdasarkan ketahanan material, presisi ukuran, dan kenyamanan pakai.',
          image: '/products/perkakas-tools.webp',
          storeLabel: 'Lihat Katalog di Toko Online',
          storeUrl: 'https://shopee.co.id',
          waMessage: 'Halo Julius, saya ingin menanyakan spesifikasi perkakas / tools yang tersedia.',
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
      tagline: 'AI Infrastructure, E-Commerce Operations, Equity Research & Industrial Supply',
      rights: '© 2026 Julius Tanuwijaya. Seluruh hak dilindungi.',
    },
  },

  en: {
    langLabel: 'EN',
    seo: {
      title: 'Julius Tanuwijaya — AI Infrastructure Engineer, E-Commerce Operator & Investor',
      description:
        'Official profile of Julius Tanuwijaya: enterprise AI & server infrastructure sizing, omnichannel e-commerce automation, IDX/IHSG investment perspective, and industrial hardware catalog.',
      ogImage: '/og-cover.jpg',
    },
    nav: {
      profile: 'Profile',
      services: 'Capabilities',
      investment: 'Investing',
      products: 'Products',
    },
    hero: {
      badge: 'Profile & Background',
      headline: 'Julius Tanuwijaya — AI Solution Engineer, E-Commerce Operator & Equity Investor.',
      summary:
        'My work sits at the intersection of enterprise IT infrastructure and practical business operations. At PT Epsindo Prima Solusi, I design server, storage, and GPU cluster architectures tailored to technical workloads and commercial budgets. Outside corporate engineering, I run SamYong Store using workflow automation, supply industrial hardware, and research macroeconomics alongside Indonesian public equities (IDX/IHSG).',
      linkedinCta: 'View Full Profile on LinkedIn',
      emailCta: 'Send an Email',
    },
    servicesSection: {
      title: 'Capabilities & Services',
      subtitle: 'Hands-on experience across enterprise infrastructure planning, e-commerce automation, and software systems.',
      waButtonLabel: 'Chat on WhatsApp',
      items: [
        {
          title: 'Enterprise AI Infrastructure Sizing & Proposals',
          description:
            'Technical architecture and Bill of Materials (BOM) preparation for enterprise servers, storage, networking, and GPU systems (NVIDIA DGX, HPE, Dell)—translating workload requirements into cost-effective solutions.',
          waMessage: 'Hi Julius, I would like to discuss enterprise server / AI infrastructure planning.',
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
        { label: 'Portfolio Growth', value: '+230%+ (Driven by Multibagger Holdings)' },
      ],
    },
    productsSection: {
      title: 'Industrial Product Catalog',
      subtitle: 'Zero-electricity roof ventilation and workshop hardware backed by practical sizing and specification guidance.',
      waButtonLabel: 'Consult on WhatsApp',
      items: [
        {
          name: 'Roof Turbine Ventilator',
          description:
            'Passive, zero-electricity roof ventilation for homes, warehouses, workshops, and production facilities. Driven by natural wind and indoor thermal pressure to exhaust trapped heat and humidity continuously.',
          image: '/products/turbin-ventilator.webp',
          storeLabel: 'Check Sizes on Online Store',
          storeUrl: 'https://shopee.co.id',
          waMessage: 'Hi Julius, I would like advice on sizing a Roof Turbine Ventilator for my building.',
        },
        {
          name: 'Workshop & Industrial Hand Tools',
          description:
            'Reliable hand tools and hardware built for automotive workshops, field technicians, and serious home maintenance—selected for material durability, dimensional accuracy, and long-term usability.',
          image: '/products/perkakas-tools.webp',
          storeLabel: 'Browse Store Catalog',
          storeUrl: 'https://shopee.co.id',
          waMessage: 'Hi Julius, I would like to ask about available industrial and workshop tools.',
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
      tagline: 'AI Infrastructure, E-Commerce Operations, Equity Research & Industrial Supply',
      rights: '© 2026 Julius Tanuwijaya. All rights reserved.',
    },
  },

  zh: {
    langLabel: '中文',
    seo: {
      title: 'Julius Tanuwijaya — AI 基础设施工程师、全渠道电商运营者与股票投资者',
      description:
        'Julius Tanuwijaya 个人主页：企业级 AI 服务器与算力架构规划、全渠道电商自动化运营、印尼股市（IHSG）投资观察，以及屋顶无动力涡轮通风器与工业五金工具目录。',
      ogImage: '/og-cover.jpg',
    },
    nav: {
      profile: '简介',
      services: '能力与服务',
      investment: '投资视角',
      products: '产品目录',
    },
    hero: {
      badge: '个人简介与背景',
      headline: 'Julius Tanuwijaya —— AI 解决方案工程师、全渠道电商运营者与股票投资者。',
      summary:
        '我的日常工作专注于企业级 IT 基础设施与实际商业运营的结合。目前在 PT Epsindo Prima Solusi 担任 AI 解决方案工程师，负责为企业客户规划服务器、存储及 GPU 算力集群方案，平衡技术性能与预算成本。在企业工作之外，我通过工作流自动化运营 SamYong Store 电商业务，供应工业五金与通风设备，并以长期价值投资者的视角持续研究全球宏观经济与印尼股票市场（IHSG）。',
      linkedinCta: '前往领英（LinkedIn）查看完整履历',
      emailCta: '发送电子邮件',
    },
    servicesSection: {
      title: '专业能力与服务',
      subtitle: '涵盖企业级算力基础设施规划、电商自动化运营与软件系统开发的实战经验。',
      waButtonLabel: '通过 WhatsApp 沟通',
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
        { label: '组合表现', value: '+230%+ 累计增长（多只翻倍股驱动）' },
      ],
    },
    productsSection: {
      title: '工业产品目录',
      subtitle: '专注建筑自然通风设备与耐用五金工具，提供清晰的规格选型指导。',
      waButtonLabel: '通过 WhatsApp 咨询',
      items: [
        {
          name: '屋顶无动力涡轮通风器（Roof Turbine Ventilator）',
          description:
            '适用于厂房、仓库、汽修车间及住宅屋顶的全天候无动力通风设备。依靠自然风力与室内外温差热压自动旋转，无需消耗任何电力即可持续排出闷热空气与湿气。',
          image: '/products/turbin-ventilator.webp',
          storeLabel: '前往线上店铺查看规格',
          storeUrl: 'https://shopee.co.id',
          waMessage: '您好 Julius，我想咨询厂房或屋顶安装无动力涡轮通风器的尺寸选型。',
        },
        {
          name: '工业与维修五金工具（Workshop & Industrial Tools）',
          description:
            '面向维修车间、现场工程师及家庭深度维护的手动工具与五金配件。严选高强度材质与精准公差，确保长期高负荷使用下的耐用性与安全性。',
          image: '/products/perkakas-tools.webp',
          storeLabel: '浏览线上店铺目录',
          storeUrl: 'https://shopee.co.id',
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
      tagline: 'AI 基础设施 · 全渠道电商运营 · 股票研究 · 工业五金供应',
      rights: '© 2026 Julius Tanuwijaya。保留所有权利。',
    },
  },
};
```

### **Langkah 2: Tambahkan Link Navigasi di src/layouts/BaseLayout.astro**

Cari bagian \<nav ...\> di src/layouts/BaseLayout.astro dan tambahkan link \#investasi agar urutan menu sesuai dengan halaman:

```
<nav class="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
  <a href="#profil" class="transition hover:text-slate-900">{t.nav.profile}</a>
  <a href="#jasa" class="transition hover:text-slate-900">{t.nav.services}</a>
  <a href="#investasi" class="transition hover:text-slate-900">{t.nav.investment}</a>
  <a href="#produk" class="transition hover:text-slate-900">{t.nav.products}</a>
</nav>
```

### **Langkah 3: Perbarui src/components/PortfolioPage.astro**

Ganti seluruh isi src/components/PortfolioPage.astro dengan kode berikut agar bagian **Perspektif Investasi** dan **Panduan Singkat Sebelum Membeli** tampil rapi:

```
---
import { CONTENT, GLOBAL_CONFIG, type Lang } from '../data/content';

interface Props {
  lang: Lang;
}

const { lang } = Astro.props;
const t = CONTENT[lang];

const buildWaUrl = (message: string) => {
  const cleanPhone = GLOBAL_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};
---

<!-- 1. BAGIAN PROFIL & CV (HERO SECTION) -->
<section id="profil" class="scroll-mt-24 pb-16 sm:pb-20">
  <div class="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
    <img
      src={GLOBAL_CONFIG.profileImage}
      alt={GLOBAL_CONFIG.ownerName}
      width="128"
      height="128"
      class="h-28 w-28 rounded-2xl border border-slate-200 bg-slate-200 object-cover shadow-sm sm:h-32 sm:w-32"
    />

    <div class="max-w-2xl">
      <span class="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
        {t.hero.badge}
      </span>
      <h1 class="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {t.hero.headline}
      </h1>
      <p class="mt-4 text-base leading-relaxed text-slate-600">
        {t.hero.summary}
      </p>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={GLOBAL_CONFIG.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          {t.hero.linkedinCta} &rarr;
        </a>
        <a
          href={`mailto:${GLOBAL_CONFIG.email}`}
          class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          {t.hero.emailCta}
        </a>
      </div>
    </div>
  </div>
</section>

<hr class="border-slate-200" />

<!-- 2. BAGIAN KEAHLIAN & LAYANAN -->
<section id="jasa" class="scroll-mt-24 py-16 sm:py-20">
  <div class="mb-8">
    <h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {t.servicesSection.title}
    </h2>
    <p class="mt-1.5 text-sm text-slate-600">{t.servicesSection.subtitle}</p>
  </div>

  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {t.servicesSection.items.map((service) => (
      <article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300">
        <div>
          <h3 class="text-base font-semibold text-slate-900">{service.title}</h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-600">
            {service.description}
          </p>
        </div>

        <div class="mt-6 pt-2">
          <a
            href={buildWaUrl(service.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center text-sm font-semibold text-slate-900 hover:underline"
          >
            {t.servicesSection.waButtonLabel} &rarr;
          </a>
        </div>
      </article>
    ))}
  </div>
</section>

<hr class="border-slate-200" />

<!-- 3. BAGIAN PERSPEKTIF INVESTASI -->
<section id="investasi" class="scroll-mt-24 py-16 sm:py-20">
  <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
    <h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {t.investmentSection.title}
    </h2>

    <div class="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
      {t.investmentSection.paragraphs.map((paragraph) => (
        <p>{paragraph}</p>
      ))}
    </div>

    <div class="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
      {t.investmentSection.highlights.map((item) => (
        <div class="rounded-xl bg-slate-50 p-4">
          <p class="text-xs font-medium uppercase tracking-wider text-slate-500">
            {item.label}
          </p>
          <p class="mt-1 text-sm font-semibold text-slate-900">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

<hr class="border-slate-200" />

<!-- 4. BAGIAN KATALOG PRODUK INDUSTRI & PANDUAN PEMBELI -->
<section id="produk" class="scroll-mt-24 pt-16 sm:pt-20">
  <div class="mb-8">
    <h2 class="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {t.productsSection.title}
    </h2>
    <p class="mt-1.5 text-sm text-slate-600">{t.productsSection.subtitle}</p>
  </div>

  <div class="grid gap-6 sm:grid-cols-2">
    {t.productsSection.items.map((product) => (
      <article class="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300">
        <div>
          <div class="aspect-[4/3] w-full overflow-hidden bg-slate-100">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              class="h-full w-full object-cover"
            />
          </div>

          <div class="p-6">
            <h3 class="text-lg font-semibold text-slate-900">{product.name}</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-2.5 px-6 pb-6 sm:flex-row">
          {product.storeUrl && (
            <a
              href={product.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex flex-1 items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-center text-xs font-medium text-white transition hover:bg-slate-800"
            >
              {product.storeLabel || 'Beli di Toko Online'} &rarr;
            </a>
          )}

          {product.waMessage && (
            <a
              href={buildWaUrl(product.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-center text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              {t.productsSection.waButtonLabel}
            </a>
          )}
        </div>
      </article>
    ))}
  </div>

  <!-- BLOK EDUKASI PEMBELI & SEO -->
  <div class="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <h3 class="text-base font-bold text-slate-900 sm:text-lg">
      {t.productsSection.guideTitle}
    </h3>

    <div class="mt-5 grid gap-6 md:grid-cols-3">
      {t.productsSection.guides.map((guide) => (
        <div class="border-l-2 border-slate-900 pl-4">
          <h4 class="text-sm font-semibold text-slate-900">{guide.title}</h4>
          <p class="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {guide.detail}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
```

## **4\. Checklist Aset Gambar & Verifikasi Akhir (QA)**

Sebelum melakukan *deploy* ke Cloudflare Pages / Vercel, pastikan hal berikut telah terpenuhi:

* \[ \] **Aset Gambar Siap:**  
  * public/profile.webp (Foto profil Julius Tanuwijaya, rasio 1:1).  
  * public/og-cover.jpg (Gambar pratinjau link saat dibagikan, ukuran 1200x630 px).  
  * public/products/turbin-ventilator.webp (Foto produk turbin ventilator atap, rasio 4:3).  
  * public/products/perkakas-tools.webp (Foto produk perkakas industri, rasio 4:3).  
* \[ \] **Uji Pengalih Bahasa:** Klik tombol ID, EN, dan 中文 di pojok kanan atas dan pastikan seluruh bagian (Profil, Keahlian, Investasi, Produk, dan Panduan Pembeli) berubah tanpa ada teks yang kosong atau error TypeScript.  
* \[ \] **Uji Tautan Eksternal:** Klik tombol LinkedIn, Email, WhatsApp pada setiap kartu, serta tombol Toko Online untuk memastikan semuanya membuka tujuan yang benar di tab baru.  
* \[ \] **Uji Tampilan Mobile:** Buka browser mode HP (375px) untuk memastikan grid kartu investasi (3 kolom ![][image1] 1 kolom) dan kartu panduan pembeli (3 kolom ![][image1] 1 kolom) tersusun rapi tanpa terpotong ke samping.

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAVCAYAAACpF6WWAAABK0lEQVR4Xo1VMQ7CMAykoD6AASSWOFU7M5CNmQcgMTLxC/gDn2BkKgsTn+AlvAG3TRsndpqeFMW9s89OWqmzbOYgxzZqt4zzFDYnyfmIiVEjOwUbl05KEZvaS6RJCQjdA6uJ8ZSOqcRRnYk2ZnwPKwglAVLXFVMFvqF0oY+iKCE9XQcF6qUULEPeL4rdBeWJjKYHrfXVMRZ9jmDF4HJcBAB3BbBPGNCJUi+hxaLQ+okT34wxOTssCg/s/JGXErhu4aRf3H9YfyF2Plw3fo8hqqpaoWFdluV6OJl3p2mPATZnjid4o+lGLGIcbcDijkCzE66zEykygWsxPjooqI3Z5e0D7S6BScK4zVboYhs2ZrUdhCSayYjwiRAud7xlDyePfMsxU7kg9nfwm/0BLFch0BDO6LcAAAAASUVORK5CYII=>