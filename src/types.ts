export type Language = 'en' | 'fr' | 'ar';
export type ThemeMode = 'dark' | 'light';

export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'educational';

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  longDescription: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  status: LocalizedText;
  image: string;
  featured: boolean;
  technologies: string[];
  features: {
    en: string[];
    fr: string[];
    ar: string[];
  };
  architectureNotes: LocalizedText;
  githubUrl: string | null;
  liveUrl: string | null;
  interactiveDemo?: 'dom-lab' | 'es6-lab';
}

export type SkillCategoryKey = 'frontend' | 'backend' | 'tools' | 'design';
export type SkillStage = 'used' | 'learning';

export interface SkillItem {
  name: string;
  category: SkillCategoryKey;
  stage: SkillStage;
  note: LocalizedText;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: LocalizedText;
  description: LocalizedText;
  focus: string[];
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  verifiedFallback?: boolean;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
