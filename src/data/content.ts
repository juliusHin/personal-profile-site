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
      subtitle: 'Produk pilihan — pesan langsung via WhatsApp.',
      waLabel: 'Pesan via WhatsApp',
      items: [
        {
          name: 'Produk Contoh A',
          description: 'Deskripsi singkat produk contoh A beserta varian yang tersedia.',
          image: '/products/produk-a.svg',
          waMessage: 'Halo, saya ingin memesan Produk Contoh A.',
        },
        {
          name: 'Produk Contoh B',
          description: 'Deskripsi singkat produk contoh B beserta varian yang tersedia.',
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
      subtitle: 'Selected products — order directly via WhatsApp.',
      waLabel: 'Order via WhatsApp',
      items: [
        {
          name: 'Sample Product A',
          description: 'Short description of sample product A and its available variants.',
          image: '/products/produk-a.svg',
          waMessage: 'Hello, I would like to order Sample Product A.',
        },
        {
          name: 'Sample Product B',
          description: 'Short description of sample product B and its available variants.',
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
      subtitle: '精选产品 — 直接通过 WhatsApp 订购。',
      waLabel: '通过 WhatsApp 订购',
      items: [
        {
          name: '示例产品 A',
          description: '示例产品 A 的简介与可选规格。',
          image: '/products/produk-a.svg',
          waMessage: '您好，我想订购示例产品 A。',
        },
        {
          name: '示例产品 B',
          description: '示例产品 B 的简介与可选规格。',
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
