import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { TRANSLATIONS } from '../data/translations';
import type { Language, ThemeMode } from '../types';
import { getDirectionForLanguage } from '../utils/portfolioLogic';

interface PreferencesContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  dir: 'ltr' | 'rtl';
  t: (typeof TRANSLATIONS)['en'];
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const LANG_STORAGE_KEY = 'novatrix_lang';
const THEME_STORAGE_KEY = 'novatrix_theme';

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return 'en';
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return 'dark';
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);

  const dir = getDirectionForLanguage(language);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language, dir]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      language,
      setLanguage: (lang) => setLanguageState(lang),
      theme,
      toggleTheme: () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
      setTheme: (nextTheme) => setThemeState(nextTheme),
      dir,
      t: TRANSLATIONS[language],
    }),
    [language, theme, dir],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
