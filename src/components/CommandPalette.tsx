import React, { useEffect, useState } from 'react';
import { Bot, Copy, FileText, Moon, Navigation, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profileData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenRag: () => void;
  onOpenResume: () => void;
  onNotify: (msg: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  darkMode,
  onToggleTheme,
  onOpenRag,
  onOpenResume,
  onNotify,
}) => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!open) setSearch('');
  }, [open]);

  if (!open) return null;

  const actions = [
    {
      id: 'ai-twin',
      label: "Open Pranjal's AI Profile Twin (RAG)",
      category: 'Interactive',
      icon: <Bot className="h-4 w-4 text-cobalt-600 dark:text-cobalt-400" />,
      run: () => {
        onClose();
        onOpenRag();
      },
    },
    {
      id: 'resume',
      label: 'View & Print ATS Resume',
      category: 'Document',
      icon: <FileText className="h-4 w-4 text-amberish-600 dark:text-amberish-400" />,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'theme',
      label: darkMode ? 'Switch to Light Mode (Paper & Cobalt)' : 'Switch to Dark Mode (Midnight Obsidian)',
      category: 'Appearance',
      icon: darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'copy-email',
      label: `Copy Email (${PROFILE.email})`,
      category: 'Contact',
      icon: <Copy className="h-4 w-4" />,
      run: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          onNotify(`Copied ${PROFILE.email}`);
        } catch {
          onNotify(PROFILE.email);
        }
        onClose();
      },
    },
    {
      id: 'copy-phone',
      label: `Copy Phone (${PROFILE.phone})`,
      category: 'Contact',
      icon: <Copy className="h-4 w-4" />,
      run: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.phone);
          onNotify(`Copied ${PROFILE.phone}`);
        } catch {
          onNotify(PROFILE.phone);
        }
        onClose();
      },
    },
    ...[
      { label: 'Jump to Overview', href: '#overview' },
      { label: 'Jump to Career Journey (2010–Present)', href: '#journey' },
      { label: 'Jump to AI Prioritization Simulator', href: '#playbook' },
      { label: 'Jump to Skills Matrix', href: '#skills' },
      { label: 'Jump to Personal & Roots', href: '#personal' },
      { label: 'Jump to Contact', href: '#contact' },
    ].map((nav) => ({
      id: nav.href,
      label: nav.label,
      category: 'Navigate',
      icon: <Navigation className="h-4 w-4 text-slate-400" />,
      run: () => {
        onClose();
        document.querySelector(nav.href)?.scrollIntoView({ behavior: 'smooth' });
      },
    })),
  ].filter((a) => a.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-900/15 bg-white shadow-2xl dark:border-white/15 dark:bg-slatecard"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-900/10 px-4 py-3 dark:border-white/10">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a command or section..."
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"
            aria-label="Close Command Palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 divide-y divide-slate-900/5 overflow-y-auto p-2 dark:divide-white/5">
          {actions.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">No matching commands.</div>
          ) : (
            actions.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={act.run}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <div className="flex items-center gap-3 text-ink dark:text-slate-200">
                  {act.icon}
                  <span className="font-medium">{act.label}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {act.category}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
