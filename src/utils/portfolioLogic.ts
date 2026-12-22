import type {
  ContactFormErrors,
  ContactFormValues,
  GitHubRepo,
  Language,
  ProjectCategory,
  ProjectItem,
  SkillItem,
  SkillStage,
} from '../types';

export function getDirectionForLanguage(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  query: string,
  lang: Language,
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle[lang],
      project.description[lang],
      ...project.technologies,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterSkills(skills: SkillItem[], stage: 'all' | SkillStage): SkillItem[] {
  if (stage === 'all') {
    return skills;
  }
  return skills.filter((skill) => skill.stage === stage);
}

export function groupSkillsByCategory(skills: SkillItem[]): Record<SkillItem['category'], SkillItem[]> {
  return skills.reduce<Record<SkillItem['category'], SkillItem[]>>(
    (acc, skill) => {
      acc[skill.category].push(skill);
      return acc;
    },
    { frontend: [], backend: [], tools: [], design: [] },
  );
}

const SKILL_TECH_ALIASES: Record<string, string[]> = {
  Internationalization: ['i18n', 'EN / FR / AR (RTL)'],
  'RTL Layout': ['EN / FR / AR (RTL)'],
  '3D Web Experiences': ['Three.js'],
  'API Integration': ['TMDB API'],
};

const SKILL_SEARCH_TERMS: Record<string, string> = {
  Internationalization: 'i18n',
  'RTL Layout': 'RTL',
  '3D Web Experiences': 'Three.js',
  'API Integration': 'API',
};

export function getSkillSearchTerm(skillName: string): string {
  return SKILL_SEARCH_TERMS[skillName] ?? skillName;
}

export function findProjectsForSkill(projects: ProjectItem[], skillName: string): ProjectItem[] {
  const candidates = [skillName, ...(SKILL_TECH_ALIASES[skillName] ?? [])].map((term) =>
    term.toLowerCase(),
  );
  return projects.filter((project) =>
    project.technologies.some((tech) => candidates.includes(tech.toLowerCase())),
  );
}

export function getSkillSummaryStats(skills: SkillItem[]): {
  total: number;
  used: number;
  learning: number;
  categories: number;
} {
  let used = 0;
  let learning = 0;
  const categorySet = new Set<SkillItem['category']>();

  for (const skill of skills) {
    categorySet.add(skill.category);
    if (skill.stage === 'used') used += 1;
    else learning += 1;
  }

  return {
    total: skills.length,
    used,
    learning,
    categories: categorySet.size,
  };
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'name';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'email';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'subject';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'message';
  }

  return errors;
}

export function buildMailtoUrl(recipient: string, values: ContactFormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `${values.message.trim()}\n\n---\nFrom: ${values.name.trim()} (${values.email.trim()})`,
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function formatMessageForClipboard(values: ContactFormValues): string {
  return [
    `Subject: ${values.subject.trim()}`,
    `From: ${values.name.trim()} <${values.email.trim()}>`,
    '',
    values.message.trim(),
  ].join('\n');
}

export const VERIFIED_FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'movie-streaming-platform',
    description:
      'CINEWORLD — Movie and TV discovery platform using TMDB API and Supabase with Arabic, French, and English support.',
    html_url: 'https://github.com/dev-ma-mohamad/movie-streaming-platform',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '',
    fork: false,
    verifiedFallback: true,
  },
  {
    id: 2,
    name: 'NAJM_ES6_SPRINT01',
    description:
      'Educational JavaScript ES6 exercises covering variables, functions, arrow functions, template literals, and array methods.',
    html_url: 'https://github.com/dev-ma-mohamad/NAJM_ES6_SPRINT01',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '',
    fork: false,
    verifiedFallback: true,
  },
];

export function sortAndLimitRepos(repos: GitHubRepo[], limit = 6): GitHubRepo[] {
  return [...repos]
    .filter((repo) => !repo.fork)
    .sort((a, b) => {
      const timeA = a.updated_at ? Date.parse(a.updated_at) : 0;
      const timeB = b.updated_at ? Date.parse(b.updated_at) : 0;
      return timeB - timeA;
    })
    .slice(0, limit);
}

export function getAdjacentProjects(projects: ProjectItem[], slug: string): {
  previous: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  const previous = projects[(index - 1 + projects.length) % projects.length] ?? null;
  const next = projects[(index + 1) % projects.length] ?? null;
  return { previous, next };
}
