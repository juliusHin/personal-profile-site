import type { Lang } from './content';

export interface VenturoxSpec {
  model: string;
  outerDiameterCm: string;
  baseDimensionCm: string;
  totalHeightCm: string;
  basePlateCm: string;
  suctionCapacity: number; // m³ per menit; format angka serta satuan mengikuti bahasa di halaman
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
    capacityUnit: string;
    scrollHint: string;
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
    waMessage: string;
  };
}

export const VENTUROX_CONFIG = {
  whatsappNumber: '+62 8778 223 8049',
  email: 'samyongstore@gmail.com',
  instagram: '@samyong.store',
  instagramUrl: 'https://www.instagram.com/samyong.store/',
  headOffice: 'Westpoint, Jl. Daan Mogot, Gg. Macan, Kedoya, Jakarta Barat',
  workshop: 'KP Jl. Cibolerang, RT.1/RW.1, Rahayu, Kec. Margaasih, Kab. Bandung, Jawa Barat 40218',
  // shortcut: diagram masih placeholder SVG — ganti gambar teknik asli (WebP) dari company profile saat tersedia (issue #7)
  diagramImage: '/venturox/cara-kerja-gudang.svg',
};

export const VENTUROX_SPECS: VenturoxSpec[] = [
  {
    model: 'Venturox V18"',
    outerDiameterCm: '50 cm',
    baseDimensionCm: '59 x 59 cm',
    totalHeightCm: '80 cm',
    basePlateCm: '100 x 86 cm',
    suctionCapacity: 42.4,
  },
  {
    model: 'Venturox V20"',
    outerDiameterCm: '55 cm',
    baseDimensionCm: '59 x 59 cm',
    totalHeightCm: '80 cm',
    basePlateCm: '100 x 86 cm',
    suctionCapacity: 110.6,
  },
  {
    model: 'Venturox V24"',
    outerDiameterCm: '80 cm',
    baseDimensionCm: '60 x 60 cm',
    totalHeightCm: '85 cm',
    basePlateCm: '106 x 86 cm',
    suctionCapacity: 145.6,
  },
  {
    model: 'Venturox V30"',
    outerDiameterCm: '85 cm',
    baseDimensionCm: '90 x 90 cm',
    totalHeightCm: '90 cm',
    basePlateCm: '132 x 122 cm',
    suctionCapacity: 169.56,
  },
  {
    model: 'Venturox V36"',
    outerDiameterCm: '102 cm',
    baseDimensionCm: '96 x 96 cm',
    totalHeightCm: '100 cm',
    basePlateCm: '139 x 122 cm',
    suctionCapacity: 180.2,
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
      capacityUnit: 'm³/menit',
      scrollHint: 'Geser tabel ke samping untuk melihat semua kolom.',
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
      waMessage: 'Halo tim Venturox, saya ingin berkonsultasi mengenai ukuran dan harga Turbine Ventilator Atap.',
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
      capacityUnit: 'm³/min',
      scrollHint: 'Swipe the table sideways to see all columns.',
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
      waMessage: 'Hi Venturox team, I would like to inquire about Roof Turbine Ventilator sizing and pricing.',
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
      capacityUnit: 'm³/分钟',
      scrollHint: '左右滑动表格可查看全部列。',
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
      waMessage: '您好 Venturox 团队，我想咨询屋顶涡轮通风器的尺寸选型与报价。',
    },
  },
};
