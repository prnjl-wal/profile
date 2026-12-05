import { useEffect, useState } from 'react';
import { Bot } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CareerExplorer } from './components/CareerExplorer';
import { AIPrioritizationLab } from './components/AIPrioritizationLab';
import { SkillsMatrix } from './components/SkillsMatrix';
import { PersonalSection } from './components/PersonalSection';
import { ContactFooter } from './components/ContactFooter';
import { RagAssistantModal } from './components/RagAssistantModal';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('pa-theme') === 'dark';
  });
  const [ragOpen, setRagOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('pa-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pa-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setCommandOpen(false);
        setRagOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="min-h-screen bg-alabaster text-ink transition-colors duration-300 dark:bg-obsidian dark:text-slate-100">
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((d) => !d)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenRag={() => setRagOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className={resumeOpen ? 'no-print' : ''}>
        <HeroSection
          onOpenRag={() => setRagOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <CareerExplorer />
        <AIPrioritizationLab />
        <SkillsMatrix />
        <PersonalSection />
      </main>

      <div className={resumeOpen ? 'no-print' : ''}>
        <ContactFooter onNotify={showToast} />
      </div>

      {/* Floating AI Twin Quick Launcher */}
      <button
        type="button"
        onClick={() => setRagOpen(true)}
        className="no-print fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-cobalt-500/30 bg-cobalt-600 px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-cobalt-600/30 transition hover:-translate-y-0.5 hover:bg-cobalt-700"
        title="Ask Pranjal's AI Profile Twin"
      >
        <Bot className="h-4 w-4" />
        <span className="hidden sm:inline">Ask AI Twin</span>
      </button>

      {/* Modals */}
      <RagAssistantModal open={ragOpen} onClose={() => setRagOpen(false)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((d) => !d)}
        onOpenRag={() => setRagOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onNotify={showToast}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Toast Feedback */}
      {toast && (
        <div className="no-print fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 font-mono text-xs font-medium text-white shadow-lg dark:bg-cobalt-600">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
