import type { JourneyMilestone } from '../types';

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'html-css',
    phase: '01',
    title: {
      en: 'HTML & CSS Foundations',
      fr: 'Fondamentaux HTML & CSS',
      ar: 'أساسيات HTML و CSS',
    },
    description: {
      en: 'Started with semantic document structure, styling systems, Flexbox, Grid, and building layouts that adapt cleanly across screen sizes.',
      fr: 'Débuts avec la structure sémantique, les styles CSS, Flexbox, Grid et la création d’interfaces adaptables sur tous les écrans.',
      ar: 'البداية بتعلّم الهيكلة الدلالية للصفحات وتنسيقها باستخدام Flexbox و Grid وبناء واجهات متجاوبة مع مختلف أحجام الشاشات.',
    },
    focus: ['HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    id: 'js-fundamentals',
    phase: '02',
    title: {
      en: 'JavaScript Fundamentals',
      fr: 'Bases de JavaScript',
      ar: 'أساسيات لغة JavaScript',
    },
    description: {
      en: 'Learned variables, data types, conditionals, loops, functions, and core logical problem-solving to bring static interfaces to life.',
      fr: 'Apprentissage des variables, types de données, conditions, boucles, fonctions et résolution logique de problèmes.',
      ar: 'فهم المتغيرات وأنواع البيانات والشروط والحلقات والدوال وبناء التفكير البرمجي المنطقي لحل المشكلات.',
    },
    focus: ['Logic', 'Functions', 'Data Structures'],
  },
  {
    id: 'es6',
    phase: '03',
    title: {
      en: 'Modern ES6+ Practice',
      fr: 'Pratique moderne ES6+',
      ar: 'إتقان صياغة ES6+ الحديثة',
    },
    description: {
      en: 'Practiced block scoping, arrow functions, template literals, destructuring, and functional array methods through the NAJM ES6 Sprint 01 exercises.',
      fr: 'Pratique de let/const, fonctions fléchées, template literals, déstructuration et méthodes de tableaux via le sprint NAJM ES6 Sprint 01.',
      ar: 'تطبيق عملي على let/const والدوال السهمية والقوالب النصية ودوال المصفوفات عبر تمارين NAJM ES6 Sprint 01.',
    },
    focus: ['ES6+', 'Arrow Functions', 'Array Methods'],
  },
  {
    id: 'dom',
    phase: '04',
    title: {
      en: 'DOM Manipulation',
      fr: 'Manipulation du DOM',
      ar: 'التعامل مع DOM والأحداث',
    },
    description: {
      en: 'Explored element selection, event listeners, dynamic rendering, and interactive browser feedback inside the DOM Learning Project.',
      fr: 'Exploration de la sélection d’éléments, des événements, du rendu dynamique et de l’interactivité dans le DOM Learning Project.',
      ar: 'استكشاف تحديد العناصر وإدارة الأحداث والتحديث الديناميكي للصفحة وبناء تجربة تفاعلية عبر DOM Learning Project.',
    },
    focus: ['DOM API', 'Events', 'Interactive UI'],
  },
  {
    id: 'git-github',
    phase: '05',
    title: {
      en: 'Git & GitHub Workflows',
      fr: 'Workflows Git & GitHub',
      ar: 'العمل مع Git و GitHub',
    },
    description: {
      en: 'Adopted version control habits to save progress cleanly, organize repositories, and publish learning sprints and project code publicly.',
      fr: 'Adoption du contrôle de version pour sauvegarder l’avancement, organiser les dépôts et partager les projets publiquement.',
      ar: 'اعتماد نظام إدارة النسخ لتنظيم المشاريع وحفظ التعديلات ومشاركة المستودعات والتمارين البرمجية بشكل منظم.',
    },
    focus: ['Git', 'GitHub', 'PowerShell'],
  },
  {
    id: 'react-modern',
    phase: '06',
    title: {
      en: 'React, Vite & Component Systems',
      fr: 'React, Vite & architecture de composants',
      ar: 'React و Vite وبناء المكونات',
    },
    description: {
      en: 'Transitioned into reusable component architecture, React hooks, client-side routing, Tailwind CSS styling, and multilingual interfaces.',
      fr: 'Transition vers les composants réutilisables, les hooks React, le routage client, Tailwind CSS et les interfaces multilingues.',
      ar: 'الانتقال إلى بناء المكونات القابلة لإعادة الاستخدام وخطافات React والتوجيه وتنسيق الواجهات بـ Tailwind CSS ودعم تعدد اللغات.',
    },
    focus: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'fullstack',
    phase: '07',
    title: {
      en: 'Full-Stack Application Building',
      fr: 'Développement d’applications full-stack',
      ar: 'تطوير تطبيقات الويب الكاملة',
    },
    description: {
      en: 'Currently expanding into end-to-end applications connecting React frontends with Supabase authentication, relational data, REST APIs, and interactive 3D web experiences.',
      fr: 'Montée en compétences sur des applications complètes reliant React à Supabase, l’authentification, les APIs REST et les expériences web 3D.',
      ar: 'التوسع حالياً نحو بناء تطبيقات متكاملة تربط واجهات React بخدمات Supabase وقواعد البيانات وواجهات REST وتجارب الويب ثلاثية الأبعاد.',
    },
    focus: ['Supabase', 'PostgreSQL', 'REST APIs', 'Three.js'],
  },
];
