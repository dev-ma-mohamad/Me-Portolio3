import type { Language } from '../types';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      about: string;
      skills: string;
      projects: string;
      journey: string;
      contact: string;
      cta: string;
      github: string;
      menuOpen: string;
      menuClose: string;
    };
    controls: {
      dark: string;
      light: string;
      themeToggle: string;
      languageLabel: string;
    };
    hero: {
      kicker: string;
      role: string;
      summary: string;
      viewProjects: string;
      contactMe: string;
      downloadCv: string;
      dragHint: string;
      facts: { value: string; label: string }[];
    };
    about: {
      index: string;
      title: string;
      lead: string;
      paragraphs: string[];
      pillars: { title: string; body: string }[];
    };
    skills: {
      index: string;
      title: string;
      subtitle: string;
      filters: { all: string; used: string; learning: string };
      categories: {
        frontend: string;
        backend: string;
        tools: string;
        design: string;
      };
      stageUsed: string;
      stageLearning: string;
      countLabel: string;
      allCategories: string;
      usedShort: string;
      learningShort: string;
      stats: { total: string; used: string; learning: string; categories: string };
      projectSingular: string;
      projectPlural: string;
      emptyCategory: string;
    };
    projects: {
      index: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      filters: { all: string; fullstack: string; frontend: string; educational: string };
      viewProject: string;
      sourceCode: string;
      liveDemo: string;
      emptyTitle: string;
      emptyBody: string;
      resetFilters: string;
      filteredBySkill: string;
      clearSkill: string;
    };
    details: {
      backToPortfolio: string;
      overview: string;
      keyFeatures: string;
      technologies: string;
      architecture: string;
      linksTitle: string;
      noPublicRepo: string;
      noLiveDemo: string;
      nextProject: string;
      previousProject: string;
      domLabTitle: string;
      domLabDesc: string;
      domLabInput: string;
      domLabAdd: string;
      domLabToggleStyle: string;
      domLabReset: string;
      es6LabTitle: string;
      es6LabDesc: string;
      es6LabAll: string;
      es6LabFilter: string;
      es6LabUpper: string;
    };
    journey: {
      index: string;
      title: string;
      subtitle: string;
      honestyNote: string;
    };
    github: {
      index: string;
      title: string;
      subtitle: string;
      visitProfile: string;
      publicRepos: string;
      followers: string;
      following: string;
      loading: string;
      errorTitle: string;
      errorFallbackNote: string;
      retry: string;
      verifiedFallbackBadge: string;
      noDescription: string;
      openRepo: string;
    };
    contact: {
      index: string;
      title: string;
      subtitle: string;
      directTitle: string;
      emailLabel: string;
      githubLabel: string;
      linkedinLabel: string;
      linkedinPendingNote: string;
      honestyNote: string;
      nameLabel: string;
      namePlaceholder: string;
      emailInputLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      openEmailApp: string;
      copyMessage: string;
      copiedSuccess: string;
      validationName: string;
      validationEmail: string;
      validationSubject: string;
      validationMessage: string;
    };
    footer: {
      tagline: string;
      backToTop: string;
      rights: string;
    };
    welcome: {
      greeting: string;
      message: string;
      enter: string;
      hint: string;
      openingIn: string;
    };
  }
> = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      journey: 'Journey',
      contact: 'Contact',
      cta: 'Contact Me',
      github: 'GitHub',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    controls: {
      dark: 'Dark',
      light: 'Light',
      themeToggle: 'Switch color theme',
      languageLabel: 'Select language',
    },
    hero: {
      kicker: 'RAHIM · Personal Portfolio',
      role: 'Web Developer · Frontend Developer · Full-Stack Developer',
      summary:
        'Building clean, responsive, and multilingual web applications with React, Vite, Tailwind CSS, JavaScript, and Supabase—focused on steady growth through real projects.',
      viewProjects: 'View Projects',
      contactMe: 'Contact Me',
      downloadCv: 'Download CV',
      dragHint: 'Move pointer or drag to inspect the 3D sculpture',
      facts: [
        { value: '6', label: 'Portfolio Projects' },
        { value: '3', label: 'Languages · EN / FR / AR' },
        { value: '2', label: 'Verified Public Repos' },
        { value: 'Full-Stack', label: 'Active Learning Path' },
      ],
    },
    about: {
      index: '01.',
      title: 'About Me',
      lead: 'I am Mohamed Rahim, a web developer focused on learning by building real, usable applications.',
      paragraphs: [
        'My development journey started with HTML and CSS fundamentals before moving into JavaScript, ES6 syntax, DOM manipulation, and Git workflows. Each stage has been documented through hands-on exercises and small applications.',
        'Today I work primarily with React, Vite, Tailwind CSS, and Supabase to design responsive frontends and connect them to authentication, structured data, and REST APIs such as TMDB and GitHub.',
        'I value readable code, honest engineering, thoughtful UI/UX, and multilingual accessibility including full right-to-left Arabic layouts. I approach every new project as an opportunity to solve practical problems and sharpen my craft.',
      ],
      pillars: [
        {
          title: 'Learning by Building',
          body: 'Turning concepts from ES6 exercises, DOM labs, and tutorials into complete applications like CINEWORLD, WebDev Master, and NOVATRIX E-Commerce.',
        },
        {
          title: 'Practical Problem-Solving',
          body: 'Breaking interfaces into reusable components, clear state flows, and maintainable modules that stay easy to improve over time.',
        },
        {
          title: 'Multilingual Craft',
          body: 'Designing interfaces that respect English, French, and Arabic readers equally, with proper RTL layout adaptation.',
        },
      ],
    },
    skills: {
      index: '02.',
      title: 'Technical Skills',
      subtitle:
        'A transparent view separating technologies already used in projects from areas I am currently learning and strengthening.',
      filters: {
        all: 'All Skills',
        used: 'Used in Projects',
        learning: 'Currently Learning',
      },
      categories: {
        frontend: 'Frontend',
        backend: 'Backend & Database',
        tools: 'Tools',
        design: 'Design & Development',
      },
      stageUsed: 'Used in projects',
      stageLearning: 'Currently learning',
      countLabel: 'shown',
      allCategories: 'All',
      usedShort: 'used',
      learningShort: 'learning',
      stats: {
        total: 'Total Skills',
        used: 'Used in Projects',
        learning: 'Currently Learning',
        categories: 'Core Disciplines',
      },
      projectSingular: 'project',
      projectPlural: 'projects',
      emptyCategory: 'No skills match this filter inside this discipline.',
    },
    projects: {
      index: '03.',
      title: 'Selected Projects',
      subtitle:
        'Real applications and educational builds covering full-stack storefronts, learning platforms, movie discovery, DOM fundamentals, and ES6 practice.',
      searchPlaceholder: 'Search projects or technologies...',
      filters: {
        all: 'All',
        fullstack: 'Full-Stack',
        frontend: 'Frontend',
        educational: 'Educational',
      },
      viewProject: 'View Project',
      sourceCode: 'GitHub',
      liveDemo: 'Live Demo',
      emptyTitle: 'No matching projects found',
      emptyBody: 'Try a different keyword or clear the active category filter.',
      resetFilters: 'Reset filters',
      filteredBySkill: 'Filtered by skill:',
      clearSkill: 'Clear',
    },
    details: {
      backToPortfolio: 'Back to Portfolio',
      overview: 'Project Overview',
      keyFeatures: 'Main Features',
      technologies: 'Technologies',
      architecture: 'Implementation Notes',
      linksTitle: 'Verified Links',
      noPublicRepo: 'Repository link not publicly verified yet.',
      noLiveDemo: 'No live deployment URL added yet.',
      nextProject: 'Next Project',
      previousProject: 'Previous Project',
      domLabTitle: 'Interactive DOM Lab Preview',
      domLabDesc: 'Test dynamic list creation, class toggling, and reset—the core concepts explored in this educational project.',
      domLabInput: 'New element text',
      domLabAdd: 'Append Node',
      domLabToggleStyle: 'Toggle Highlight',
      domLabReset: 'Reset Nodes',
      es6LabTitle: 'Interactive ES6 Array Methods Preview',
      es6LabDesc: 'Switch transformations to see how arrow functions, filter, and map reshape data cleanly.',
      es6LabAll: 'Original array',
      es6LabFilter: 'filter(item => item.length >= 6)',
      es6LabUpper: 'map(item => item.toUpperCase())',
    },
    journey: {
      index: '04.',
      title: 'Learning Journey',
      subtitle: 'My progression from foundational markup to React and full-stack application development.',
      honestyNote: 'Presented strictly as a personal learning progression rather than employment history.',
    },
    github: {
      index: '05.',
      title: 'GitHub Profile',
      subtitle: 'Live connection to public repositories owned by dev-ma-mohamad.',
      visitProfile: 'Open GitHub Profile',
      publicRepos: 'Public Repos',
      followers: 'Followers',
      following: 'Following',
      loading: 'Loading public GitHub repositories...',
      errorTitle: 'Live GitHub API unavailable right now',
      errorFallbackNote: 'Showing the two verified repository references from this portfolio instead.',
      retry: 'Retry',
      verifiedFallbackBadge: 'Verified reference',
      noDescription: 'Repository hosted on GitHub.',
      openRepo: 'View Repository',
    },
    contact: {
      index: '06.',
      title: 'Contact',
      subtitle: 'Interested in collaborating, discussing a web project, or connecting on GitHub?',
      directTitle: 'Direct Channels',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      linkedinPendingNote: 'Mohamed Rahim — profile URL can be added via VITE_LINKEDIN_URL',
      honestyNote:
        'No backend mail server is connected to this site yet. Submitting below validates your draft and prepares an email link or copies your message so nothing is falsely marked as sent.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Martin',
      emailInputLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Web project inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Share a few details about your project or question...',
      openEmailApp: 'Open in Email App',
      copyMessage: 'Copy Message',
      copiedSuccess: 'Message copied to clipboard',
      validationName: 'Please enter your name (at least 2 characters).',
      validationEmail: 'Please enter a valid email address.',
      validationSubject: 'Please enter a subject (at least 3 characters).',
      validationMessage: 'Please write a message (at least 10 characters).',
    },
    footer: {
      tagline: 'Web Developer · Building modern, responsive, multilingual web applications.',
      backToTop: 'Back to Top',
      rights: 'All rights reserved.',
    },
    welcome: {
      greeting: 'Welcome to my portfolio',
      message: 'Thanks for stopping by — feel free to explore my projects, skills, and learning journey.',
      enter: 'Enter Portfolio',
      hint: 'Click anywhere or press Enter to open now',
      openingIn: 'Opening in',
    },
  },
  fr: {
    nav: {
      about: 'À propos',
      skills: 'Compétences',
      projects: 'Projets',
      journey: 'Parcours',
      contact: 'Contact',
      cta: 'Me contacter',
      github: 'GitHub',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
    },
    controls: {
      dark: 'Sombre',
      light: 'Clair',
      themeToggle: 'Changer le thème',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      kicker: 'RAHIM · Portfolio Personnel',
      role: 'Développeur Web · Frontend · Full-Stack',
      summary:
        'Création d’applications web propres, responsives et multilingues avec React, Vite, Tailwind CSS, JavaScript et Supabase — en progressant continuellement par la pratique.',
      viewProjects: 'Voir les Projets',
      contactMe: 'Me Contacter',
      downloadCv: 'Télécharger le CV',
      dragHint: 'Déplacez le curseur ou faites glisser pour explorer la sculpture 3D',
      facts: [
        { value: '6', label: 'Projets du portfolio' },
        { value: '3', label: 'Langues · EN / FR / AR' },
        { value: '2', label: 'Dépôts publics vérifiés' },
        { value: 'Full-Stack', label: 'Parcours d’apprentissage' },
      ],
    },
    about: {
      index: '01.',
      title: 'À Propos',
      lead: 'Je suis Mohamed Rahim, développeur web engagé dans l’apprentissage par la création de projets concrets.',
      paragraphs: [
        'Mon parcours a débuté avec HTML et CSS avant d’évoluer vers JavaScript, la syntaxe ES6, la manipulation du DOM et les bases de Git. Chaque étape s’appuie sur des exercices et des applications pratiques.',
        'Aujourd’hui, j’utilise principalement React, Vite, Tailwind CSS et Supabase pour bâtir des interfaces responsives connectées à l’authentification, aux données structurées et à des APIs REST comme TMDB et GitHub.',
        'J’accorde une grande importance à la clarté du code, à la transparence, à l’expérience utilisateur et au support multilingue incluant une mise en page arabe RTL soignée.',
      ],
      pillars: [
        {
          title: 'Apprendre en construisant',
          body: 'Transformer les exercices ES6 et les ateliers DOM en applications complètes telles que CINEWORLD, WebDev Master et NOVATRIX E-Commerce.',
        },
        {
          title: 'Résolution pratique',
          body: 'Découper chaque interface en composants réutilisables, flux d’état clairs et modules faciles à faire évoluer.',
        },
        {
          title: 'Soin multilingue',
          body: 'Concevoir des expériences fluides pour les utilisateurs francophones, anglophones et arabophones avec un vrai support RTL.',
        },
      ],
    },
    skills: {
      index: '02.',
      title: 'Compétences Techniques',
      subtitle:
        'Une vue honnête distinguant les technologies déjà utilisées dans des projets de celles en cours d’apprentissage.',
      filters: {
        all: 'Toutes',
        used: 'Utilisées en projet',
        learning: 'En apprentissage',
      },
      categories: {
        frontend: 'Frontend',
        backend: 'Backend & Base de données',
        tools: 'Outils',
        design: 'Design & Développement',
      },
      stageUsed: 'Utilisé en projet',
      stageLearning: 'En apprentissage',
      countLabel: 'affichées',
      allCategories: 'Toutes',
      usedShort: 'utilisées',
      learningShort: 'en cours',
      stats: {
        total: 'Compétences',
        used: 'Utilisées en projet',
        learning: 'En apprentissage',
        categories: 'Disciplines',
      },
      projectSingular: 'projet',
      projectPlural: 'projets',
      emptyCategory: 'Aucune compétence ne correspond à ce filtre dans cette catégorie.',
    },
    projects: {
      index: '03.',
      title: 'Projets Sélectionnés',
      subtitle:
        'Applications réelles et réalisations pédagogiques : e-commerce, plateforme d’apprentissage, cinéma, DOM et exercices ES6.',
      searchPlaceholder: 'Rechercher un projet ou une techno...',
      filters: {
        all: 'Tous',
        fullstack: 'Full-Stack',
        frontend: 'Frontend',
        educational: 'Éducatif',
      },
      viewProject: 'Voir le Projet',
      sourceCode: 'GitHub',
      liveDemo: 'Démo',
      emptyTitle: 'Aucun projet trouvé',
      emptyBody: 'Essayez un autre mot-clé ou réinitialisez le filtre actif.',
      resetFilters: 'Réinitialiser les filtres',
      filteredBySkill: 'Filtré par compétence :',
      clearSkill: 'Effacer',
    },
    details: {
      backToPortfolio: 'Retour au Portfolio',
      overview: 'Présentation du projet',
      keyFeatures: 'Fonctionnalités principales',
      technologies: 'Technologies',
      architecture: 'Notes d’implémentation',
      linksTitle: 'Liens vérifiés',
      noPublicRepo: 'Lien du dépôt non encore vérifié publiquement.',
      noLiveDemo: 'Aucune URL de démo en ligne ajoutée pour le moment.',
      nextProject: 'Projet suivant',
      previousProject: 'Projet précédent',
      domLabTitle: 'Aperçu interactif du DOM Lab',
      domLabDesc: 'Testez l’ajout dynamique de nœuds, le changement de style et la réinitialisation.',
      domLabInput: 'Texte du nouvel élément',
      domLabAdd: 'Ajouter un nœud',
      domLabToggleStyle: 'Basculer la mise en avant',
      domLabReset: 'Réinitialiser',
      es6LabTitle: 'Aperçu interactif des méthodes de tableaux ES6',
      es6LabDesc: 'Basculez entre les transformations pour observer arrow functions, filter et map.',
      es6LabAll: 'Tableau d’origine',
      es6LabFilter: 'filter(item => item.length >= 6)',
      es6LabUpper: 'map(item => item.toUpperCase())',
    },
    journey: {
      index: '04.',
      title: 'Parcours d’Apprentissage',
      subtitle: 'Ma progression des bases du web vers React et le développement full-stack.',
      honestyNote: 'Présenté comme un parcours d’apprentissage personnel et non comme une expérience salariée.',
    },
    github: {
      index: '05.',
      title: 'Profil GitHub',
      subtitle: 'Connexion en direct aux dépôts publics de dev-ma-mohamad.',
      visitProfile: 'Ouvrir le profil GitHub',
      publicRepos: 'Dépôts publics',
      followers: 'Abonnés',
      following: 'Abonnements',
      loading: 'Chargement des dépôts GitHub publics...',
      errorTitle: 'API GitHub temporairement indisponible',
      errorFallbackNote: 'Affichage des deux références de dépôts vérifiées de ce portfolio.',
      retry: 'Réessayer',
      verifiedFallbackBadge: 'Référence vérifiée',
      noDescription: 'Dépôt hébergé sur GitHub.',
      openRepo: 'Voir le dépôt',
    },
    contact: {
      index: '06.',
      title: 'Contact',
      subtitle: 'Envie de collaborer, d’échanger sur un projet web ou de vous connecter sur GitHub ?',
      directTitle: 'Coordonnées directes',
      emailLabel: 'E-mail',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      linkedinPendingNote: 'Mohamed Rahim — URL configurable via VITE_LINKEDIN_URL',
      honestyNote:
        'Aucun serveur d’envoi d’e-mails n’est connecté à ce site pour l’instant. Le formulaire valide votre message puis prépare un lien e-mail ou copie le texte.',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Alex Martin',
      emailInputLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.com',
      subjectLabel: 'Sujet',
      subjectPlaceholder: 'Demande de projet web',
      messageLabel: 'Message',
      messagePlaceholder: 'Décrivez brièvement votre projet ou votre question...',
      openEmailApp: 'Ouvrir dans la messagerie',
      copyMessage: 'Copier le message',
      copiedSuccess: 'Message copié dans le presse-papiers',
      validationName: 'Veuillez indiquer votre nom (au moins 2 caractères).',
      validationEmail: 'Veuillez saisir une adresse e-mail valide.',
      validationSubject: 'Veuillez saisir un sujet (au moins 3 caractères).',
      validationMessage: 'Veuillez écrire un message (au moins 10 caractères).',
    },
    footer: {
      tagline: 'Développeur Web · Applications modernes, responsives et multilingues.',
      backToTop: 'Haut de page',
      rights: 'Tous droits réservés.',
    },
    welcome: {
      greeting: 'Bienvenue sur mon portfolio',
      message: 'Merci de votre visite — découvrez mes projets, mes compétences et mon parcours.',
      enter: 'Entrer',
      hint: 'Cliquez n’importe où ou appuyez sur Entrée pour ouvrir maintenant',
      openingIn: 'Ouverture dans',
    },
  },
  ar: {
    nav: {
      about: 'نبذة عني',
      skills: 'المهارات',
      projects: 'المشاريع',
      journey: 'المسار',
      contact: 'تواصل',
      cta: 'تواصل معي',
      github: 'GitHub',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    controls: {
      dark: 'داكن',
      light: 'فاتح',
      themeToggle: 'تبديل المظهر',
      languageLabel: 'اختيار اللغة',
    },
    hero: {
      kicker: 'RAHIM · معرض الأعمال الشخصي',
      role: 'مطوّر ويب · مطوّر واجهات أمامية · مطوّر Full-Stack',
      summary:
        'أبني تطبيقات ويب حديثة ومتجاوبة ومتعددة اللغات باستخدام React و Vite و Tailwind CSS و JavaScript و Supabase، مع تطوير مستمر عبر مشاريع عملية حقيقية.',
      viewProjects: 'استعراض المشاريع',
      contactMe: 'تواصل معي',
      downloadCv: 'تحميل السيرة الذاتية',
      dragHint: 'حرّك المؤشر أو اسحب لاستكشاف المجسم ثلاثي الأبعاد',
      facts: [
        { value: '6', label: 'مشاريع في المعرض' },
        { value: '3', label: 'لغات · EN / FR / AR' },
        { value: '2', label: 'مستودعات عامة موثقة' },
        { value: 'Full-Stack', label: 'مسار تعلّم نشط' },
      ],
    },
    about: {
      index: '01.',
      title: 'نبذة عني',
      lead: 'أنا محمد رحيم، مطوّر ويب أركّز على التعلّم العملي عبر بناء تطبيقات حقيقية قابلة للاستخدام.',
      paragraphs: [
        'بدأت رحلتي مع أساسيات HTML و CSS ثم انتقلت إلى JavaScript وصياغة ES6 والتعامل مع DOM والعمل بـ Git و GitHub، مع توثيق كل مرحلة بتمارين ومشاريع تطبيقية.',
        'أعمل حالياً بشكل أساسي باستخدام React و Vite و Tailwind CSS و Supabase لبناء واجهات متجاوبة متصلة بالمصادقة وقواعد البيانات وواجهات برمجة التطبيقات مثل TMDB و GitHub.',
        'أهتم بوضوح الكود وتنظيم المكونات وجودة تجربة المستخدم ودعم تعدد اللغات بما في ذلك التنسيق السليم للغة العربية من اليمين إلى اليسار (RTL).',
      ],
      pillars: [
        {
          title: 'التعلّم عبر البناء',
          body: 'تحويل مفاهيم ES6 وتمارين DOM إلى تطبيقات متكاملة مثل CINEWORLD و WebDev Master و NOVATRIX E-Commerce.',
        },
        {
          title: 'حل المشكلات عملياً',
          body: 'تقسيم الواجهات إلى مكونات قابلة لإعادة الاستخدام وتدفقات بيانات واضحة يسهل تطويرها وصيانتها.',
        },
        {
          title: 'تجربة متعددة اللغات',
          body: 'تصميم واجهات تحترم القارئ بالعربية والفرنسية والإنجليزية مع تكييف متقن لاتجاه RTL.',
        },
      ],
    },
    skills: {
      index: '02.',
      title: 'المهارات التقنية',
      subtitle: 'نظرة شفافة تميّز بين التقنيات المستخدمة فعلياً في المشاريع وتلك التي أعمل على تعلّمها حالياً.',
      filters: {
        all: 'الكل',
        used: 'مستخدمة في المشاريع',
        learning: 'قيد التعلّم حالياً',
      },
      categories: {
        frontend: 'الواجهات الأمامية',
        backend: 'الخادم وقواعد البيانات',
        tools: 'الأدوات',
        design: 'التصميم والتطوير',
      },
      stageUsed: 'مستخدمة في المشاريع',
      stageLearning: 'قيد التعلّم حالياً',
      countLabel: 'عنصر',
      allCategories: 'الكل',
      usedShort: 'مستخدمة',
      learningShort: 'قيد التعلّم',
      stats: {
        total: 'إجمالي المهارات',
        used: 'مستخدمة في المشاريع',
        learning: 'قيد التعلّم حالياً',
        categories: 'تخصصات رئيسية',
      },
      projectSingular: 'مشروع',
      projectPlural: 'مشاريع',
      emptyCategory: 'لا توجد مهارات مطابقة لهذا الفلتر ضمن هذا التخصص.',
    },
    projects: {
      index: '03.',
      title: 'المشاريع المختارة',
      subtitle: 'تطبيقات ويب ومشاريع تعليمية تشمل التجارة الإلكترونية، منصات التعلّم، اكتشاف الأفلام، أساسيات DOM و ES6.',
      searchPlaceholder: 'ابحث عن مشروع أو تقنية...',
      filters: {
        all: 'الكل',
        fullstack: 'Full-Stack',
        frontend: 'واجهة أمامية',
        educational: 'تعليمي',
      },
      viewProject: 'عرض المشروع',
      sourceCode: 'GitHub',
      liveDemo: 'معاينة حية',
      emptyTitle: 'لا توجد مشاريع مطابقة',
      emptyBody: 'جرّب كلمة بحث أخرى أو أعد ضبط التصفية الحالية.',
      resetFilters: 'إعادة ضبط التصفية',
      filteredBySkill: 'مصفّى حسب المهارة:',
      clearSkill: 'إلغاء',
    },
    details: {
      backToPortfolio: 'العودة إلى المعرض',
      overview: 'نظرة عامة على المشروع',
      keyFeatures: 'المميزات الرئيسية',
      technologies: 'التقنيات المستخدمة',
      architecture: 'ملاحظات التنفيذ',
      linksTitle: 'الروابط الموثقة',
      noPublicRepo: 'لم يتم توثيق رابط المستودع العام بعد.',
      noLiveDemo: 'لا يوجد رابط معاينة مباشرة مضاف حالياً.',
      nextProject: 'المشروع التالي',
      previousProject: 'المشروع السابق',
      domLabTitle: 'تجربة تفاعلية لـ DOM',
      domLabDesc: 'جرّب إضافة العناصر ديناميكياً وتبديل النمط وإعادة الضبط لفهم أساسيات DOM عملياً.',
      domLabInput: 'نص العنصر الجديد',
      domLabAdd: 'إضافة عنصر',
      domLabToggleStyle: 'تبديل التمييز',
      domLabReset: 'إعادة ضبط',
      es6LabTitle: 'تجربة تفاعلية لدوال المصفوفات ES6',
      es6LabDesc: 'بدّل بين العمليات لمشاهدة تأثير الدوال السهمية و filter و map على البيانات.',
      es6LabAll: 'المصفوفة الأصلية',
      es6LabFilter: 'filter(item => item.length >= 6)',
      es6LabUpper: 'map(item => item.toUpperCase())',
    },
    journey: {
      index: '04.',
      title: 'مسار التعلّم',
      subtitle: 'تدرّجي من أساسيات تصميم الويب وصولاً إلى React وتطوير التطبيقات الكاملة.',
      honestyNote: 'يُعرض هذا القسم كمسار تعلّم شخصي وليس كسجل توظيف مهني.',
    },
    github: {
      index: '05.',
      title: 'حساب GitHub',
      subtitle: 'اتصال مباشر بالمستودعات العامة لحساب dev-ma-mohamad.',
      visitProfile: 'زيارة حساب GitHub',
      publicRepos: 'المستودعات العامة',
      followers: 'المتابعون',
      following: 'يتابع',
      loading: 'جارٍ تحميل مستودعات GitHub العامة...',
      errorTitle: 'تعذّر الاتصال المباشر بـ GitHub API حالياً',
      errorFallbackNote: 'يتم عرض المستودعين الموثقين في هذا المعرض كمرجع بديل.',
      retry: 'إعادة المحاولة',
      verifiedFallbackBadge: 'مرجع موثق',
      noDescription: 'مستودع برمجي مستضاف على GitHub.',
      openRepo: 'عرض المستودع',
    },
    contact: {
      index: '06.',
      title: 'التواصل',
      subtitle: 'هل ترغب في التعاون أو مناقشة مشروع ويب أو التواصل عبر GitHub؟',
      directTitle: 'قنوات التواصل المباشرة',
      emailLabel: 'البريد الإلكتروني',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      linkedinPendingNote: 'محمد رحيم — يمكن إضافة رابط الحساب عبر VITE_LINKEDIN_URL',
      honestyNote:
        'لا يوجد خادم بريد إلكتروني متصل بهذا الموقع حالياً. يقوم النموذج بالتحقق من بياناتك ثم تجهيز رسالة بريد إلكتروني أو نسخها مباشرة دون الادعاء بإرسالها تلقائياً.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أحمد علي',
      emailInputLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'الموضوع',
      subjectPlaceholder: 'استفسار حول مشروع ويب',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب نبذة مختصرة عن مشروعك أو سؤالك...',
      openEmailApp: 'فتح في تطبيق البريد',
      copyMessage: 'نسخ الرسالة',
      copiedSuccess: 'تم نسخ الرسالة إلى الحافظة',
      validationName: 'يرجى إدخال الاسم (حرفين على الأقل).',
      validationEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      validationSubject: 'يرجى إدخال الموضوع (3 أحرف على الأقل).',
      validationMessage: 'يرجى كتابة رسالة (10 أحرف على الأقل).',
    },
    footer: {
      tagline: 'مطوّر ويب · بناء تطبيقات حديثة ومتجاوبة ومتعددة اللغات.',
      backToTop: 'العودة إلى الأعلى',
      rights: 'جميع الحقوق محفوظة.',
    },
    welcome: {
      greeting: 'مرحباً بك في معرض أعمالي',
      message: 'شكراً لزيارتك — اكتشف مشاريعي ومهاراتي ومسار تطوّري في تطوير الويب.',
      enter: 'الدخول إلى الموقع',
      hint: 'انقر في أي مكان أو اضغط Enter للفتح الآن',
      openingIn: 'يُفتح خلال',
    },
  },
};
