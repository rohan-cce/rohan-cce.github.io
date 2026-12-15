import { useState } from 'react';
import { Briefcase, Check, Copy, Download, ExternalLink, Mail, MapPin, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ContactDrawer({ open, onClose }: ContactDrawerProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('Senior Fullstack / DevOps / AI Role');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Ignore clipboard errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic}${company ? ` — ${company}` : ''}`);
    const body = encodeURIComponent(
      `Hi Rohan,\n\n${message || 'I came across your portfolio and would love to connect.'}\n\nBest,\n${name || 'Recruiter / Teammate'}${company ? `\n${company}` : ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter and hackathon contact drawer"
    >
      <div
        className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#080d1a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
              Available for Opportunities
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Get in Touch</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact drawer"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-sky-400 dark:border-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Snapshot */}
        <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Briefcase className="h-4 w-4 shrink-0 text-sky-500" />
            <span>
              <strong>3.5+ yrs full-time</strong> (SAP Ariba) + <strong>1 yr intern</strong> (Quinbay)
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>{PROFILE.location} · Open to Full-Time &amp; Hackathons</span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="flex items-center gap-2 font-mono text-slate-700 dark:text-slate-300">
              <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
              <span>{PROFILE.email}</span>
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Quick links */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={PROFILE.resumeUrl}
            download
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-2 text-xs font-semibold text-slate-950"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:text-slate-200"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:text-slate-200"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Message Form */}
        <form onSubmit={handleSendMail} className="mt-6 flex flex-1 flex-col gap-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Topic
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <option>Senior Fullstack / DevOps / AI Role</option>
              <option>Hackathon Team / Collaboration</option>
              <option>Guest Lecture / Tech Talk</option>
              <option>Open Source / General Inquiry</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Company / Team
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Message
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role details, hackathon idea, or a quick hello..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <button
            type="submit"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-500 to-emerald-400 py-2.5 text-sm font-semibold text-slate-950 shadow-md transition hover:brightness-105"
          >
            <Send className="h-4 w-4" />
            <span>Open in Email Client</span>
          </button>
        </form>
      </div>
    </div>
  );
}
