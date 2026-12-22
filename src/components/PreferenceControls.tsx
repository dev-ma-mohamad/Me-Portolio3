import { Globe, Moon, Sun } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import type { Language } from '../types';

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

export function PreferenceControls() {
  const { language, setLanguage, theme, toggleTheme, t } = usePreferences();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        role="group"
        aria-label={t.controls.languageLabel}
        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white/80 p-1 dark:border-white/10 dark:bg-white/5"
      >
        <Globe className="mx-1.5 h-3.5 w-3.5 shrink-0 text-neutral-500 dark:text-neutral-400" aria-hidden="true" />
        {LANG_OPTIONS.map((option) => {
          const active = language === option.code;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLanguage(option.code)}
              aria-pressed={active}
              className={`min-h-[30px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                  : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t.controls.themeToggle}
        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
      >
        {theme === 'dark' ? (
          <>
            <Sun className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>{t.controls.light}</span>
          </>
        ) : (
          <>
            <Moon className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            <span>{t.controls.dark}</span>
          </>
        )}
      </button>
    </div>
  );
}
