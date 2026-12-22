import { motion } from 'framer-motion';
import { usePreferences } from '../context/PreferencesContext';
import { JOURNEY_MILESTONES } from '../data/journey';
import { RevealText } from './AnimatedText';

export function Experience() {
  const { language, t } = usePreferences();

  return (
    <section
      id="journey"
      className="border-b border-neutral-200/80 bg-[#F8F8F8] py-20 lg:py-24 dark:border-white/10 dark:bg-[#080808]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{t.journey.index}</span>{' '}
            <RevealText text={t.journey.title} />
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            {t.journey.subtitle}
          </p>
          <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">{t.journey.honestyNote}</p>
        </div>

        <ol className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/10 dark:border-white/10">
          {JOURNEY_MILESTONES.map((milestone, index) => (
            <motion.li
              key={milestone.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-2">
                <span className="font-mono tabular-nums text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  {milestone.phase}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                  {milestone.title[language]}
                </h3>
              </div>

              <div className="md:col-span-6">
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {milestone.description[language]}
                </p>
                <p className="mt-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {milestone.focus.join(' · ')}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
