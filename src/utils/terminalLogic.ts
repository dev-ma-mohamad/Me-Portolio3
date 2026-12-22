import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Language, ThemeMode } from '../types';
import { getSkillSummaryStats } from './portfolioLogic';

export type TerminalLineTone = 'default' | 'muted' | 'accent' | 'error';

export interface TerminalLine {
  id: string;
  text: string;
  tone?: TerminalLineTone;
}

export type TerminalAction =
  | { type: 'none' }
  | { type: 'clear' }
  | { type: 'navigate'; path: string }
  | { type: 'setLanguage'; language: Language }
  | { type: 'setTheme'; theme: ThemeMode }
  | { type: 'scroll'; sectionId: string };

export interface TerminalCommandResult {
  lines: Omit<TerminalLine, 'id'>[];
  action: TerminalAction;
}

export const TERMINAL_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'open',
  'github',
  'contact',
  'lang',
  'theme',
  'clear',
] as const;

export function getAutocompleteSuggestions(input: string): string[] {
  const trimmed = input.trimStart().toLowerCase();
  if (!trimmed) return [...TERMINAL_COMMANDS];

  if (trimmed.startsWith('open ')) {
    const partial = trimmed.slice(5).trim();
    return PROJECTS.filter((p) => p.slug.toLowerCase().startsWith(partial)).map(
      (p) => `open ${p.slug}`,
    );
  }

  if (trimmed.startsWith('lang ')) {
    const partial = trimmed.slice(5).trim();
    return (['en', 'fr', 'ar'] as Language[])
      .filter((code) => code.startsWith(partial))
      .map((code) => `lang ${code}`);
  }

  if (trimmed.startsWith('theme ')) {
    const partial = trimmed.slice(6).trim();
    return (['dark', 'light'] as ThemeMode[])
      .filter((mode) => mode.startsWith(partial))
      .map((mode) => `theme ${mode}`);
  }

  return TERMINAL_COMMANDS.filter((cmd) => cmd.startsWith(trimmed));
}

export function executeTerminalCommand(
  rawInput: string,
  lang: Language,
): TerminalCommandResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { lines: [], action: { type: 'none' } };
  }

  const [cmdRaw, ...args] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = args.join(' ').toLowerCase();

  switch (cmd) {
    case 'help':
      return {
        lines: [
          { text: 'Available commands:', tone: 'accent' },
          { text: '  whoami              Show profile summary' },
          { text: '  about               Read short bio & jump to About' },
          { text: '  skills [used|learn] List skills used in projects or learning' },
          { text: '  projects            List portfolio projects and slugs' },
          { text: '  open <slug>         Open a project case study page' },
          { text: '  github              Display verified GitHub profile URL' },
          { text: '  contact             Display direct email & jump to Contact' },
          { text: '  lang <en|fr|ar>     Switch language (supports Arabic RTL)' },
          { text: '  theme <dark|light>  Switch color theme' },
          { text: '  clear               Clear terminal output' },
        ],
        action: { type: 'none' },
      };

    case 'whoami':
      return {
        lines: [
          { text: `${PROFILE.name} (${PROFILE.brand})`, tone: 'accent' },
          { text: 'Role: Web Developer · Frontend · Full-Stack' },
          { text: `GitHub: ${PROFILE.githubUsername}` },
          { text: `Email: ${PROFILE.email}` },
        ],
        action: { type: 'none' },
      };

    case 'about':
      return {
        lines: [
          {
            text:
              lang === 'fr'
                ? 'Mohamed Rahim — Développeur web concentré sur des applications concrètes avec React, Vite, Tailwind CSS et Supabase.'
                : lang === 'ar'
                  ? 'محمد رحيم — مطوّر ويب يركز على بناء تطبيقات حقيقية باستخدام React و Vite و Tailwind CSS و Supabase.'
                  : 'Mohamed Rahim — Web developer focused on building real, responsive, multilingual apps with React, Vite, Tailwind CSS, and Supabase.',
          },
          { text: 'Scrolled to #about', tone: 'muted' },
        ],
        action: { type: 'scroll', sectionId: 'about' },
      };

    case 'skills': {
      const stats = getSkillSummaryStats(SKILLS);
      const wantUsed = arg === 'used';
      const wantLearn = arg === 'learn' || arg === 'learning';

      if (wantUsed) {
        const list = SKILLS.filter((s) => s.stage === 'used').map((s) => s.name);
        return {
          lines: [
            { text: `Used in projects (${list.length}):`, tone: 'accent' },
            { text: `  ${list.join(', ')}` },
          ],
          action: { type: 'none' },
        };
      }

      if (wantLearn) {
        const list = SKILLS.filter((s) => s.stage === 'learning').map((s) => s.name);
        return {
          lines: [
            { text: `Currently learning (${list.length}):`, tone: 'accent' },
            { text: `  ${list.join(', ')}` },
          ],
          action: { type: 'none' },
        };
      }

      return {
        lines: [
          {
            text: `${stats.total} skills · ${stats.used} used in projects · ${stats.learning} currently learning`,
            tone: 'accent',
          },
          {
            text: `  Used:     ${SKILLS.filter((s) => s.stage === 'used')
              .slice(0, 8)
              .map((s) => s.name)
              .join(', ')}, ...`,
          },
          {
            text: `  Learning: ${SKILLS.filter((s) => s.stage === 'learning')
              .map((s) => s.name)
              .join(', ')}`,
          },
          { text: 'Tip: run "skills used" or "skills learn" for full lists.', tone: 'muted' },
        ],
        action: { type: 'none' },
      };
    }

    case 'projects':
      return {
        lines: [
          { text: `Portfolio projects (${PROJECTS.length}):`, tone: 'accent' },
          ...PROJECTS.map((project) => ({
            text: `  ${project.slug.padEnd(20)} ${project.title}${project.githubUrl ? ' [verified repo]' : ''}`,
          })),
          { text: 'Tip: run "open <slug>" to view project details.', tone: 'muted' },
        ],
        action: { type: 'none' },
      };

    case 'open': {
      if (!arg) {
        return {
          lines: [
            { text: 'Usage: open <slug> (e.g. open cineworld)', tone: 'error' },
            { text: `Valid slugs: ${PROJECTS.map((p) => p.slug).join(', ')}`, tone: 'muted' },
          ],
          action: { type: 'none' },
        };
      }
      const match = PROJECTS.find(
        (p) => p.slug.toLowerCase() === arg || p.title.toLowerCase() === arg,
      );
      if (!match) {
        return {
          lines: [
            { text: `Project not found: "${arg}"`, tone: 'error' },
            { text: `Run "projects" to list valid slugs.`, tone: 'muted' },
          ],
          action: { type: 'none' },
        };
      }
      return {
        lines: [{ text: `Opening ${match.title}...`, tone: 'accent' }],
        action: { type: 'navigate', path: `/projects/${match.slug}` },
      };
    }

    case 'github':
      return {
        lines: [
          { text: `GitHub profile: ${PROFILE.githubUrl}`, tone: 'accent' },
          { text: `Verified repos: movie-streaming-platform, NAJM_ES6_SPRINT01` },
          { text: 'Scrolled to #github', tone: 'muted' },
        ],
        action: { type: 'scroll', sectionId: 'github' },
      };

    case 'contact':
      return {
        lines: [
          { text: `Email:  ${PROFILE.email}`, tone: 'accent' },
          { text: `GitHub: ${PROFILE.githubUrl}` },
          { text: 'Scrolled to #contact', tone: 'muted' },
        ],
        action: { type: 'scroll', sectionId: 'contact' },
      };

    case 'lang': {
      if (arg === 'en' || arg === 'fr' || arg === 'ar') {
        return {
          lines: [{ text: `Language switched to ${arg.toUpperCase()}.`, tone: 'accent' }],
          action: { type: 'setLanguage', language: arg },
        };
      }
      return {
        lines: [{ text: 'Usage: lang <en|fr|ar>', tone: 'error' }],
        action: { type: 'none' },
      };
    }

    case 'theme': {
      if (arg === 'dark' || arg === 'light') {
        return {
          lines: [{ text: `Theme switched to ${arg}.`, tone: 'accent' }],
          action: { type: 'setTheme', theme: arg },
        };
      }
      return {
        lines: [{ text: 'Usage: theme <dark|light>', tone: 'error' }],
        action: { type: 'none' },
      };
    }

    case 'clear':
      return { lines: [], action: { type: 'clear' } };

    default:
      return {
        lines: [
          { text: `Command not found: "${cmd}"`, tone: 'error' },
          { text: 'Type "help" to see available commands.', tone: 'muted' },
        ],
        action: { type: 'none' },
      };
  }
}
