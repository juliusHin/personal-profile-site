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
      title: 'Julius Tanuwijaya — AI, Investasi & Wirausaha',
      description:
        'Situs resmi Julius Tanuwijaya: solusi kecerdasan artifisial, analitik investasi berbasis data, dan kewirausahaan. Terhubung langsung via LinkedIn, WhatsApp, atau email.',
      ogImage: '/og-cover.jpg',
    },
    nav: { profile: 'Profil', services: 'Jasa & Karya', products: 'Produk' },
    hero: {
      badge: 'AI · INVESTASI · WIRAUSAHA',
      headline: 'Membangun solusi AI dan mengelola investasi dengan data.',
      summary:
        'Saya Julius Tanuwijaya — menghabiskan waktu di persimpangan tiga dunia: membangun solusi kecerdasan artifisial, membaca pasar lewat data, dan menjalankan usaha. Bagi saya, keputusan terbaik lahir dari data yang tepat, bukan dari asumsi.',
      linkedinCta: 'Lihat Profil LinkedIn',
      emailCta: 'Kirim Email',
    },
    servicesSection: {
      title: 'Jasa & Portofolio',
      subtitle: 'Tiga ranah yang saya kerjakan langsung — satu klik untuk mendiskusikan.',
      cta: 'Diskusikan via WhatsApp',
      items: [
        {
          title: 'Konsultasi & Pengembangan Solusi AI',
          description:
            'Perancangan dan implementasi kecerdasan artifisial untuk kebutuhan bisnis: dari analisis data, otomasi proses, hingga integrasi model.',
          waMessage:
            'Halo Julius, saya ingin mendiskusikan layanan Konsultasi & Pengembangan Solusi AI.',
        },
        {
          title: 'Analitik Investasi Berbasis Data',
          description:
            'Evaluasi peluang investasi dengan pendekatan kuantitatif dan riset data yang disiplin.',
          waMessage:
            'Halo Julius, saya ingin mendiskusikan layanan Analitik Investasi Berbasis Data.',
        },
        {
          title: 'Pendampingan Digitalisasi Usaha',
          description:
            'Pendampingan usaha kecil menengah dalam adopsi teknologi dan transformasi proses digital.',
          waMessage:
            'Halo Julius, saya ingin mendiskusikan layanan Pendampingan Digitalisasi Usaha.',
        },
      ],
    },
    productsSection: {
      title: 'Produk',
      subtitle: 'Etalase produk pilihan — tanyakan langsung untuk detail terbaru.',
      waLabel: 'Pesan via WhatsApp',
      items: [
        {
          name: 'Produk 01',
          description: 'Detail produk menyusul — tanyakan langsung via WhatsApp.',
          image: '/products/produk-a.svg',
          waMessage: 'Halo Julius, saya ingin bertanya tentang Produk 01.',
        },
        {
          name: 'Produk 02',
          description: 'Detail produk menyusul — tanyakan langsung via WhatsApp.',
          image: '/products/produk-b.svg',
          waMessage: 'Halo Julius, saya ingin bertanya tentang Produk 02.',
        },
      ],
    },
    footer: {
      summary: 'Situs satu pintu untuk profil, layanan, dan produk.',
      rights: '© 2026 Julius Tanuwijaya · Tangerang, ID',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: 'Email',
      store: 'Toko Online',
    },
  },
  en: {
    seo: {
      title: 'Julius Tanuwijaya — AI, Investing & Entrepreneurship',
      description:
        'The official site of Julius Tanuwijaya: AI solutions, data-driven investment analytics, and entrepreneurship. Reach out directly via LinkedIn, WhatsApp, or email.',
      ogImage: '/og-cover.jpg',
    },
    nav: { profile: 'Profile', services: 'Services & Work', products: 'Products' },
    hero: {
      badge: 'AI · INVESTING · ENTREPRENEURSHIP',
      headline: 'Building AI solutions and managing investments with data.',
      summary:
        'I am Julius Tanuwijaya — working at the intersection of three worlds: building artificial intelligence solutions, reading markets through data, and running a business. I believe the best decisions come from the right data, not assumptions.',
      linkedinCta: 'View LinkedIn Profile',
      emailCta: 'Send Email',
    },
    servicesSection: {
      title: 'Services & Portfolio',
      subtitle: 'Three fields I work in directly — one click to discuss.',
      cta: 'Discuss via WhatsApp',
      items: [
        {
          title: 'AI Solution Consulting & Development',
          description:
            'Designing and implementing artificial intelligence for business needs: from data analysis and process automation to model integration.',
          waMessage:
            'Hello Julius, I would like to discuss the AI Solution Consulting & Development service.',
        },
        {
          title: 'Data-Driven Investment Analytics',
          description:
            'Evaluating investment opportunities with a quantitative approach and disciplined data research.',
          waMessage:
            'Hello Julius, I would like to discuss the Data-Driven Investment Analytics service.',
        },
        {
          title: 'Digitalization Coaching for Businesses',
          description:
            'Coaching small and medium businesses in technology adoption and digital process transformation.',
          waMessage:
            'Hello Julius, I would like to discuss the Digitalization Coaching for Businesses service.',
        },
      ],
    },
    productsSection: {
      title: 'Products',
      subtitle: 'A curated product showcase — ask directly for the latest details.',
      waLabel: 'Order via WhatsApp',
      items: [
        {
          name: 'Product 01',
          description: 'Product details coming soon — ask directly via WhatsApp.',
          image: '/products/produk-a.svg',
          waMessage: 'Hello Julius, I would like to ask about Product 01.',
        },
        {
          name: 'Product 02',
          description: 'Product details coming soon — ask directly via WhatsApp.',
          image: '/products/produk-b.svg',
          waMessage: 'Hello Julius, I would like to ask about Product 02.',
        },
      ],
    },
    footer: {
      summary: 'One hub for profile, services, and products.',
      rights: '© 2026 Julius Tanuwijaya · Tangerang, ID',
      linkedin: 'LinkedIn',
      whatsapp: 'WhatsApp',
      email: 'Email',
      store: 'Online Store',
    },
  },
  zh: {
    seo: {
      title: 'Julius Tanuwijaya — 人工智能、投资与创业',
      description:
        'Julius Tanuwijaya 官方网站：人工智能解决方案、数据驱动投资分析与创业。欢迎通过 LinkedIn、WhatsApp 或电子邮件直接联系。',
      ogImage: '/og-cover.jpg',
    },
    nav: { profile: '简介', services: '服务与作品', products: '产品' },
    hero: {
      badge: '人工智能 · 投资 · 创业',
      headline: '以数据构建人工智能解决方案，管理投资。',
      summary:
        '我是 Julius Tanuwijaya，工作于三个世界的交汇处：构建人工智能解决方案、通过数据解读市场、经营企业。我相信最好的决策来自准确的数据，而非假设。',
      linkedinCta: '查看 LinkedIn 简介',
      emailCta: '发送邮件',
    },
    servicesSection: {
      title: '服务与作品',
      subtitle: '三个直接深耕的领域 — 一键即可讨论。',
      cta: '通过 WhatsApp 讨论',
      items: [
        {
          title: '人工智能解决方案咨询与开发',
          description: '为企业设计与落地人工智能：从数据分析、流程自动化到模型集成。',
          waMessage: '您好 Julius，我想咨询人工智能解决方案咨询与开发服务。',
        },
        {
          title: '数据驱动投资分析',
          description: '以量化方法与严谨的数据研究评估投资机会。',
          waMessage: '您好 Julius，我想咨询数据驱动投资分析服务。',
        },
        {
          title: '企业数字化辅导',
          description: '辅导中小企业采用技术与数字化流程转型。',
          waMessage: '您好 Julius，我想咨询企业数字化辅导服务。',
        },
      ],
    },
    productsSection: {
      title: '产品',
      subtitle: '精选产品 — 直接咨询获取最新详情。',
      waLabel: '通过 WhatsApp 订购',
      items: [
        {
          name: '产品 01',
          description: '产品详情即将推出 — 欢迎直接通过 WhatsApp 咨询。',
          image: '/products/produk-a.svg',
          waMessage: '您好 Julius，我想咨询产品 01。',
        },
        {
          name: '产品 02',
          description: '产品详情即将推出 — 欢迎直接通过 WhatsApp 咨询。',
          image: '/products/produk-b.svg',
          waMessage: '您好 Julius，我想咨询产品 02。',
        },
      ],
    },
    footer: {
      summary: '个人简介、服务与产品的一站式中心。',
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
