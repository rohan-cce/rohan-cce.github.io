import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 text-sm text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
        <div>
          <strong className="font-semibold text-slate-900 dark:text-slate-200">{PROFILE.name}</strong> · Senior Fullstack · DevOps · AI Systems · {PROFILE.location}
        </div>
        <div className="flex flex-wrap gap-5">
          <a href={`mailto:${PROFILE.email}`} className="transition hover:text-sky-500">
            {PROFILE.email}
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-sky-500">
            LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-sky-500">
            GitHub
          </a>
          <a href={PROFILE.resumeUrl} download className="transition hover:text-sky-500">
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  );
}

