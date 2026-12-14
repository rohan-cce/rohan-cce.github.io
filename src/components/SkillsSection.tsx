import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { SKILL_GROUPS, type SkillCategory } from '../data/portfolio';

const SKILL_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'fullstack', label: 'Backend & Fullstack' },
  { id: 'devops', label: 'DevOps, Cloud & SRE' },
  { id: 'ai', label: 'AI, ML & Agents' },
  { id: 'data', label: 'Databases & Quality' },
];

const BADGE_CLASSES = {
  sky: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  violet: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
  slate: 'bg-slate-500/15 text-slate-700 dark:text-slate-300',
};

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<SkillCategory>('all');

  const visibleGroups =
    activeTab === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((group) => group.category === activeTab);

  return (
    <section id="skills" className="border-t border-slate-200 py-16 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
            <Cpu className="h-3.5 w-3.5" />
            <span>Technical Arsenal</span>
          </div>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Full-Lifecycle Skills Matrix</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Filter by domain to inspect my stack across Fullstack, DevOps/SRE, and Applied AI Systems.
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by domain">
          {SKILL_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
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

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => (
            <article
              key={group.title}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/85 p-5 transition hover:-translate-y-0.5 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{group.title}</h3>
                <span className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${BADGE_CLASSES[group.badgeTone]}`}>
                  {group.badge}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{group.description}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-100/70 px-2 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

