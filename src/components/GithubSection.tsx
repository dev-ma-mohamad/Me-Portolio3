import { ExternalLink, GitFork, Github, RefreshCw, Star } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE } from '../data/profile';
import { useGitHubProfile } from '../hooks/useGitHubProfile';
import { RevealText } from './AnimatedText';

export function GithubSection() {
  const { t } = usePreferences();
  const { profile, repos, loading, error, usingFallback, retry } = useGitHubProfile();

  return (
    <section
      id="github"
      className="border-b border-neutral-200/80 bg-white py-20 lg:py-24 dark:border-white/10 dark:bg-[#0D0D0D]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{t.github.index}</span>{' '}
              <RevealText text={t.github.title} />
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.github.subtitle}
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-[#F8F8F8] px-5 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>{t.github.visitProfile}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Live Profile Summary */}
        {profile && !loading && (
          <div className="mt-10 grid gap-6 rounded-2xl border border-neutral-200 bg-[#F8F8F8] p-6 sm:grid-cols-12 sm:items-center dark:border-white/10 dark:bg-[#121212]">
            <div className="flex items-center gap-4 sm:col-span-6">
              <img
                src={profile.avatar_url}
                alt={`${profile.name ?? profile.login} GitHub avatar`}
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-full border border-neutral-200 object-cover dark:border-white/15"
              />
              <div>
                <p className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                  {profile.name || profile.login}
                </p>
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">@{profile.login}</p>
                {profile.bio && (
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{profile.bio}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:col-span-6">
              <div>
                <p className="font-display tabular-nums text-2xl font-bold text-neutral-950 dark:text-white">
                  {profile.public_repos}
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">{t.github.publicRepos}</p>
              </div>
              <div>
                <p className="font-display tabular-nums text-2xl font-bold text-neutral-950 dark:text-white">
                  {profile.followers}
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">{t.github.followers}</p>
              </div>
              <div>
                <p className="font-display tabular-nums text-2xl font-bold text-neutral-950 dark:text-white">
                  {profile.following}
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">{t.github.following}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid gap-6 md:grid-cols-2" aria-live="polite">
            <p className="sr-only">{t.github.loading}</p>
            {[0, 1].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border border-neutral-200 bg-neutral-100 p-6 dark:border-white/10 dark:bg-white/5"
              />
            ))}
          </div>
        )}

        {/* Error notice when falling back to verified references */}
        {!loading && error && usingFallback && (
          <div className="mt-10 flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-[#F8F8F8] p-5 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#121212]">
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">{t.github.errorTitle}</p>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{t.github.errorFallbackNote}</p>
            </div>
            <button
              type="button"
              onClick={retry}
              className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.github.retry}</span>
            </button>
          </div>
        )}

        {/* Repository List */}
        {!loading && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {repos.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-[#F8F8F8] p-6 transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#121212] dark:hover:border-emerald-500/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-mono text-base font-semibold text-neutral-950 dark:text-white">
                    {repo.name}
                  </h3>
                  {repo.verifiedFallback && (
                    <span className="shrink-0 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {t.github.verifiedFallbackBadge}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {repo.description || t.github.noDescription}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-4 text-xs dark:border-white/10">
                  <div className="flex items-center gap-4 text-neutral-600 dark:text-neutral-400">
                    {repo.language && <span>{repo.language}</span>}
                    {!repo.verifiedFallback && (
                      <>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.forks_count}
                        </span>
                      </>
                    )}
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <span>{t.github.openRepo}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
