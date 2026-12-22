import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

interface RevealTextProps {
  text: string;
  className?: string;
  /** Play immediately on mount (for above-the-fold Hero) instead of waiting for scroll */
  immediate?: boolean;
  /** Optional stagger delay before the first word starts */
  delay?: number;
  /** Optional per-word stagger in seconds */
  stagger?: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Masked upward word-by-word reveal.
 * Splits strictly by whitespace words so Arabic RTL ligatures always stay connected.
 * Observes the outer un-clipped container so words masked at y: 108% reliably trigger.
 */
export function RevealText({
  text,
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.055,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const shouldReveal = immediate || isInView;

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pt-[0.08em] -mt-[0.08em] pb-[0.22em] -mb-[0.22em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%', opacity: 0.001 }}
            animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.001 }}
            transition={{
              duration: 0.52,
              delay: shouldReveal ? delay + index * stagger : 0,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface RoleTypewriterProps {
  /** Role string separated by · (e.g. "Web Developer · Frontend Developer · Full-Stack Developer") */
  rolesText: string;
  dir: 'ltr' | 'rtl';
  className?: string;
}

/**
 * Rotating developer role headline with crisp emerald cursor.
 * Uses character typing for LTR languages and whole-phrase slide/fade for Arabic RTL
 * so Arabic letters remain properly connected.
 */
export function RoleTypewriter({ rolesText, dir, className = '' }: RoleTypewriterProps) {
  const prefersReducedMotion = useReducedMotion();
  const roles = useMemo(
    () =>
      rolesText
        .split(/\s*·\s*/)
        .map((item) => item.trim())
        .filter(Boolean),
    [rolesText],
  );

  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Reset cleanly when language / rolesText changes
  useEffect(() => {
    setRoleIndex(0);
    setCharCount(0);
    setDeleting(false);
  }, [rolesText]);

  // Arabic RTL: cycle full connected phrases smoothly every 2.8s
  useEffect(() => {
    if (prefersReducedMotion || roles.length <= 1 || dir !== 'rtl') return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [dir, prefersReducedMotion, roles.length]);

  // Latin LTR: crisp typewriter loop
  useEffect(() => {
    if (prefersReducedMotion || roles.length === 0 || dir === 'rtl') return;

    const current = roles[roleIndex % roles.length];
    let delay = deleting ? 36 : 62;

    if (!deleting && charCount === current.length) {
      delay = 1900;
    } else if (deleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, dir, prefersReducedMotion, roleIndex, roles]);

  if (prefersReducedMotion || roles.length === 0) {
    return <span className={className}>{rolesText}</span>;
  }

  const currentRole = roles[roleIndex % roles.length];

  if (dir === 'rtl') {
    return (
      <span className={`inline-flex min-h-[1.5em] items-center gap-1.5 ${className}`} aria-label={rolesText}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentRole}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="inline-block"
          >
            {currentRole}
          </motion.span>
        </AnimatePresence>
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.95, repeat: Infinity, times: [0, 0.49, 0.5, 1] }}
          className="inline-block h-[1.05em] w-[2px] bg-emerald-600 align-middle dark:bg-emerald-400"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex min-h-[1.5em] items-center ${className}`} aria-label={rolesText}>
      <span>{currentRole.slice(0, charCount)}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 0.95, repeat: Infinity, times: [0, 0.49, 0.5, 1] }}
        className="ms-1 inline-block h-[1.05em] w-[2px] bg-emerald-600 align-middle dark:bg-emerald-400"
      />
    </span>
  );
}
