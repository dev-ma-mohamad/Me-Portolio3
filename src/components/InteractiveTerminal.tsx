import { Terminal as TerminalIcon } from 'lucide-react';
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePreferences } from '../context/PreferencesContext';
import {
  executeTerminalCommand,
  getAutocompleteSuggestions,
  type TerminalLine,
} from '../utils/terminalLogic';
import { RevealText } from './AnimatedText';

interface HistoryEntry {
  id: string;
  command: string;
  lines: TerminalLine[];
}

const QUICK_COMMANDS = ['whoami', 'skills', 'projects', 'contact', 'help'] as const;

const COPY = {
  en: {
    label: 'Interactive Console',
    title: 'Explore via terminal',
    subtitle:
      'Run real commands to inspect my profile, filter skills, switch language or theme, or open any project.',
    placeholder: 'Type a command (try: help)',
    hint: 'Tab to autocomplete · ↑/↓ history',
    welcome: 'Welcome to RAHIM interactive shell. Type "help" to list commands.',
  },
  fr: {
    label: 'Console interactive',
    title: 'Explorer via le terminal',
    subtitle:
      'Exécutez de vraies commandes pour consulter mon profil, mes compétences, changer de langue ou ouvrir un projet.',
    placeholder: 'Tapez une commande (ex: help)',
    hint: 'Tab pour compléter · ↑/↓ historique',
    welcome: 'Bienvenue sur la console RAHIM. Tapez "help" pour voir les commandes.',
  },
  ar: {
    label: 'طرفية تفاعلية',
    title: 'استكشف البورتفوليو عبر الطرفية',
    subtitle:
      'جرّب أوامر حقيقية لعرض ملفي الشخصي، المهارات، تغيير اللغة أو الثيم، أو فتح أي مشروع مباشرة.',
    placeholder: 'اكتب أمراً (مثال: help)',
    hint: 'Tab للإكمال التلقائي · ↑/↓ السجل',
    welcome: 'مرحباً بك في طرفية RAHIM التفاعلية. اكتب "help" لعرض الأوامر المتاحة.',
  },
} as const;

let entryCounter = 1;

export function InteractiveTerminal() {
  const { language, setLanguage, setTheme } = usePreferences();
  const navigate = useNavigate();
  const c = COPY[language];

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState<number>(-1);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed, language);

    if (result.action.type === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const nextId = `term-${entryCounter++}`;
    setHistory((prev) => [
      ...prev,
      {
        id: nextId,
        command: trimmed,
        lines: result.lines.map((line, i) => ({
          ...line,
          id: `${nextId}-${i}`,
        })),
      },
    ]);
    setCommandLog((prev) => [...prev, trimmed]);
    setLogIndex(-1);
    setInput('');

    switch (result.action.type) {
      case 'navigate':
        window.setTimeout(() => navigate(result.action.type === 'navigate' ? result.action.path : '/'), 180);
        break;
      case 'setLanguage':
        setLanguage(result.action.language);
        break;
      case 'setTheme':
        setTheme(result.action.theme);
        break;
      case 'scroll': {
        const targetId = result.action.sectionId;
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        break;
      }
      case 'none':
        break;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = getAutocompleteSuggestions(input);
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        const nextId = `term-${entryCounter++}`;
        setHistory((prev) => [
          ...prev,
          {
            id: nextId,
            command: input || 'Tab',
            lines: [{ id: `${nextId}-0`, text: matches.join('   '), tone: 'muted' }],
          },
        ]);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandLog.length === 0) return;
      const nextIdx = logIndex === -1 ? commandLog.length - 1 : Math.max(0, logIndex - 1);
      setLogIndex(nextIdx);
      setInput(commandLog[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (logIndex === -1) return;
      const nextIdx = logIndex + 1;
      if (nextIdx >= commandLog.length) {
        setLogIndex(-1);
        setInput('');
      } else {
        setLogIndex(nextIdx);
        setInput(commandLog[nextIdx]);
      }
    }
  };

  return (
    <section
      id="terminal"
      aria-label={c.title}
      className="border-b border-neutral-200 bg-[#F7F7F7] py-16 lg:py-20 dark:border-white/10 dark:bg-[#0B0B0B]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial lead */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <TerminalIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs font-medium">{c.label}</span>
            </div>

            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              <RevealText text={c.title} />
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {c.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    runCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  className="cursor-pointer whitespace-nowrap rounded-md border border-neutral-300 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-neutral-800 transition-colors hover:border-emerald-600 hover:text-emerald-700 dark:border-white/15 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-emerald-500/70 dark:hover:text-emerald-400"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Obsidian Terminal Window */}
          <div className="min-w-0 lg:col-span-8">
            <div
              dir="ltr"
              onClick={() => inputRef.current?.focus()}
              className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#0A0A0A] text-neutral-100 shadow-2xl shadow-black/15 dark:border-white/15 dark:shadow-black/60"
            >
              {/* Minimal window bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#111111] px-4 py-3 text-xs text-neutral-400">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] text-neutral-400">rahim@portfolio:~</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand('clear');
                  }}
                  className="cursor-pointer font-mono text-[11px] text-neutral-400 transition-colors hover:text-white"
                >
                  clear
                </button>
              </div>

              {/* Scrollable output log */}
              <div
                ref={outputRef}
                role="log"
                aria-live="polite"
                className="h-64 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:h-72 sm:px-5 sm:text-[13px]"
              >
                <p className="text-neutral-400">{c.welcome}</p>

                {history.map((entry) => (
                  <div key={entry.id} className="mt-3">
                    <p className="flex items-baseline gap-2">
                      <span className="shrink-0 font-semibold text-emerald-400">rahim@web:~$</span>
                      <span className="break-all text-white">{entry.command}</span>
                    </p>
                    <div className="mt-1 space-y-0.5 ps-0">
                      {entry.lines.map((line) => (
                        <p
                          key={line.id}
                          className={`whitespace-pre-wrap break-words ${
                            line.tone === 'accent'
                              ? 'text-emerald-400'
                              : line.tone === 'error'
                                ? 'text-red-400'
                                : line.tone === 'muted'
                                  ? 'text-neutral-500'
                                  : 'text-neutral-300'
                          }`}
                        >
                          {line.text}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Command input row */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-white/10 bg-[#0F0F0F] px-4 py-3 sm:px-5"
              >
                <label
                  htmlFor="portfolio-terminal-input"
                  className="shrink-0 font-mono text-xs font-semibold text-emerald-400 sm:text-[13px]"
                >
                  rahim@web:~$
                </label>
                <input
                  id="portfolio-terminal-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={c.placeholder}
                  className="min-w-0 flex-1 bg-transparent font-mono text-xs text-white placeholder:text-neutral-500 focus:outline-none sm:text-[13px]"
                />
              </form>
            </div>

            <p className="mt-2.5 text-end font-mono text-[11px] text-neutral-500 dark:text-neutral-500">
              {c.hint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
