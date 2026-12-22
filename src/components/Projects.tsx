import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePreferences } from '../context/PreferencesContext';
import { PROJECTS } from '../data/projects';
import type { ProjectCategory } from '../types';
import { filterProjects, findProjectsForSkill } from '../utils/portfolioLogic';
import { RevealText } from './AnimatedText';
import { ProjectImage } from './ProjectImage';

interface ProjectsProps {
  externalQuery?: { term: string; nonce: number } | null;
}

export function Projects({ externalQuery }: ProjectsProps) {
  const { language, t } = usePreferences();
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  useEffect(() => {
    if (!externalQuery) return;
    setCategory('all');
    setQuery('');
    setActiveSkill(externalQuery.term);
  }, [externalQuery]);

  const filtered = useMemo(() => {
    if (activeSkill) {
      return findProjectsForSkill(PROJECTS, activeSkill);
    }
    return filterProjects(PROJECTS, category, query, language);
  }, [activeSkill, category, query, language]);

  const filterButtons: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: t.projects.filters.all },
    { key: 'fullstack', label: t.projects.filters.fullstack },
    { key: 'frontend', label: t.projects.filters.frontend },
    { key: 'educational', label: t.projects.filters.educational },
  ];

  return (
    <section
      id="projects"
      className="border-b border-neutral-200/80 bg-white py-20 lg:py-24 dark:border-white/10 dark:bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{t.projects.index}</span>{' '}
            <RevealText text={t.projects.title} />
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Interactive filter bar + search input */}
        <div className="mt-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label={t.projects.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-neutral-200 bg-[#F8F8F8] p-1 dark:border-white/10 dark:bg-[#121212]"
          >
            {filterButtons.map((btn) => {
              const active = category === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => {
                    setActiveSkill(null);
                    setCategory(btn.key);
                  }}
                  aria-pressed={active && !activeSkill}
                  className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 text-xs font-semibold transition-colors ${
                    active && !activeSkill
                      ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                      : 'text-neutral-600 hover:bg-white hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="project-search" className="sr-only">
              {t.projects.searchPlaceholder}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => {
                setActiveSkill(null);
                setQuery(e.target.value);
              }}
              placeholder={t.projects.searchPlaceholder}
              className="min-h-[42px] w-full rounded-lg border border-neutral-200 bg-[#F8F8F8] ps-9 pe-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#121212] dark:text-white dark:placeholder:text-neutral-500"
            />
          </div>
        </div>

        {activeSkill && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
            <span>
              {t.projects.filteredBySkill}{' '}
              <strong className="font-semibold text-neutral-950 dark:text-white">{activeSkill}</strong>
            </span>
            <span className="text-neutral-300 dark:text-neutral-600" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-neutral-500 dark:text-neutral-400">{filtered.length}</span>
            <span className="text-neutral-300 dark:text-neutral-600" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="cursor-pointer font-semibold text-emerald-600 transition-colors hover:underline dark:text-emerald-400"
            >
              {t.projects.clearSkill}
            </button>
          </div>
        )}

        {/* Project grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-neutral-200 bg-[#F8F8F8] p-12 text-center dark:border-white/10 dark:bg-[#121212]">
            <p className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
              {t.projects.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{t.projects.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-emerald-700 px-5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {t.projects.resetFilters}
            </button>
          </div>
        ) : (
          <div data-testid="projects-grid" className="mt-10 grid gap-8 md:grid-cols-2">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                data-testid="project-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#F8F8F8] transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#121212] dark:hover:border-emerald-500/40"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-[#0A0A0A]"
                >
                  <ProjectImage
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle[language]}`}
                    title={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  {/* Quiet unboxed metadata line */}
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {project.status[language]}
                  </p>

                  <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {project.description[language]}
                  </p>

                  {/* Unboxed technology list with typographic separators */}
                  <p className="mt-4 pb-6 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {project.technologies.slice(0, 5).join(' · ')}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5 dark:border-white/10">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      <span>{t.projects.viewProject}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-4 text-xs font-medium">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 whitespace-nowrap text-neutral-700 transition-colors hover:text-emerald-600 dark:text-neutral-300 dark:hover:text-emerald-400"
                        >
                          <span>{t.projects.sourceCode}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 whitespace-nowrap text-neutral-700 transition-colors hover:text-emerald-600 dark:text-neutral-300 dark:hover:text-emerald-400"
                        >
                          <span>{t.projects.liveDemo}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
