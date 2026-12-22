import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE } from '../data/profile';

const WELCOME_SESSION_KEY = 'rahim_welcome_seen';
const COUNTDOWN_SECONDS = 5;
const DOOR_OPEN_DURATION_MS = 980;
const DOOR_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

type GatePhase = 'closed' | 'opening' | 'done';

function shouldShowInitially(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('welcome') === '1') return true;
  if (params.get('autostart') === '1') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(WELCOME_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export function LoadingScreen() {
  const { dir, t } = usePreferences();
  const [phase, setPhase] = useState<GatePhase>(() => (shouldShowInitially() ? 'closed' : 'done'));
  const [secondsLeft, setSecondsLeft] = useState<number>(COUNTDOWN_SECONDS);

  const openDoors = useCallback(() => {
    setPhase((prev) => {
      if (prev !== 'closed') return prev;
      try {
        window.sessionStorage.setItem(WELCOME_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors inside restricted iframes
      }
      return 'opening';
    });
  }, []);

  // Countdown tick (5s -> 0s) while doors are closed
  useEffect(() => {
    if (phase !== 'closed') return;

    const tickId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(tickId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const openTimer = window.setTimeout(openDoors, COUNTDOWN_SECONDS * 1000);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === 'Escape' || event.key === ' ') {
        event.preventDefault();
        openDoors();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearInterval(tickId);
      window.clearTimeout(openTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDoors, phase]);

  // Unmount cleanly after door split animation finishes
  useEffect(() => {
    if (phase !== 'opening') return;
    const doneTimer = window.setTimeout(() => setPhase('done'), DOOR_OPEN_DURATION_MS + 120);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (phase === 'done') {
    return null;
  }

  const isOpening = phase === 'opening';
  const EnterIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-label={t.welcome.greeting}
      onClick={openDoors}
      className={`fixed inset-0 z-50 overflow-hidden ${
        isOpening ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Left Door Leaf */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: isOpening ? '-100%' : '0%' }}
        transition={{ duration: 0.9, delay: isOpening ? 0.1 : 0, ease: DOOR_EASE }}
        className="hairline-grid absolute inset-y-0 left-0 w-1/2 border-r border-emerald-500/40 bg-[#080808] shadow-[16px_0_48px_rgba(0,0,0,0.8)] will-change-transform"
      />

      {/* Right Door Leaf */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: isOpening ? '100%' : '0%' }}
        transition={{ duration: 0.9, delay: isOpening ? 0.1 : 0, ease: DOOR_EASE }}
        className="hairline-grid absolute inset-y-0 right-0 w-1/2 border-l border-emerald-500/40 bg-[#080808] shadow-[-16px_0_48px_rgba(0,0,0,0.8)] will-change-transform"
      />

      {/* Subtle emerald seam glow behind the card, splits cleanly as doors open */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.8 }}
        animate={isOpening ? { opacity: 0 } : { opacity: 0.8 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-emerald-400 to-transparent"
      />

      {/* Center Welcome Panel: Portrait + Message + Live 5s Timer */}
      <motion.div
        dir={dir}
        initial={{ opacity: 1, scale: 1, y: 0 }}
        animate={
          isOpening
            ? { opacity: 0, scale: 1.04, y: -10 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex h-full w-full items-center justify-center px-6"
      >
        <div className="relative flex max-w-lg flex-col items-center rounded-2xl border border-emerald-500/25 bg-[#0A0A0A] bg-[radial-gradient(circle_at_50%_18%,rgba(16,185,129,0.14),transparent_58%)] px-8 py-9 text-center shadow-2xl shadow-black/80 sm:px-10 sm:py-10">
          {/* Refined Portrait */}
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-emerald-500/70 bg-[#121212] shadow-lg shadow-emerald-950/60 sm:h-32 sm:w-32">
            <img
              src={PROFILE.portrait}
              alt={`${PROFILE.name} — ${PROFILE.brand}`}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <p className="mt-5 text-sm font-semibold text-emerald-400">
            {t.welcome.greeting}
          </p>

          <h2
            dir="ltr"
            className="font-display mt-2 font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(2.1rem, 5vw, 3.2rem)', lineHeight: 1.05 }}
          >
            {PROFILE.brand}
          </h2>

          <p dir="ltr" className="mt-1 text-xs font-medium tracking-wide text-neutral-400">
            {PROFILE.name}
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-200 sm:text-base">
            {t.welcome.message}
          </p>

          {/* Live 5s Countdown Timer & Progress Bar */}
          <div className="mt-6 flex w-full max-w-xs flex-col items-center gap-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-300">
              <span>{t.welcome.openingIn}</span>
              <span
                dir="ltr"
                data-testid="welcome-countdown"
                className="tabular-nums font-mono text-sm font-semibold text-emerald-400"
              >
                {secondsLeft}s
              </span>
            </div>

            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: COUNTDOWN_SECONDS, ease: 'linear' }}
                style={{ transformOrigin: dir === 'rtl' ? 'right center' : 'left center' }}
                className="h-full w-full bg-emerald-500"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openDoors();
            }}
            className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-emerald-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
          >
            <span>{t.welcome.enter}</span>
            <EnterIcon className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="mt-3 text-[11px] text-neutral-500">{t.welcome.hint}</p>
        </div>
      </motion.div>
    </div>
  );
}
