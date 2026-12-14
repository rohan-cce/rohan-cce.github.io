import { useState } from 'react';
import { Activity, Bot, Cloud, Flame, Globe2, Layers } from 'lucide-react';

type LayerId = 'ai' | 'fullstack' | 'devops';

const LAYERS: Record<
  LayerId,
  {
    title: string;
    tagline: string;
    nodes: { name: string; detail: string }[];
    proof: string;
  }
> = {
  ai: {
    title: 'Applied AI & Agentic Systems Layer',
    tagline: 'From telemetry anomaly detection to policy-gated autonomous remediation',
    nodes: [
      { name: 'Ingest & Normalize', detail: 'FOCUS 1.2 + Sentry/Prometheus' },
      { name: 'ML & Anomaly', detail: 'Isolation Forest · LSTM · Confidence' },
      { name: 'Agentic Bridge', detail: 'MCP Server · Google Cloud ADK · RL' },
    ],
    proof: 'M.Tech Thesis (IIIT Dharwad) + DevCarnival Agentic SRE Live Demo',
  },
  fullstack: {
    title: 'Senior Fullstack & Distributed Services Layer',
    tagline: 'High-throughput APIs, event-driven microservices, and modern web UIs',
    nodes: [
      { name: 'Frontend UI', detail: 'React · TypeScript · Vue.js · Angular' },
      { name: 'API & Domain', detail: 'Java 17/21+ · Spring Boot · Node.js' },
      { name: 'Async & Data', detail: 'Kafka · PostgreSQL · MongoDB · Redis' },
    ],
    proof: 'High-throughput SAP Ariba SES APIs + BliBli Travel + SQL Builder OSS',
  },
  devops: {
    title: 'Multi-Region DevOps, SRE & Observability Layer',
    tagline: 'Zero-downtime global rollouts, K8s automation, and proactive perf gates',
    nodes: [
      { name: 'CI/CD & Infra', detail: 'Azure DevOps · Jenkins · K8s YAML' },
      { name: 'Perf & Quality', detail: 'Gatling (5+ modules) · SonarQube' },
      { name: 'Observability', detail: 'ELK Stack from scratch · SLA Alerts' },
    ],
    proof: 'Zero-downtime deployments across multi-region cloud data centers',
  },
};

const REGIONS = ['US', 'EU', 'KSA', 'IN'];

interface ArchitectureBentoProps {
  theme: 'dark' | 'light';
  streakLabel: string;
  streakLive: boolean;
}

export function ArchitectureBento({ theme, streakLabel, streakLive }: ArchitectureBentoProps) {
  const [activeLayer, setActiveLayer] = useState<LayerId>('ai');
  const current = LAYERS[activeLayer];

  return (
    <section className="py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          {/* Interactive 3-Layer Stack Explorer */}
          <div className="glass-card min-w-0 rounded-3xl border border-slate-200/80 p-5 shadow-xl sm:p-6 dark:border-slate-800/90">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
                <Layers className="h-4 w-4" />
                <span>Interactive System Architecture</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'ai', label: 'AI & Agents', icon: Bot },
                    { id: 'fullstack', label: 'Fullstack', icon: Activity },
                    { id: 'devops', label: 'DevOps / SRE', icon: Cloud },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const isActive = activeLayer === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveLayer(id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 shadow-sm'
                          : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-sky-400/50 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">{current.title}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{current.tagline}</p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {current.nodes.map((node, index) => (
                <div
                  key={node.name}
                  className="relative rounded-2xl border border-slate-200 bg-white/80 p-4 transition hover:border-sky-400/60 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-500">
                    Stage 0{index + 1}
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{node.name}</div>
                  <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">{node.detail}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2 font-mono text-xs text-emerald-700 dark:text-emerald-300">
              <span>Proven in: {current.proof}</span>
            </div>
          </div>

          {/* Right Bento Stack: Global Regions + Live Streak */}
          <div className="grid min-w-0 gap-5">
            <div className="glass-card min-w-0 rounded-3xl border border-slate-200/80 p-5 shadow-xl dark:border-slate-800/90">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <Globe2 className="h-4 w-4" />
                  <span>Multi-Region Production</span>
                </span>
                <span className="font-mono text-xs text-slate-500">Zero-Downtime SLA</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {REGIONS.map((region) => (
                  <div
                    key={region}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 py-2 font-mono text-xs font-bold text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    <span>{region}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                Zero-downtime staged rollouts &amp; ELK observability across multi-region SAP Ariba data centers.
              </p>
            </div>

            <div className="glass-card min-w-0 rounded-3xl border border-slate-200/80 p-5 shadow-xl dark:border-slate-800/90">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-500">
                  <Flame className="h-4 w-4" />
                  <span>Live GitHub &amp; Daily Streak</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                  {streakLive && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />}
                  <span>{streakLabel}</span>
                </span>
              </div>
              <div
                className={`mt-3 overflow-hidden rounded-xl border border-slate-200/70 p-1.5 dark:border-slate-800 ${
                  theme === 'dark' ? 'bg-[#1a1b27]' : 'bg-white'
                }`}
              >
                <img
                  src={`https://github-readme-streak-stats.herokuapp.com/?user=rohan-cce&theme=${theme === 'dark' ? 'tokyonight' : 'default'}&hide_border=true`}
                  alt="Rohan's live GitHub contribution streak stats"
                  loading="lazy"
                  className="h-auto w-full rounded-lg"
                />
              </div>
              <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
                Real-time GitHub streak + live-parsed <code className="font-mono text-sky-500">productivity-hub</code> log.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

