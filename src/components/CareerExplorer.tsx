import React, { useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Cpu,
  GraduationCap,
  MapPin,
  Server,
  Users,
} from 'lucide-react';
import { EXPERIENCES, ExperienceCategory, PROFILE } from '../data/profileData';

const FILTERS: { id: 'all' | ExperienceCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All Roles (6)', icon: <Building2 className="h-3.5 w-3.5" /> },
  { id: 'ai-product', label: 'AI & Product', icon: <Cpu className="h-3.5 w-3.5" /> },
  { id: 'client-strategy', label: 'Client & Pre-Sales', icon: <Users className="h-3.5 w-3.5" /> },
  { id: 'infrastructure', label: 'Enterprise Storage', icon: <Server className="h-3.5 w-3.5" /> },
];

export const CareerExplorer: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ExperienceCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  const filtered = useMemo(() => {
    if (filter === 'all') return EXPERIENCES;
    return EXPERIENCES.filter((e) => e.category === filter);
  }, [filter]);

  const activeExperience = useMemo(() => {
    return filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? EXPERIENCES[0];
  }, [filtered, selectedId]);

  return (
    <section id="journey" className="border-b border-slate-900/10 py-16 sm:py-24 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-700 dark:text-cobalt-400">
              01 · Career Architecture (2010 – Present)
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl dark:text-white">
              Two Acts: From Datacenter Metal to Banking AI
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Filter by domain or select any tenure to inspect full responsibilities, architectural artifacts, and product outcomes.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    const nextList = f.id === 'all' ? EXPERIENCES : EXPERIENCES.filter((e) => e.category === f.id);
                    if (nextList.length > 0 && !nextList.some((e) => e.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-cobalt-600 bg-cobalt-600 text-white shadow-sm'
                      : 'border-slate-900/10 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-slatecard dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  {f.icon}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Explorer */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Timeline List */}
          <div className="space-y-2.5 lg:col-span-5">
            {filtered.map((exp) => {
              const isSelected = exp.id === activeExperience.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedId(exp.id)}
                  className={`group flex w-full items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-cobalt-600 bg-white shadow-md shadow-cobalt-600/10 dark:border-cobalt-500 dark:bg-slatecard'
                      : 'border-slate-900/10 bg-white/60 hover:bg-white dark:border-white/10 dark:bg-slatecard/50 dark:hover:bg-slatecard'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-block h-2 w-2 rounded-full ${
                          exp.category === 'ai-product'
                            ? 'bg-emerald-500'
                            : exp.category === 'client-strategy'
                              ? 'bg-amberish-500'
                              : 'bg-cobalt-500'
                        }`}
                      />
                      <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-ink dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                      {exp.company} · <span className="text-slate-500 dark:text-slate-400">{exp.location}</span>
                    </div>
                    {exp.headlineMetric && (
                      <div className="mt-2 inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-white/5 dark:text-slate-300">
                        {exp.headlineMetric}
                      </div>
                    )}
                  </div>
                  <ChevronRight
                    className={`mt-2 h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'translate-x-0.5 text-cobalt-600 dark:text-cobalt-400'
                        : 'text-slate-400 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}

            {/* Education Card */}
            <div className="mt-4 rounded-xl border border-dashed border-slate-900/15 bg-slate-50/70 p-4 dark:border-white/15 dark:bg-white/5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amberish-500/15 text-amberish-600 dark:text-amberish-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Education · {PROFILE.education.year}
                  </div>
                  <div className="font-display text-sm font-bold text-ink dark:text-white">
                    {PROFILE.education.degree} ({PROFILE.education.minor})
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {PROFILE.education.institution} · {PROFILE.education.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Detail Dossier */}
          <div className="lg:col-span-7">
            <div className="hairline-card sticky top-20 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 pb-4 dark:border-white/10">
                <span className="rounded-full bg-cobalt-600/10 px-3 py-1 font-mono text-xs font-semibold text-cobalt-700 dark:bg-cobalt-500/20 dark:text-cobalt-300">
                  {activeExperience.act}
                </span>
                <div className="flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {activeExperience.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {activeExperience.location}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl dark:text-white">
                  {activeExperience.role}
                </h3>
                <div className="mt-1 text-base font-semibold text-cobalt-700 dark:text-cobalt-400">
                  {activeExperience.company}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {activeExperience.summary}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Outcomes &amp; Execution
                </h4>
                <ul className="mt-3 space-y-3">
                  {activeExperience.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-900/10 pt-5 dark:border-white/10">
                <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Capabilities &amp; Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeExperience.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-900/10 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
