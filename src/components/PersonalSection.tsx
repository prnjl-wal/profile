import React, { useState } from 'react';
import { Compass, HeartHandshake, MapPin, Sparkles, UserCheck } from 'lucide-react';
import { JOURNEY_STOPS, PERSONAL_PILLARS } from '../data/profileData';

const PERSONAL_RHYTHMS = [
  {
    id: 'mindset',
    tab: 'Leadership Mindset',
    quote:
      'Great AI products are equal parts customer empathy, data rigor, and operational humility.',
    points: [
      'Translate ambiguous regulatory and business goals into crisp user stories engineers love building.',
      'Champion Responsible AI practices so compliance and velocity strengthen each other instead of colliding.',
      'Mentor cross-functional peers transitioning from engineering or operations into product thinking.',
    ],
  },
  {
    id: 'daily',
    tab: 'Builder Habits',
    quote:
      'Staying hands-on with Figma prototypes, SQL queries, and RAG agents keeps product intuition sharp.',
    points: [
      'Start complex problems with user research & Hotjar behavioral funnels before writing a single ticket.',
      'Prototype UI concepts rapidly in Figma to align stakeholders in minutes instead of weeks.',
      'Track emerging Agentic AI workflows & virtual assistant architectures for real FinTech utility.',
    ],
  },
  {
    id: 'roots',
    tab: 'Life & Roots',
    quote:
      'From engineering classrooms in Bhopal to enterprise banking in Gurgaon—every city shaped how I lead.',
    points: [
      'Based in Gurgaon, India — collaborating across NCR, Pune, and global engineering hubs.',
      '15-year habit of structured documentation (HLD/LLD/SOW → Confluence) paired with human storytelling.',
      'Always open to thoughtful conversations on AI Product Management, FinTech, and systems architecture.',
    ],
  },
];

export const PersonalSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>(JOURNEY_STOPS[3].city);
  const [activePillarId, setActivePillarId] = useState<string>(PERSONAL_PILLARS[0].id);
  const [activeRhythmId, setActiveRhythmId] = useState<string>(PERSONAL_RHYTHMS[0].id);

  const activeStop = JOURNEY_STOPS.find((s) => s.city === selectedCity) ?? JOURNEY_STOPS[3];
  const activePillar = PERSONAL_PILLARS.find((p) => p.id === activePillarId) ?? PERSONAL_PILLARS[0];
  const activeRhythm = PERSONAL_RHYTHMS.find((r) => r.id === activeRhythmId) ?? PERSONAL_RHYTHMS[0];

  return (
    <section id="personal" className="blueprint-grid border-b border-slate-900/10 py-16 sm:py-24 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-700 dark:text-cobalt-400">
            04 · Personal &amp; Human Perspective
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl dark:text-white">
            Beyond the Resume: Roots, Principles &amp; Curiosity
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Explore the cities, personal convictions, and builder habits behind Pranjal Agrawal&apos;s 15-year journey.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive India Route Map (4 Cities) */}
          <div className="hairline-card rounded-2xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4 text-amberish-600 dark:text-amberish-400" />
                Geographic Journey (2008 – Present)
              </div>
              <span className="font-mono text-[11px] text-slate-400">Click city pin</span>
            </div>

            {/* Stylized Architectural Route Canvas */}
            <div className="relative mt-4 h-64 w-full overflow-hidden rounded-xl border border-slate-900/10 bg-slate-50/90 dark:border-white/10 dark:bg-obsidian/80">
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-label="Career route across India">
                {/* Subtle Latitude / Longitude Grid */}
                <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" className="text-slate-200 dark:text-white/5" strokeWidth="0.4" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" className="text-slate-200 dark:text-white/5" strokeWidth="0.4" />
                <line x1="0" y1="75" x2="100" y2="75" stroke="currentColor" className="text-slate-200 dark:text-white/5" strokeWidth="0.4" />
                <line x1="25" y1="0" x2="25" y2="100" stroke="currentColor" className="text-slate-200 dark:text-white/5" strokeWidth="0.4" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" className="text-slate-200 dark:text-white/5" strokeWidth="0.4" />
                <line x1="75" y1="0" x2="75" y2="100" stroke="currentColor" className="text-slate-200 dark:text-white/5" strokeWidth="0.4" />

                {/* Route Path: Bhopal -> Noida -> Pune -> Gurgaon */}
                <path
                  d="M 42 54 L 56 26 L 30 74 L 46 24"
                  fill="none"
                  stroke="#6F4521"
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                  opacity="0.75"
                />
              </svg>

              {JOURNEY_STOPS.map((stop, index) => {
                const isActive = stop.city === activeStop.city;
                return (
                  <button
                    key={stop.city}
                    type="button"
                    onClick={() => setSelectedCity(stop.city)}
                    style={{ left: `${stop.coords.x}%`, top: `${stop.coords.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all ${
                      isActive ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm ${
                        isActive
                          ? 'border-cobalt-600 bg-cobalt-600 text-white'
                          : 'border-slate-900/15 bg-white text-ink dark:border-white/20 dark:bg-slatecard dark:text-white'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-75">0{index + 1}</span>
                      <span>{stop.city}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stop Details */}
            <div className="mt-4 rounded-xl border border-slate-900/10 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-ink dark:text-white">
                  {activeStop.city}
                </span>
                <span className="font-mono text-xs text-cobalt-700 dark:text-cobalt-400">
                  {activeStop.years}
                </span>
              </div>
              <div className="mt-1 text-xs font-semibold text-amberish-600 dark:text-amberish-400">
                {activeStop.role}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {activeStop.milestone}
              </p>
            </div>
          </div>

          {/* Right: Interactive Personal Pillars & Builder Rhythm */}
          <div className="space-y-6 lg:col-span-7">
            {/* 4 Pillars Selector */}
            <div className="hairline-card rounded-2xl p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <Compass className="h-4 w-4 text-cobalt-600 dark:text-cobalt-400" />
                Personal Principles &amp; Philosophy
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PERSONAL_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition ${
                        isActive
                          ? 'border-cobalt-600 bg-cobalt-600 text-white'
                          : 'border-slate-900/10 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                      }`}
                    >
                      <div className={`font-mono text-[10px] ${isActive ? 'text-cobalt-100' : 'text-slate-400'}`}>
                        {pillar.label.split(' · ')[0]}
                      </div>
                      <div className="mt-0.5 font-display text-xs font-bold leading-snug">
                        {pillar.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-900/10 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-obsidian/60">
                <div className="font-display text-lg font-bold text-ink dark:text-white">
                  {activePillar.title}
                </div>
                <p className="mt-1 text-sm font-medium text-cobalt-700 dark:text-cobalt-400">
                  {activePillar.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activePillar.detail}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activePillar.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-900/10 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-slatecard dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Human Side / Personal Rhythm Tabs */}
            <div className="hairline-card rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <HeartHandshake className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  How I Work &amp; Think
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PERSONAL_RHYTHMS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveRhythmId(r.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        r.id === activeRhythm.id
                          ? 'bg-ink text-white dark:bg-cobalt-600'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                      }`}
                    >
                      {r.tab}
                    </button>
                  ))}
                </div>
              </div>

              <blockquote className="mt-4 border-l-2 border-amberish-500 pl-4 font-display text-base font-medium italic text-ink dark:text-slate-100">
                “{activeRhythm.quote}”
              </blockquote>

              <ul className="mt-4 space-y-2.5">
                {activeRhythm.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {idx === 0 ? (
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amberish-500" />
                    ) : (
                      <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600 dark:text-cobalt-400" />
                    )}
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
