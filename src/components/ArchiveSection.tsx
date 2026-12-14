import { Archive, ExternalLink } from 'lucide-react';
import { ARCHIVE_ITEMS } from '../data/portfolio';

export function ArchiveSection() {
  return (
    <section id="archive" className="border-t border-slate-200 py-14 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Archive className="h-3.5 w-3.5" />
            <span>2020 Archive</span>
          </div>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">Archive</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Early college CLI experiments from 2020.
          </p>

          <div className="mt-4 grid gap-4">
            {ARCHIVE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.description}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                >
                  <span>{item.linkLabel}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

