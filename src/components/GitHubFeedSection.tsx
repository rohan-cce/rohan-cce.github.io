import { ExternalLink, GitBranch, Star } from 'lucide-react';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import { PROFILE } from '../data/portfolio';

export function GitHubFeedSection() {
  const { repos, isLive } = useGitHubRepos();

  return (
    <section id="github-feed" className="border-t border-slate-200 py-14 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
              <GitBranch className="h-3.5 w-3.5" />
              <span>Open Source &amp; Activity</span>
              {isLive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-500">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  LIVE
                </span>
              )}
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Recent GitHub Repositories
            </h2>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-400 sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
          >
            <span>All Repositories</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex min-w-0 flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 p-5 transition hover:-translate-y-0.5 hover:border-sky-400/60 dark:border-slate-800/90"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="truncate font-mono text-sm font-bold text-slate-900 group-hover:text-sky-500 dark:text-slate-100">
                    {repo.name}
                  </h3>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-sky-500" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-sky-400" />
                      <span>{repo.language}</span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    <span>{repo.stars}</span>
                  </span>
                </div>
                <span>Updated {repo.updatedAt}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
