import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-slate-200 py-16 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Track Record · 3.5+ Yrs Full-Time + 1 Yr Intern</span>
          </div>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Experience &amp; Leadership</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Production ownership across distributed Java/Spring backends, multi-region Kubernetes &amp; CI/CD, observability, and open-source engineering.
          </p>
        </div>

        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="rounded-2xl border border-slate-200 bg-white/85 p-6 transition hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{exp.role}</h3>
                  <div className="text-sm font-semibold text-sky-600 dark:text-sky-400">
                    {exp.company} · <span className="font-normal text-slate-500">{exp.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    {exp.type}
                  </span>
                  <span className="rounded-md border border-slate-200 px-2.5 py-1 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

