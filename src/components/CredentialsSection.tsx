import { useState } from 'react';
import { ExternalLink, GraduationCap, Mic } from 'lucide-react';
import { TALKS } from '../data/portfolio';

type TalkFilter = 'all' | 'talk' | 'lecture';

const BADGE_CLASSES = {
  sky: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  violet: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
};

export function CredentialsSection() {
  const [filter, setFilter] = useState<TalkFilter>('all');

  const visibleTalks = filter === 'all' ? TALKS : TALKS.filter((t) => t.category === filter);

  return (
    <section id="credentials" className="border-t border-slate-200 py-16 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Credentials &amp; Teaching</span>
          </div>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Education, Guest Lectures &amp; Sessions
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="glass-card rounded-2xl border border-slate-200/80 p-6 dark:border-slate-800/90">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">IIIT Dharwad</h3>
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  M.Tech – AI &amp; Data Science · Aug 2025 – Jul 2027
                </div>
              </div>
              <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                Postgrad
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Thesis: <em className="text-slate-800 dark:text-slate-200">Cloud Cost Optimiser</em> — multi-signal cloud anomaly detection (Isolation Forest / LSTM / RF) paired with RL and a policy-gated AI remediation agent.
            </p>
          </article>

          <article className="glass-card rounded-2xl border border-slate-200/80 p-6 dark:border-slate-800/90">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Sri Eshwar College of Engineering
                </h3>
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  B.E. – Computer &amp; Communication Engg · 2019 – 2023
                </div>
              </div>
              <span className="rounded-md bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                GPA: 8.91/10
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Smart India Hackathon Semi-Finalist (2020), CCE Department President (2020–21), Hacktoberfest Contributor (2024), and Rashtrapati Scout Award (2017).
            </p>
          </article>
        </div>

        <div className="mt-10 mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Talks, Guest Lectures, Classes &amp; Sessions
          </h3>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `All (${TALKS.length})` },
                { id: 'talk', label: 'Conference & Tech Talks' },
                { id: 'lecture', label: 'Guest Lectures & Classes' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-sky-400 bg-sky-400 text-slate-950'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleTalks.map((talk) => (
            <article
              key={talk.title}
              className="glass-card flex flex-col gap-3 rounded-2xl border border-slate-200/80 p-5 transition hover:-translate-y-0.5 hover:border-sky-400/50 dark:border-slate-800/90"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Mic className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                  <span>{talk.venue}</span>
                </div>
                <span className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${BADGE_CLASSES[talk.badgeTone]}`}>
                  {talk.badge}
                </span>
              </div>

              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{talk.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">{talk.description}</p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {talk.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-100/70 px-2 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {talk.links && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {talk.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
