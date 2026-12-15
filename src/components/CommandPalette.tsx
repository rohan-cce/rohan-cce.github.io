import { useEffect, useState } from 'react';
import { ArrowRight, Copy, Download, ExternalLink, Search, SunMoon, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onOpenContact: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: string;
  action: () => void;
}

export function CommandPalette({ open, onClose, onToggleTheme, onCopyEmail, onOpenContact }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const navigateTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const commands: CommandItem[] = [
    { id: 'overview', label: 'Jump to Overview & Architecture', group: 'Navigate', action: () => navigateTo('#top') },
    { id: 'experience', label: 'Jump to Experience (3.5+ yrs + 1 yr)', group: 'Navigate', action: () => navigateTo('#experience') },
    { id: 'skills', label: 'Jump to Skills Matrix', group: 'Navigate', action: () => navigateTo('#skills') },
    { id: 'projects', label: 'Jump to Projects & Hackathons', group: 'Navigate', action: () => navigateTo('#projects') },
    { id: 'github-feed', label: 'Jump to Recent GitHub Repos', group: 'Navigate', action: () => navigateTo('#github-feed') },
    { id: 'credentials', label: 'Jump to Education, Lectures & Sessions', group: 'Navigate', action: () => navigateTo('#credentials') },
    { id: 'linkedin-posts', label: 'Jump to Featured LinkedIn Posts', group: 'Navigate', action: () => navigateTo('#linkedin-posts') },
    { id: 'archive', label: 'Jump to 2020 Archive', group: 'Navigate', action: () => navigateTo('#archive') },
    {
      id: 'contact',
      label: 'Open Recruiter / Hackathon Contact Drawer',
      group: 'Actions',
      action: () => {
        onClose();
        onOpenContact();
      },
    },
    {
      id: 'resume',
      label: 'Download Resume (Rohan_Jagadeeswaran.pdf)',
      group: 'Actions',
      action: () => {
        onClose();
        const a = document.createElement('a');
        a.href = PROFILE.resumeUrl;
        a.download = 'Rohan_Jagadeeswaran.pdf';
        a.click();
      },
    },
    {
      id: 'email',
      label: `Copy Email (${PROFILE.email})`,
      group: 'Actions',
      action: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: 'theme',
      label: 'Toggle Dark / Light Theme',
      group: 'Actions',
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile',
      group: 'External',
      action: () => {
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'github',
      label: 'Open GitHub (rohan-cce)',
      group: 'External',
      action: () => {
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0b1120]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or section..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-slate-500">No matching commands.</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-sky-500/10 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
              >
                <span className="flex items-center gap-2.5">
                  {item.id === 'resume' ? (
                    <Download className="h-3.5 w-3.5 text-sky-500" />
                  ) : item.id === 'email' ? (
                    <Copy className="h-3.5 w-3.5 text-emerald-500" />
                  ) : item.id === 'theme' ? (
                    <SunMoon className="h-3.5 w-3.5 text-indigo-400" />
                  ) : item.group === 'External' ? (
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  )}
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{item.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

