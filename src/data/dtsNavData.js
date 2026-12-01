export const DTS_NAV_MENUS = [
  {
    id: 'solutions',
    labelId: 'Solusi',
    labelEn: 'Solutions',
    titleId: 'Katalog Solusi Digital',
    titleEn: 'Digital Solutions Catalog',
    subtitleId: 'Katalog aplikasi, dasbor analitik, layanan AI, dan infrastruktur DTS Lab BTD UGM.',
    subtitleEn: 'Catalog of applications, analytics dashboards, AI services, and infrastructure by DTS Lab BTD UGM.',
    sections: [
      {
        headingId: 'Data & AI',
        headingEn: 'Data & AI',
        items: [
          { labelId: 'Data, Analytics & Intelligence', labelEn: 'Data, Analytics & Intelligence', categoryId: 1 },
          { labelId: 'AI & Human-Machine Interaction', labelEn: 'AI & Human-Machine Interaction', categoryId: 4 },
          { labelId: 'Enterprise Architecture', labelEn: 'Enterprise Architecture', categoryId: 2 },
        ],
      },
      {
        headingId: 'Layanan & Infrastruktur',
        headingEn: 'Services & Infrastructure',
        items: [
          { labelId: 'Digital Services & Domain Apps', labelEn: 'Digital Services & Domain Apps', categoryId: 5 },
          { labelId: 'Automation & Operations', labelEn: 'Automation & Operations', categoryId: 3 },
          { labelId: 'Infrastructure & Remote Access', labelEn: 'Infrastructure & Remote Access', categoryId: 6 },
        ],
      },
      {
        headingId: 'Pengetahuan & Platform',
        headingEn: 'Knowledge & Platform',
        items: [
          { labelId: 'Knowledge & Documentation', labelEn: 'Knowledge & Documentation', categoryId: 7 },
          { labelId: 'Smart Environment', labelEn: 'Smart Environment', categoryId: 8 },
          { labelId: 'Platform & Endpoints', labelEn: 'Platform & Endpoints', categoryId: 9 },
        ],
      },
    ],
    highlights: [
      { labelId: 'UGM Intelligence Space', labelEn: 'UGM Intelligence Space', descId: 'Portal satu pintu dasbor lintas domain UGM', descEn: 'One-door portal for UGM cross-domain dashboards' },
      { labelId: 'LiteLLM AI Gateway', labelEn: 'LiteLLM AI Gateway', descId: 'Gateway API LLM terpadu dengan Virtual Keys', descEn: 'Unified LLM API gateway with Virtual Keys' },
      { labelId: 'JupyterHub GPU', labelEn: 'JupyterHub GPU', descId: 'Komputasi interaktif AI/ML berbasis GPU', descEn: 'Interactive GPU-backed AI/ML compute' },
    ],
  },
  {
    id: 'capabilities',
    labelId: 'Kapabilitas',
    labelEn: 'Capabilities',
    titleId: 'Kapabilitas DTS Lab',
    titleEn: 'DTS Lab Capabilities',
    subtitleId: 'Ruang eksplorasi, kurasi teknologi, dan demonstrasi solusi digital BTD UGM.',
    subtitleEn: 'A space for exploration, technology curation, and digital solution demonstration at BTD UGM.',
    sections: [
      {
        headingId: '4 Pilar Aktivitas',
        headingEn: '4 Activity Pillars',
        items: [
          { labelId: 'Explore - Eksplorasi ide & teknologi baru', labelEn: 'Explore - Discover new ideas & technologies', search: 'AI' },
          { labelId: 'Curate - Kurasi platform open-source & enterprise', labelEn: 'Curate - Curate open-source & enterprise platforms', search: 'Gateway' },
          { labelId: 'Prototype - Purwarupa cepat kebutuhan UGM', labelEn: 'Prototype - Rapid prototyping for UGM needs', search: 'UGM' },
          { labelId: 'Learn - Pembelajaran & dokumentasi rekayasa', labelEn: 'Learn - Engineering learning & documentation', search: 'BookStack' },
        ],
      },
    ],
    highlights: [
      { labelId: 'Storybook UI BTD', labelEn: 'Storybook UI BTD', descId: 'Workshop komponen antarmuka Vue 3 + Vite', descEn: 'Vue 3 + Vite UI component workshop' },
      { labelId: 'BookStack Wiki', labelEn: 'BookStack Wiki', descId: 'Dokumentasi teknis terstruktur BTD UGM', descEn: 'Structured technical documentation by BTD UGM' },
    ],
  },
  {
    id: 'livinglab',
    labelId: 'Living Lab',
    labelEn: 'Living Lab',
    titleId: 'Living Laboratory BTD UGM',
    titleEn: 'BTD UGM Living Laboratory',
    subtitleId: 'Dikelola oleh Biro Transformasi Digital (BTD), Universitas Gadjah Mada.',
    subtitleEn: 'Managed by Biro Transformasi Digital (BTD), Universitas Gadjah Mada.',
    sections: [
      {
        headingId: 'Mandat & Pengelola',
        headingEn: 'Mandate & Governance',
        items: [
          { labelId: 'Tentang Digital Transformation Space', labelEn: 'About Digital Transformation Space', search: 'UGM' },
          { labelId: 'Infrastruktur Worker-3 & Worker-4', labelEn: 'Worker-3 & Worker-4 Infrastructure', search: 'Worker' },
          { labelId: 'Portal Asli DTS Lab (wp-katalog)', labelEn: 'Original DTS Lab Portal (wp-katalog)', external: 'https://dts-lab.web.id/wp-katalog/' },
          { labelId: 'Aset Merek Resmi UGM (brand.ugm.ac.id)', labelEn: 'Official UGM Brand Assets (brand.ugm.ac.id)', external: 'https://brand.ugm.ac.id/downloads/' },
        ],
      },
    ],
    highlights: [
      { labelId: 'DSH Discovery Portal', labelEn: 'DSH Discovery Portal', descId: 'Akses terpadu layanan Data Science Hub', descEn: 'Unified access to Data Science Hub services' },
    ],
  },
];

export const DTS_ECOSYSTEM_DRAWER = [
  {
    categoryId: 'Data & Intelijen',
    categoryEn: 'Data & Intelligence',
    items: [
      { name: 'UGM Intelligence Space', descId: 'Portal satu pintu dasbor intelijen lintas domain UGM.', descEn: 'One-door portal for UGM cross-domain intelligence dashboards.', url: 'https://dts-lab.web.id/intelligence-space/' },
      { name: 'DSH Analytics V2', descId: 'Analitik Data Science Hub berbasis Vue 3 + ECharts.', descEn: 'Data Science Hub analytics powered by Vue 3 + ECharts.', url: 'https://dts-lab.web.id/dsh-analytics/' },
      { name: 'UGM Analytics V2', descId: 'Analisis dampak berita & pemetaan SDGs UGM.', descEn: 'News impact analysis & UGM SDGs mapping.', url: 'https://dts-lab.web.id/ugm-analytics/' },
    ],
  },
  {
    categoryId: 'AI, LLM & Komputasi',
    categoryEn: 'AI, LLM & Compute',
    items: [
      { name: 'LiteLLM AI Gateway', descId: 'Gateway API LLM terpadu dengan Virtual Keys & Guardrails.', descEn: 'Unified LLM API gateway with Virtual Keys & Guardrails.', url: 'https://dts-lab.web.id/litellm/' },
      { name: 'JupyterHub GPU', descId: 'Platform JupyterLab multi-user dengan GPU NVIDIA GTX 1070.', descEn: 'Multi-user JupyterLab platform with NVIDIA GTX 1070 GPU.', url: 'https://dts-lab.web.id/jupyter/' },
      { name: 'Docling OCR', descId: 'Layanan OCR & parsing PDF/gambar ke Markdown terstruktur.', descEn: 'OCR & document parsing service from PDF/images to Markdown.', url: 'https://dts-lab.web.id/docling/' },
      { name: 'UGM Agent WebUI', descId: 'Antarmuka web Hermes Agent untuk ekosistem layanan UGM.', descEn: 'Hermes Agent web UI for the UGM service ecosystem.', url: 'https://dts-lab.web.id/dedieko-agent/' },
    ],
  },
  {
    categoryId: 'Operasional & Pengetahuan',
    categoryEn: 'Operations & Knowledge',
    items: [
      { name: 'BookStack Wiki', descId: 'Repositori dokumentasi teknis terstruktur DTS Lab.', descEn: 'Structured technical documentation repository for DTS Lab.', url: 'https://dts-lab.web.id/bookstack/' },
      { name: 'Storybook BTD', descId: 'Workshop komponen UI standar BTD (Vue 3 + Vite).', descEn: 'BTD standard UI component workshop (Vue 3 + Vite).', url: 'https://dts-lab.web.id/storybook/' },
      { name: 'IT Tools', descId: 'Kumpulan utilitas pengembang berbasis browser.', descEn: 'Browser-based developer utility collection.', url: 'https://dts-lab.web.id/it-tools/' },
    ],
  },
];

export const DTS_ASSISTANT_PROMPTS = {
  id: [
    'Cari layanan OCR dokumen',
    'Platform GPU untuk AI/ML',
    'Dashboard analitik DSH & UGM',
  ],
  en: [
    'Find document OCR service',
    'GPU platform for AI/ML',
    'DSH & UGM analytics dashboard',
  ],
};
