import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  Copy,
  Layers,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';

interface HeroSectionProps {
  onOpenRag: () => void;
  onOpenResume: () => void;
}

const LENS_MODES = [
  {
    id: 'ai-pm',
    label: 'AI Product Leader',
    badge: '2021 – Present · Bank of America',
    headline: 'Enterprise AI Risk & ML Fraud Systems',
    bullets: [
      'Launched AI-powered risk assessment tool improving compliance & ops efficiency',
      'Deployed ML fraud detection at high-volume banking scale',
      '120+ user stories/qtr · -35% backlog grooming cycle time over 18 months',
    ],
    tags: ['RAG', 'Agentic AI', 'Responsible AI', 'Product Roadmaps', 'Jira'],
  },
  {
    id: 'systems',
    label: 'Systems Architect',
    badge: '2010 – 2021 · Cadence, Vodafone, HCL',
    headline: '10+ Years Mission-Critical SAN/NAS & Client Demos',
    bullets: [
      'Authored HLD, LLD, and SOW blueprints & led prospective client demos',
      'Orchestrated NetApp 7-mode → C-mode datacenter transitions & DR drills',
      'Managed EMC VMAX, Clariion, VNX & NetApp FAS 3000/6000 clusters',
    ],
    tags: ['HLD / LLD / SOW', 'NetApp ONTAP', 'EMC VMAX/VNX', 'DR & SLA Rigor'],
  },
  {
    id: 'next',
    label: 'FinTech Vision',
    badge: 'Next Chapter · Target: HighRadius',
    headline: 'Autonomous Finance & FinTech Product Velocity',
    bullets: [
      'Combining strategic AI roadmaps with regulated banking compliance rigor',
      'Applying RAG, AI Agents & Virtual Assistants to financial workflows',
      'Pairing UX analysis (Hotjar, Figma, SQL) with rapid cross-team execution',
    ],
    tags: ['HighRadius Target', 'FinTech AI', 'UX & SQL', 'AI Agents'],
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRag, onOpenResume }) => {
  const [activeLens, setActiveLens] = useState<(typeof LENS_MODES)[number]['id']>('ai-pm');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentLens = LENS_MODES.find((l) => l.id === activeLens) ?? LENS_MODES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="overview" className="blueprint-grid relative overflow-hidden border-b border-slate-900/10 dark:border-white/10">
      {/* Subtle Architectural Glow */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-cobalt-500/10 blur-3xl dark:bg-cobalt-500/15" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amberish-500/10 blur-3xl dark:bg-amberish-500/10" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity & Core Narrative */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-slatecard/90 dark:text-slate-300">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>AI Product Manager @ Bank of America</span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MapPin className="h-3 w-3 text-cobalt-600 dark:text-cobalt-400" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl dark:text-white">
              Pranjal Agrawal
            </h1>
            <p className="mt-3 font-display text-xl font-medium text-cobalt-700 sm:text-2xl dark:text-cobalt-400">
              Turning 15 years of systems &amp; banking rigor into Responsible AI products.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.summary}
            </p>

            {/* Target Statement Banner */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amberish-500/30 bg-amberish-500/10 px-4 py-3 text-sm text-slate-800 dark:border-amberish-400/20 dark:bg-amberish-500/10 dark:text-amberish-100">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-amberish-600 dark:text-amberish-400" />
              <span>{PROFILE.targetRole}</span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenRag}
                className="inline-flex items-center gap-2 rounded-xl bg-cobalt-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cobalt-600/20 transition hover:-translate-y-0.5 hover:bg-cobalt-700"
              >
                <Bot className="h-4 w-4" />
                Interrogate AI Profile Twin
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-slate-50 dark:border-white/15 dark:bg-slatecard dark:text-white dark:hover:bg-white/10"
              >
                View Printable CV
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-transparent px-4 py-3 font-mono text-xs font-medium text-slate-600 transition hover:bg-slate-900/5 hover:text-ink dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Career Lens Switcher */}
          <div className="lg:col-span-5">
            <div className="hairline-card overflow-hidden rounded-2xl shadow-xl shadow-slate-900/5 dark:shadow-black/30">
              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-slate-900/10 bg-slate-50/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Terminal className="h-3.5 w-3.5 text-cobalt-600 dark:text-cobalt-400" />
                  <span>PROFILE_LENS // INTERACTIVE</span>
                </div>
                <span className="rounded-md bg-cobalt-600/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cobalt-700 dark:bg-cobalt-500/20 dark:text-cobalt-300">
                  B.E. CS · 2008
                </span>
              </div>

              {/* Mode Selector Tabs */}
              <div className="grid grid-cols-3 gap-1 border-b border-slate-900/10 bg-slate-100/70 p-1.5 dark:border-white/10 dark:bg-black/20">
                {LENS_MODES.map((mode) => {
                  const isActive = mode.id === activeLens;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveLens(mode.id)}
                      className={`rounded-lg px-2 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-white text-cobalt-700 shadow-sm dark:bg-slatecard dark:text-cobalt-300'
                          : 'text-slate-600 hover:text-ink dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Lens Content */}
              <div className="p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-amberish-600 dark:text-amberish-400">
                  <Layers className="h-3.5 w-3.5" />
                  {currentLens.badge}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-ink dark:text-white">
                  {currentLens.headline}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {currentLens.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600 dark:text-cobalt-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {currentLens.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-900/10 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Metric Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="hairline-card rounded-xl p-4 transition hover:border-cobalt-600/40 dark:hover:border-cobalt-400/40"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {metric.label}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl dark:text-white">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{metric.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
