import { useState } from 'react';
import { Command, Download, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'Overview', href: '#top' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Lectures', href: '#credentials' },
  { label: 'Posts', href: '#linkedin-posts' },
];

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette, onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-slate-800/70 dark:bg-[#050811]/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5">
        <a href="#top" className="flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap font-bold tracking-tight sm:gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-emerald-400 font-mono text-xs font-bold text-slate-950 shadow-md shadow-sky-500/20">
            {PROFILE.initials}
          </span>
          <span className="text-sm sm:text-base">{PROFILE.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-sky-500/10 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 font-mono text-xs text-slate-500 transition hover:border-sky-400 hover:text-slate-900 sm:inline-flex dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:text-slate-100"
            title="Open Command Palette (⌘K)"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-400 sm:inline-flex dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
          >
            <Mail className="h-3.5 w-3.5 text-sky-500" />
            <span>Contact</span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-400 to-indigo-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition hover:brightness-105 sm:text-sm"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-[#0b1120]">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-sky-500/10 dark:text-slate-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-sky-400/50 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-600 dark:text-sky-300"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 font-mono text-xs font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-300"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Quick Jump</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
