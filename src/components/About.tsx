import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { RevealText } from './AnimatedText';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

export function About() {
  const { theme, t } = usePreferences();

  return (
    <section
      id="about"
      className="overflow-hidden border-b border-neutral-200/80 bg-white py-20 lg:py-24 dark:border-white/10 dark:bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive 3D Visual Showcase */}
          <div className="min-h-[360px] min-w-0 lg:col-span-5 lg:min-h-[420px]">
            <Suspense
              fallback={
                <div className="flex h-full min-h-[360px] w-full items-center justify-center rounded-2xl border border-neutral-200 bg-[#F2F2F2] dark:border-white/10 dark:bg-[#0A0A0A]">
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">Loading 3D scene...</span>
                </div>
              }
            >
              <HeroScene3D theme={theme} dragHint={t.hero.dragHint} />
            </Suspense>
          </div>

          {/* Bio Narrative Column */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{t.about.index}</span>{' '}
              <RevealText text={t.about.title} />
            </h2>
            <p className="mt-5 text-lg font-medium leading-relaxed text-neutral-900 dark:text-neutral-100">
              {t.about.lead}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-neutral-200 pt-12 md:grid-cols-3 dark:border-white/10">
          {t.about.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <h3 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
