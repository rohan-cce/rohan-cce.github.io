import { useState } from 'react';
import { Check, Command, Copy, Download, ExternalLink, Mail, Sparkles, Terminal } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolio';

interface HeroProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenCommandPalette: () => void;
  onOpenContact: () => void;
  streakText: string;
  streakLive: boolean;
}

type RoleLens = 'all' | 'fullstack' | 'devops' | 'ai';

const ROLE_LENSES: Record<RoleLens, { label: string; highlight: string; focusLine: string }> = {
  all: {
    label: 'All-Rounder',
    highlight: 'from cloud infra to AI agents.',
    focusLine: '[Fullstack, Kubernetes, CI/CD, AI/MCP]',
  },
  fullstack: {
    label: 'Senior Fullstack',
    highlight: 'distributed APIs & modern web apps.',
    focusLine: '[Java 21+, Spring Boot, Vue/Angular, Kafka]',
  },
  devops: {
    label: 'DevOps / SRE',
    highlight: 'zero-downtime multi-region infra.',
    focusLine: '[Kubernetes, Azure DevOps, ELK, Gatling]',
  },
  ai: {
    label: 'AI Systems',
    highlight: 'agentic SRE & ML-driven FinOps.',
    focusLine: '[MCP, Google Cloud ADK, Isolation Forest, RL]',
  },
};

export function Hero({ copied, onCopyEmail, onOpenCommandPalette, onOpenContact, streakText, streakLive }: HeroProps) {
  const [lens, setLens] = useState<RoleLens>('all');
  const activeLens = ROLE_LENSES[lens];

  return (
    <header id="top" className="relative overflow-hidden pb-10 pt-14 sm:pt-20">
      {/* Ambient floating aurora orbs */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-5">
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.95fr] lg:gap-10">
          <div className="min-w-0">
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-600 sm:px-3.5 sm:text-xs dark:text-emerald-400">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
              <span className="leading-snug">3.5+ Yrs Full-Time + 1 Yr Intern · Open to Roles &amp; Hackathons</span>
            </div>

            {/* Role Lens Switcher */}
            <div className="mb-4 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <Sparkles className="h-3 w-3 text-sky-400" />
                <span>Lens:</span>
              </span>
              {(Object.keys(ROLE_LENSES) as RoleLens[]).map((key) => {
                const isSelected = lens === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setLens(key)}
                    className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition ${
                      isSelected
                        ? 'bg-sky-500/20 text-sky-600 ring-1 ring-sky-400/60 dark:text-sky-300'
                        : 'text-slate-500 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {ROLE_LENSES[key].label}
                  </button>
                );
              })}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.08] dark:text-slate-50">
              Engineering{' '}
              <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                {activeLens.highlight}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              I'm <strong className="font-semibold text-slate-900 dark:text-slate-100">{PROFILE.name}</strong> —{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">3.5+ years full-time</strong> at{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">SAP Ariba</strong> (distributed multi-region systems) +{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">1 year intern</strong> at Quinbay (BliBli), pursuing an{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">M.Tech in AI &amp; DS at IIIT Dharwad</strong>, and leading open-source engineering at{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">TN JUG</strong>.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-500 to-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:border-emerald-400 dark:text-emerald-300"
              >
                <Mail className="h-4 w-4" />
                <span>Hire / Contact</span>
              </button>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 font-mono text-xs text-slate-500 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-400"
              >
                <Command className="h-3.5 w-3.5" />
                <span>⌘K Quick Jump</span>
              </button>
            </div>
          </div>

          <aside
            aria-label="Engineer profile YAML snapshot"
            className="glass-card min-w-0 overflow-hidden rounded-3xl border border-slate-200/80 shadow-2xl dark:border-slate-800/90"
          >
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-100/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <div className="flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] text-slate-500 sm:text-xs">
                <Terminal className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">rohan@bengaluru:~/profile.yaml</span>
              </div>
            </div>
            <div className="space-y-2 overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]">
              <div>
                <span className="text-sky-500 dark:text-sky-400">experience:</span> 3.5+ yrs full-time + 1 yr intern
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">current:</span> SAP Ariba · Dev Associate &amp; DevOps
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">previous:</span> Quinbay (BliBli) · SDE Intern
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">community:</span> TN JUG · Open Source Lab Lead
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">grad_study:</span> IIIT Dharwad · M.Tech AI &amp; DS
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">thesis:</span>{' '}
                <span className="text-emerald-600 dark:text-emerald-400">Cloud Cost Optimiser (ML + RL/Agent)</span>
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">streak:</span>{' '}
                <span className="text-emerald-600 dark:text-emerald-400">{streakText}</span>{' '}
                <span className="text-slate-400">
                  # productivity-hub {streakLive ? '(live)' : ''}
                </span>
              </div>
              <div>
                <span className="text-sky-500 dark:text-sky-400">active_lens:</span>{' '}
                <span className="text-indigo-500 dark:text-indigo-400">{activeLens.focusLine}</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric) => {
            const displayValue = metric.value.includes('1,388')
              ? streakText.replace('days', 'Days')
              : metric.value;
            return (
              <div
                key={metric.value}
                className="glass-card rounded-2xl border border-slate-200/80 p-4 transition hover:-translate-y-0.5 hover:border-sky-400/60 dark:border-slate-800/90"
              >
                <div className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                  {displayValue}
                </div>
                <div className="mt-1 text-xs leading-snug text-slate-600 sm:text-sm dark:text-slate-400">
                  {metric.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
