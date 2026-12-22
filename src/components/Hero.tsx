import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE } from '../data/profile';
import { RevealText, RoleTypewriter } from './AnimatedText';
import { PreferenceControls } from './PreferenceControls';
import { ProjectImage } from './ProjectImage';

export function Hero() {
  const { dir, t } = usePreferences();
  const CtaArrow = dir === 'rtl' ? ArrowDownLeft : ArrowDownRight;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-200/80 bg-[#F8F8F8] pt-8 pb-14 lg:pt-12 lg:pb-20 dark:border-white/10 dark:bg-[#080808]"
    >
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-600/10 blur-3xl dark:bg-emerald-600/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Compact workspace utility row keeping <header> strictly 3-zone */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/70 pb-5 dark:border-white/10">
          <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{t.hero.kicker}</p>
          <PreferenceControls />
        </div>

        {/* Split-screen hero: bold intro on one side, refined executive portrait on the other */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              <RoleTypewriter rolesText={t.hero.role} dir={dir} />
            </p>

            <h1
              className="font-display mt-4 text-balance font-bold tracking-tight text-neutral-950 dark:text-white"
              style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.25rem)', lineHeight: 1.05 }}
            >
              <span dir="ltr" className="inline-block">
                <RevealText text={PROFILE.name} immediate delay={0.05} stagger={0.09} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300"
            >
              {t.hero.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <span>{t.hero.viewProjects}</span>
                <CtaArrow className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-neutral-300 bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                {t.hero.contactMe}
              </button>

              {PROFILE.cvUrl && (
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-transparent px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white/10"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.downloadCv}</span>
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-5 border-t border-neutral-200/80 pt-6 text-sm text-neutral-600 dark:border-white/10 dark:text-neutral-300"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 whitespace-nowrap text-neutral-500 dark:text-neutral-400">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn · {PROFILE.linkedinLabel}</span>
                </span>
              )}

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex w-full max-w-md flex-col lg:col-span-5 lg:max-w-none"
          >
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-neutral-200 bg-[#080808] shadow-2xl shadow-emerald-950/15 lg:min-h-[460px] dark:border-white/15 dark:shadow-black/50">
              <ProjectImage
                src={PROFILE.portrait}
                alt={`${PROFILE.name} — ${PROFILE.brand}`}
                title={PROFILE.name}
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808]/85 via-[#080808]/35 to-transparent" />
              <figcaption className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 text-xs">
                <span className="font-display text-sm font-semibold text-white">{PROFILE.name}</span>
                <span className="font-medium tracking-wider text-emerald-300">{PROFILE.brand}</span>
              </figcaption>
            </div>
          </motion.figure>
        </div>

        {/* Full-width 4-column summary strip directly below the hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-neutral-200/80 pt-8 md:grid-cols-4 dark:border-white/10">
          {t.hero.facts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.42 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display tabular-nums text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                {fact.value}
              </p>
              <p className="mt-1 text-xs text-neutral-600 sm:text-sm dark:text-neutral-400">{fact.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
