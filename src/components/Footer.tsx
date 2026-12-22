import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE } from '../data/profile';
import { PreferenceControls } from './PreferenceControls';

export function Footer() {
  const { t } = usePreferences();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white py-12 dark:border-white/10 dark:bg-[#040712]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
              {PROFILE.brand} <span className="text-neutral-400">·</span> {PROFILE.name}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {t.footer.tagline}
            </p>
          </div>

          <PreferenceControls />
        </div>

        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-neutral-200 pt-6 text-xs text-neutral-600 sm:flex-row sm:items-center dark:border-white/10 dark:text-neutral-400">
          <p className="tabular-nums">
            © {year} {PROFILE.name}. {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-neutral-500">
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </span>
            )}

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap font-semibold text-neutral-900 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.footer.backToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
