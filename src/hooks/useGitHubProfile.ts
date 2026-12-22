import { useCallback, useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import type { GitHubProfile, GitHubRepo } from '../types';
import { sortAndLimitRepos, VERIFIED_FALLBACK_REPOS } from '../utils/portfolioLogic';

interface GitHubState {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: boolean;
  usingFallback: boolean;
  retry: () => void;
}

export function useGitHubProfile(): GitHubState {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(false);
      setUsingFallback(false);

      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=12`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error(`GitHub API error: ${profileRes.status}/${reposRes.status}`);
        }

        const profileData = (await profileRes.json()) as GitHubProfile;
        const reposData = (await reposRes.json()) as GitHubRepo[];

        setProfile(profileData);
        const sorted = sortAndLimitRepos(reposData, 6);
        setRepos(sorted.length > 0 ? sorted : VERIFIED_FALLBACK_REPOS);
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
        setError(true);
        setUsingFallback(true);
        setProfile(null);
        setRepos(VERIFIED_FALLBACK_REPOS);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [attempt]);

  return { profile, repos, loading, error, usingFallback, retry };
}
