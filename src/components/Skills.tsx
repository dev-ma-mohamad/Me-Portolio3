import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Compass,
  Database,
  Layout,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { RevealText } from './AnimatedText';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { SkillCategoryKey, SkillStage } from '../types';
import {
  filterSkills,
  findProjectsForSkill,
  getSkillSummaryStats,
  groupSkillsByCategory,
} from '../utils/portfolioLogic';

interface SkillsProps {
  onSelectSkillQuery?: (skillName: string) => void;
}

const CATEGORY_ORDER: SkillCategoryKey[] = ['frontend', 'backend', 'tools', 'design'];

const CATEGORY_META: Record<SkillCategoryKey, { num: string; Icon: LucideIcon }> = {
  frontend: { num: '01', Icon: Layout },
  backend: { num: '02', Icon: Database },
  tools: { num: '03', Icon: Terminal },
  design: { num: '04', Icon: Compass },
};

export function Skills({ onSelectSkillQuery }: SkillsProps) {
  const { dir, language, t } = usePreferences();
  const [stageFilter, setStageFilter] = useState<'all' | SkillStage>('all');
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryKey>('all');

  const LinkArrow = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  const stats = useMemo(() => getSkillSummaryStats(SKILLS), []);
  const allGrouped = useMemo(() => groupSkillsByCategory(SKILLS), []);
  const filteredByStage = useMemo(() => filterSkills(SKILLS, stageFilter), [stageFilter]);
  const groupedFiltered = useMemo(() => groupSkillsByCategory(filteredByStage), [filteredByStage]);

  const projectMatchesBySkill = useMemo(() => {
    const map = new Map<string, number>();
    for (const skill of SKILLS) {
      map.set(skill.name, findProjectsForSkill(PROJECTS, skill.name).length);
    }
    return map;
  }, []);

  const visibleCategories = useMemo(
    () =>
      activeCategory === 'all'
        ? CATEGORY_ORDER.filter((key) => groupedFiltered[key].length > 0)
        : [activeCategory],
    [activeCategory, groupedFiltered],
  );

  const visibleCount = useMemo(
    () =>
      activeCategory === 'all'
        ? filteredByStage.length
        : groupedFiltered[activeCategory].length,
    [activeCategory, filteredByStage.length, groupedFiltered],
  );

  const stageButtons: { key: 'all' | SkillStage; label: string }[] = [
    { key: 'all', label: t.skills.filters.all },
    { key: 'used', label: t.skills.filters.used },
    { key: 'learning', label: t.skills.filters.learning },
  ];

  const categoryTabs: { key: 'all' | SkillCategoryKey; label: string; count: number }[] = [
    { key: 'all', label: t.skills.allCategories, count: filteredByStage.length },
    ...CATEGORY_ORDER.map((key) => ({
      key,
      label: t.skills.categories[key],
      count: groupedFiltered[key].length,
    })),
  ];

  const statItems = [
    { value: stats.total, label: t.skills.stats.total, accent: false },
    { value: stats.used, label: t.skills.stats.used, accent: true },
    { value: stats.learning, label: t.skills.stats.learning, accent: false },
    { value: stats.categories, label: t.skills.stats.categories, accent: false },
  ];

  return (
    <section
      id="skills"
      className="border-b border-neutral-200/80 bg-[#F8F8F8] py-20 lg:py-24 dark:border-white/10 dark:bg-[#080808]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header + Stage Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{t.skills.index}</span>{' '}
              <RevealText text={t.skills.title} />
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.skills.subtitle}
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-2 md:w-auto md:items-end">
            <div
              role="group"
              aria-label={t.skills.title}
              className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-1 dark:border-white/10 dark:bg-[#121212]"
            >
              {stageButtons.map((btn) => {
                const active = stageFilter === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setStageFilter(btn.key)}
                    aria-pressed={active}
                    className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 text-[11px] font-semibold transition-colors sm:px-3.5 sm:text-xs ${
                      active
                        ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
            <p className="tabular-nums text-xs text-neutral-500 dark:text-neutral-400">
              {visibleCount} {t.skills.countLabel}
            </p>
          </div>
        </div>

        {/* Truthful summary strip echoing Hero rhythm */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-y border-neutral-200/80 py-6 md:grid-cols-4 dark:border-white/10">
          {statItems.map((item) => (
            <div key={item.label}>
              <p
                className={`font-display tabular-nums text-2xl font-bold tracking-tight sm:text-3xl ${
                  item.accent ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-950 dark:text-white'
                }`}
              >
                {item.value}
              </p>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Clean underline discipline tabs */}
        <div
          role="tablist"
          aria-label={t.skills.title}
          className="mt-8 flex items-center gap-6 overflow-x-auto border-b border-neutral-200/80 dark:border-white/10"
        >
          {categoryTabs.map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-3.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-neutral-950 dark:text-white'
                    : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ms-1.5 tabular-nums text-xs text-neutral-400 dark:text-neutral-500">
                  {tab.count}
                </span>
                {active && (
                  <motion.span
                    layoutId="skills-discipline-underline"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-600 dark:bg-emerald-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric editorial discipline bands with hairline-ruled skill matrix */}
        <div className="divide-y divide-neutral-200/80 dark:divide-white/10">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCategories.map((categoryKey) => {
              const items = groupedFiltered[categoryKey];
              const fullCategoryItems = allGrouped[categoryKey];
              const usedInCategory = fullCategoryItems.filter((s) => s.stage === 'used').length;
              const learningInCategory = fullCategoryItems.length - usedInCategory;
              const usedRatio =
                fullCategoryItems.length > 0
                  ? Math.round((usedInCategory / fullCategoryItems.length) * 100)
                  : 0;

              const { num, Icon } = CATEGORY_META[categoryKey];

              return (
                <motion.div
                  key={categoryKey}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
                >
                  {/* Left discipline rail */}
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-24">
                      <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums text-xs font-medium">{num}</span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl dark:text-white">
                        {t.skills.categories[categoryKey]}
                      </h3>

                      <p className="mt-2 tabular-nums text-xs text-neutral-600 dark:text-neutral-400">
                        <span>
                          {usedInCategory} {t.skills.usedShort}
                        </span>
                        <span className="mx-2 text-neutral-300 dark:text-neutral-600" aria-hidden="true">
                          ·
                        </span>
                        <span>
                          {learningInCategory} {t.skills.learningShort}
                        </span>
                      </p>

                      {/* Truthful proportional ratio bar (used vs learning count) */}
                      <div
                        className="mt-4 h-1 w-full max-w-[200px] overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                          style={{ width: `${usedRatio}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right hairline-ruled skill matrix */}
                  <div className="min-w-0 lg:col-span-8">
                    {items.length === 0 ? (
                      <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-10 text-sm text-neutral-600 dark:border-white/10 dark:bg-[#121212] dark:text-neutral-400">
                        {t.skills.emptyCategory}
                      </div>
                    ) : (
                      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200/80 sm:grid-cols-2 dark:border-white/10 dark:bg-white/10">
                        {items.map((skill) => {
                          const matchCount = projectMatchesBySkill.get(skill.name) ?? 0;
                          const isUsed = skill.stage === 'used';
                          const matchLabel =
                            matchCount === 1
                              ? `1 ${t.skills.projectSingular}`
                              : `${matchCount} ${t.skills.projectPlural}`;

                          return (
                            <li
                              key={skill.name}
                              className="group flex flex-col justify-between bg-white p-5 transition-colors hover:bg-emerald-50/40 sm:p-6 dark:bg-[#121212] dark:hover:bg-[#181818]"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-3">
                                  <span
                                    dir="ltr"
                                    className="font-display text-sm font-semibold text-neutral-950 dark:text-white"
                                  >
                                    {skill.name}
                                  </span>
                                  <span
                                    className={`shrink-0 whitespace-nowrap text-xs font-medium ${
                                      isUsed
                                        ? 'text-emerald-700 dark:text-emerald-400'
                                        : 'text-neutral-500 dark:text-neutral-400'
                                    }`}
                                  >
                                    {isUsed ? t.skills.usedShort : t.skills.learningShort}
                                  </span>
                                </div>

                                <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                                  {skill.note[language]}
                                </p>
                              </div>

                              {matchCount > 0 && onSelectSkillQuery && (
                                <button
                                  type="button"
                                  onClick={() => onSelectSkillQuery(skill.name)}
                                  className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1 text-xs font-medium text-neutral-600 transition-colors hover:text-emerald-600 dark:text-neutral-400 dark:hover:text-emerald-400"
                                >
                                  <span className="tabular-nums">{matchLabel}</span>
                                  <LinkArrow
                                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                            </li>
                          );
                        })}
                        {items.length % 2 === 1 && (
                          <li
                            aria-hidden="true"
                            className="hidden bg-white sm:block dark:bg-[#121212]"
                          />
                        )}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
