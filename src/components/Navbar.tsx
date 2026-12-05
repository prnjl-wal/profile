import React from 'react';
import { Bot, Command, FileText, Moon, Sun, Sparkles } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenRag: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Journey', href: '#journey' },
  { label: 'AI Playbook', href: '#playbook' },
  { label: 'Skills', href: '#skills' },
  { label: 'Personal', href: '#personal' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleTheme,
  onOpenCommand,
  onOpenRag,
  onOpenResume,
}) => {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-900/10 bg-alabaster/80 backdrop-blur-xl dark:border-white/10 dark:bg-obsidian/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Monogram & Brand */}
        <a href="#overview" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-cobalt-600/30 bg-cobalt-600 text-xs font-bold tracking-wider text-white shadow-sm transition-transform group-hover:scale-105">
            PA
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-alabaster bg-amberish-500 dark:border-obsidian" />
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-sm font-bold tracking-tight text-ink dark:text-white">
              Pranjal Agrawal
            </div>
            <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              AI Product Manager · 15 Yrs
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-ink dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenRag}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cobalt-600/30 bg-cobalt-50 px-2.5 py-1.5 text-xs font-semibold text-cobalt-700 transition hover:bg-cobalt-100 dark:border-cobalt-500/30 dark:bg-cobalt-500/15 dark:text-cobalt-100 dark:hover:bg-cobalt-500/25"
            title="Ask Pranjal's AI Twin (RAG Demo)"
          >
            <Bot className="h-3.5 w-3.5" />
            <span>Ask AI Twin</span>
            <Sparkles className="h-3 w-3 text-amberish-600 dark:text-amberish-400" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-900/10 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slatecard dark:text-slate-200 dark:hover:bg-white/10 sm:inline-flex"
            title="View Printable Resume"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-1 rounded-lg border border-slate-900/10 bg-white/70 px-2 py-1.5 font-mono text-[11px] text-slate-500 transition hover:text-ink dark:border-white/10 dark:bg-slatecard/70 dark:text-slate-400 dark:hover:text-white lg:inline-flex"
            title="Command Palette (Ctrl+K)"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-slatecard dark:text-slate-200 dark:hover:bg-white/10"
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun className="h-4 w-4 text-amberish-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
