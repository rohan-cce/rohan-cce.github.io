import { useState } from 'react';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';

const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'fullstack', label: 'Fullstack & Java' },
  { id: 'devops', label: 'DevOps & Security' },
  { id: 'hackathon', label: 'Hackathons & Streak' },
];

const BADGE_CLASSES = {
  sky: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  violet: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
  slate: 'bg-slate-500/15 text-slate-700 dark:text-slate-300',
};

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeTab === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(activeTab));

  return (
    <section id="projects" className="border-t border-slate-200 py-16 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Selected Work</span>
          </div>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Projects, Hackathons &amp; Open Source
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Applied AI thesis research, agentic SRE tooling, microservices, zero-dependency Java libraries, and hackathon prototypes.
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {PROJECT_TABS.map((tab) => {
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

        <div className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/85 p-6 transition hover:-translate-y-0.5 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{project.title}</h3>
                  <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{project.subtitle}</div>
                </div>
                <span
                  className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${BADGE_CLASSES[project.badgeTone]}`}
                >
                  {project.badge}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-100/70 px-2 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.link && (
                <div className="pt-1">
                  <a
                    href={project.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    <span>{project.link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

