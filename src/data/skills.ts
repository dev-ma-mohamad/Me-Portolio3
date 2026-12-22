import type { SkillItem } from '../types';

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    name: 'HTML5',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Semantic structure and accessible markup',
      fr: 'Structure sémantique et balisage accessible',
      ar: 'هيكلة دلالية وترميز يراعي إمكانية الوصول',
    },
  },
  {
    name: 'CSS3',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Flexbox, Grid, transitions, and responsive rules',
      fr: 'Flexbox, Grid, transitions et styles responsives',
      ar: 'تخطيطات Flexbox و Grid والانتقالات والتجاوب',
    },
  },
  {
    name: 'JavaScript ES6+',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Arrow functions, array methods, modules, and async fetch',
      fr: 'Fonctions fléchées, méthodes de tableaux, modules et fetch',
      ar: 'الدوال السهمية ودوال المصفوفات والوحدات والطلبات غير المتزامنة',
    },
  },
  {
    name: 'DOM Manipulation',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Events, dynamic rendering, and interactive exercises',
      fr: 'Événements, rendu dynamique et exercices interactifs',
      ar: 'الأحداث والتحديث الديناميكي والتطبيقات التعليمية',
    },
  },
  {
    name: 'Responsive Design',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Mobile-first layouts across phone, tablet, and desktop',
      fr: 'Interfaces adaptatives mobile, tablette et ordinateur',
      ar: 'تصاميم متجاوبة للهواتف والأجهزة اللوحية والحواسيب',
    },
  },
  {
    name: 'React',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Components, hooks, routing, and stateful UI',
      fr: 'Composants, hooks, routage et interfaces dynamiques',
      ar: 'المكونات والخطافات والتوجيه وبناء الواجهات التفاعلية',
    },
  },
  {
    name: 'Vite',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Fast bundling and modern frontend project tooling',
      fr: 'Outillage rapide et configuration moderne frontend',
      ar: 'بيئة تطوير سريعة وتجميع حديث لتطبيقات الواجهة',
    },
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    stage: 'used',
    note: {
      en: 'Utility-first styling and dark/light design tokens',
      fr: 'Styles utilitaires et thèmes sombre/clair',
      ar: 'تنسيق سريع بالأنماط الجاهزة وإدارة الوضع الداكن والفاتح',
    },
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    stage: 'learning',
    note: {
      en: 'Applying static types to improve component reliability',
      fr: 'Apprentissage du typage statique pour fiabiliser les composants',
      ar: 'تعلّم تطبيق الأنواع الثابتة لتحسين جودة وموثوقية الكود',
    },
  },

  // Backend & Database
  {
    name: 'Supabase',
    category: 'backend',
    stage: 'used',
    note: {
      en: 'Integrated in CINEWORLD, WebDev Master, and E-Commerce',
      fr: 'Intégré dans CINEWORLD, WebDev Master et E-Commerce',
      ar: 'مُستخدم في CINEWORLD و WebDev Master و E-Commerce',
    },
  },
  {
    name: 'API Integration',
    category: 'backend',
    stage: 'used',
    note: {
      en: 'REST APIs including TMDB and GitHub public endpoints',
      fr: 'APIs REST incluant TMDB et les endpoints publics GitHub',
      ar: 'التكامل مع واجهات REST مثل TMDB و GitHub API',
    },
  },
  {
    name: 'Authentication',
    category: 'backend',
    stage: 'used',
    note: {
      en: 'Session and account flows in learning and store apps',
      fr: 'Parcours de connexion et sessions dans les apps web',
      ar: 'تدفقات تسجيل الدخول وإدارة الجلسات في المشاريع',
    },
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    stage: 'learning',
    note: {
      en: 'Deepening relational modeling through Supabase projects',
      fr: 'Approfondissement de la modélisation relationnelle via Supabase',
      ar: 'تعميق فهم قواعد البيانات العلائقية عبر مشاريع Supabase',
    },
  },
  {
    name: 'Database Fundamentals',
    category: 'backend',
    stage: 'learning',
    note: {
      en: 'Tables, relationships, CRUD operations, and query logic',
      fr: 'Tables, relations, opérations CRUD et logique de requêtes',
      ar: 'الجداول والعلاقات وعمليات CRUD وأساسيات الاستعلامات',
    },
  },

  // Tools
  {
    name: 'Git',
    category: 'tools',
    stage: 'used',
    note: {
      en: 'Commits, branching, and project history tracking',
      fr: 'Commits, branches et suivi d’historique de code',
      ar: 'إدارة النسخ والتعديلات وتتبع تاريخ المشاريع',
    },
  },
  {
    name: 'GitHub',
    category: 'tools',
    stage: 'used',
    note: {
      en: 'Hosting repositories and sharing learning sprints',
      fr: 'Hébergement de dépôts et partage de sprints d’apprentissage',
      ar: 'استضافة المستودعات ومشاركة التمارين والمشاريع البرمجية',
    },
  },
  {
    name: 'VS Code',
    category: 'tools',
    stage: 'used',
    note: {
      en: 'Primary daily editor and debugging workflow',
      fr: 'Éditeur principal quotidien et débogage',
      ar: 'بيئة التطوير اليومية الأساسية وتنقيح الأخطاء',
    },
  },
  {
    name: 'npm',
    category: 'tools',
    stage: 'used',
    note: {
      en: 'Package installation and build script execution',
      fr: 'Installation des paquets et exécution des scripts',
      ar: 'إدارة الحزم وتشغيل أوامر البناء والتطوير',
    },
  },
  {
    name: 'PowerShell',
    category: 'tools',
    stage: 'used',
    note: {
      en: 'Command-line navigation, Git, and dev scripts',
      fr: 'Navigation en ligne de commande, Git et scripts',
      ar: 'التنقل عبر سطر الأوامر وتشغيل Git وأدوات التطوير',
    },
  },
  {
    name: 'Node.js',
    category: 'tools',
    stage: 'learning',
    note: {
      en: 'Runtime fundamentals and backend JavaScript concepts',
      fr: 'Bases du runtime et concepts backend JavaScript',
      ar: 'أساسيات بيئة التشغيل ومفاهيم JavaScript في الخادم',
    },
  },
  {
    name: 'Vercel',
    category: 'tools',
    stage: 'learning',
    note: {
      en: 'Preparing clean deployments for React and Vite apps',
      fr: 'Préparation de déploiements propres pour React et Vite',
      ar: 'تجهيز نشر تطبيقات React و Vite بسهولة وكفاءة',
    },
  },

  // Design & Development
  {
    name: 'Component Architecture',
    category: 'design',
    stage: 'used',
    note: {
      en: 'Reusable modules and clean folder organization',
      fr: 'Modules réutilisables et organisation claire des dossiers',
      ar: 'مكونات قابلة لإعادة الاستخدام وتنظيم واضح للملفات',
    },
  },
  {
    name: 'Dark / Light Mode',
    category: 'design',
    stage: 'used',
    note: {
      en: 'Dual-theme token systems with strong contrast',
      fr: 'Thèmes sombre/clair avec contraste maîtrisé',
      ar: 'أنظمة ألوان ثنائية مع تباين مريح وواضح للعين',
    },
  },
  {
    name: 'Internationalization',
    category: 'design',
    stage: 'used',
    note: {
      en: 'English, French, and Arabic localization workflows',
      fr: 'Localisation en anglais, français et arabe',
      ar: 'بناء واجهات تدعم الإنجليزية والفرنسية والعربية',
    },
  },
  {
    name: 'RTL Layout',
    category: 'design',
    stage: 'used',
    note: {
      en: 'Right-to-left typography and layout mirroring for Arabic',
      fr: 'Typographie et mise en page droite-à-gauche pour l’arabe',
      ar: 'تكييف الاتجاه والخطوط والتخطيط للغة العربية بشكل سليم',
    },
  },
  {
    name: 'UI / UX',
    category: 'design',
    stage: 'learning',
    note: {
      en: 'Refining hierarchy, spacing, accessibility, and clarity',
      fr: 'Amélioration de la hiérarchie, de l’espacement et de la clarté',
      ar: 'تطوير مهارات التسلسل البصري والمسافات وسهولة الاستخدام',
    },
  },
  {
    name: '3D Web Experiences',
    category: 'design',
    stage: 'learning',
    note: {
      en: 'Exploring Three.js lighting, geometry, and interaction',
      fr: 'Exploration de Three.js, lumières, géométrie et interaction',
      ar: 'استكشاف Three.js والإضاءة والأشكال ثلاثية الأبعاد التفاعلية',
    },
  },
];
