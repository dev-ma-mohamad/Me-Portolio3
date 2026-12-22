import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Plus, RotateCcw } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { RevealText } from '../components/AnimatedText';
import { ProjectImage } from '../components/ProjectImage';
import { usePreferences } from '../context/PreferencesContext';
import { PROJECTS } from '../data/projects';
import { getAdjacentProjects } from '../utils/portfolioLogic';

const INITIAL_DOM_NODES = ['header', 'main', 'article', 'footer'];
const ES6_SAMPLE = ['react', 'vite', 'javascript', 'html', 'supabase', 'css'];

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { language, dir, t } = usePreferences();

  const project = PROJECTS.find((item) => item.slug === slug);

  // Interactive DOM Lab state
  const [domNodes, setDomNodes] = useState<string[]>(INITIAL_DOM_NODES);
  const [nodeInput, setNodeInput] = useState('');
  const [highlightNodes, setHighlightNodes] = useState(false);

  // Interactive ES6 Lab state
  const [es6Mode, setEs6Mode] = useState<'all' | 'filter' | 'upper'>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setDomNodes(INITIAL_DOM_NODES);
    setNodeInput('');
    setHighlightNodes(false);
    setEs6Mode('all');

    const defaultTitle = 'Mohamed Rahim — RAHIM | Web Developer Portfolio';
    if (project) {
      document.title = `${project.title} — Mohamed Rahim | RAHIM`;
    }
    return () => {
      document.title = defaultTitle;
    };
  }, [slug, project]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const { previous, next } = getAdjacentProjects(PROJECTS, project.slug);
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const handleAddNode = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nodeInput.trim();
    if (!cleaned) return;
    setDomNodes((prev) => [...prev, cleaned]);
    setNodeInput('');
  };

  const es6Result =
    es6Mode === 'filter'
      ? ES6_SAMPLE.filter((item) => item.length >= 6)
      : es6Mode === 'upper'
        ? ES6_SAMPLE.map((item) => item.toUpperCase())
        : ES6_SAMPLE;

  return (
    <main className="bg-[#F8F8F8] py-12 lg:py-16 dark:bg-[#080808]">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-emerald-600 dark:text-neutral-300 dark:hover:text-emerald-400"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.details.backToPortfolio}</span>
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {project.status[language]}
          </p>

          <h1
            className="font-display mt-3 text-balance font-bold tracking-tight text-neutral-950 dark:text-white"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)', lineHeight: 1.08 }}
          >
            <span dir="ltr" className="inline-block">
              <RevealText text={project.title} immediate delay={0.04} stagger={0.05} />
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            {project.subtitle[language]}
          </p>

          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-neutral-200 bg-[#0A0A0A] dark:border-white/10">
            <ProjectImage
              src={project.image}
              alt={`${project.title} visual showcase`}
              title={project.title}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Main Narrative */}
            <div className="space-y-10 lg:col-span-8">
              <section>
                <h2 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                  <RevealText text={t.details.overview} />
                </h2>
                <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {project.longDescription[language]}
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                  <RevealText text={t.details.keyFeatures} />
                </h2>
                <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/10 dark:border-white/10">
                  {project.features[language].map((feature) => (
                    <li
                      key={feature}
                      className="py-3.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-200"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                  <RevealText text={t.details.architecture} />
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {project.architectureNotes[language]}
                </p>
              </section>

              {/* Real interactive playground for DOM Learning Project */}
              {project.interactiveDemo === 'dom-lab' && (
                <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#121212]">
                  <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                    {t.details.domLabTitle}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {t.details.domLabDesc}
                  </p>

                  <form onSubmit={handleAddNode} className="mt-5 flex flex-wrap gap-2">
                    <label htmlFor="dom-node-input" className="sr-only">
                      {t.details.domLabInput}
                    </label>
                    <input
                      id="dom-node-input"
                      type="text"
                      value={nodeInput}
                      onChange={(e) => setNodeInput(e.target.value)}
                      placeholder={t.details.domLabInput}
                      className="min-h-[40px] flex-1 rounded-lg border border-neutral-200 bg-[#F8F8F8] px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#080808] dark:text-white"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.details.domLabAdd}</span>
                    </button>
                  </form>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setHighlightNodes((prev) => !prev)}
                      className="min-h-[36px] cursor-pointer rounded-lg border border-neutral-300 px-3.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/10"
                    >
                      {t.details.domLabToggleStyle}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDomNodes(INITIAL_DOM_NODES);
                        setHighlightNodes(false);
                      }}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 px-3.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/10"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.details.domLabReset}</span>
                    </button>
                  </div>

                  <ul
                    data-testid="dom-lab-list"
                    className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                  >
                    {domNodes.map((node, i) => (
                      <li
                        key={`${node}-${i}`}
                        className={`rounded-lg border px-3 py-2 font-mono text-xs transition-colors ${
                          highlightNodes
                            ? 'border-emerald-500 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-neutral-200 bg-[#F8F8F8] text-neutral-700 dark:border-white/10 dark:bg-[#080808] dark:text-neutral-300'
                        }`}
                      >
                        &lt;{node}&gt;
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Real interactive playground for NAJM ES6 Sprint 01 */}
              {project.interactiveDemo === 'es6-lab' && (
                <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#121212]">
                  <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                    {t.details.es6LabTitle}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {t.details.es6LabDesc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setEs6Mode('all')}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 font-mono text-xs font-medium transition-colors ${
                        es6Mode === 'all'
                          ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                          : 'border border-neutral-300 text-neutral-700 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white/10'
                      }`}
                    >
                      {t.details.es6LabAll}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEs6Mode('filter')}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 font-mono text-xs font-medium transition-colors ${
                        es6Mode === 'filter'
                          ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                          : 'border border-neutral-300 text-neutral-700 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white/10'
                      }`}
                    >
                      {t.details.es6LabFilter}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEs6Mode('upper')}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 font-mono text-xs font-medium transition-colors ${
                        es6Mode === 'upper'
                          ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                          : 'border border-neutral-300 text-neutral-700 hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white/10'
                      }`}
                    >
                      {t.details.es6LabUpper}
                    </button>
                  </div>

                  <pre className="mt-5 overflow-x-auto rounded-lg border border-neutral-200 bg-[#F8F8F8] p-4 font-mono text-xs text-neutral-800 dark:border-white/10 dark:bg-[#080808] dark:text-emerald-200">
                    {JSON.stringify(es6Result, null, 2)}
                  </pre>
                </section>
              )}
            </div>

            {/* Sidebar Metadata */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#121212]">
                <h2 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                  {t.details.technologies}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-[#121212]">
                <h2 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                  {t.details.linksTitle}
                </h2>

                <div className="mt-4 space-y-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg bg-emerald-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>{t.projects.sourceCode}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.details.noPublicRepo}
                    </p>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border border-neutral-300 px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
                    >
                      <span>{t.projects.liveDemo}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {t.details.noLiveDemo}
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>

          {/* Adjacent Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-14 grid gap-4 border-t border-neutral-200 pt-8 sm:grid-cols-2 dark:border-white/10"
          >
            {previous && (
              <Link
                to={`/projects/${previous.slug}`}
                className="flex flex-col rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#121212] dark:hover:border-emerald-500/40"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.details.previousProject}</span>
                </span>
                <span className="font-display mt-2 text-lg font-semibold text-neutral-950 dark:text-white">
                  {previous.title}
                </span>
              </Link>
            )}

            {next && (
              <Link
                to={`/projects/${next.slug}`}
                className="flex flex-col items-end rounded-xl border border-neutral-200 bg-white p-5 text-end transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#121212] dark:hover:border-emerald-500/40"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <span>{t.details.nextProject}</span>
                  <ForwardIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-display mt-2 text-lg font-semibold text-neutral-950 dark:text-white">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        </motion.article>
      </div>
    </main>
  );
}

export default ProjectDetails;
