import React, { useState } from 'react';
import { Bot, Compass, Cpu, Database } from 'lucide-react';
import { SKILL_CLUSTERS } from '../data/profileData';

const CLUSTER_ICONS: Record<string, React.ReactNode> = {
  'ai-agentic': <Bot className="h-4 w-4" />,
  'product-ux': <Compass className="h-4 w-4" />,
  'infra-dna': <Database className="h-4 w-4" />,
};

export const SkillsMatrix: React.FC = () => {
  const [activeClusterId, setActiveClusterId] = useState<string>(SKILL_CLUSTERS[0].id);
  const activeCluster = SKILL_CLUSTERS.find((c) => c.id === activeClusterId) ?? SKILL_CLUSTERS[0];

  return (
    <section id="skills" className="border-b border-slate-900/10 py-16 sm:py-24 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-700 dark:text-cobalt-400">
              03 · Capabilities Matrix
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl dark:text-white">
              Technical AI Stack &amp; Product Craft
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Combining modern RAG and Agentic AI product design with quantitative UX analysis and enterprise infrastructure depth.
            </p>
          </div>
        </div>

        {/* Cluster Tabs */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SKILL_CLUSTERS.map((cluster) => {
            const isActive = cluster.id === activeCluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setActiveClusterId(cluster.id)}
                className={`rounded-2xl border p-5 text-left transition ${
                  isActive
                    ? 'border-cobalt-600 bg-cobalt-600 text-white shadow-lg shadow-cobalt-600/20'
                    : 'hairline-card hover:border-cobalt-600/40 dark:hover:border-cobalt-400/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-cobalt-600/10 text-cobalt-700 dark:bg-cobalt-500/20 dark:text-cobalt-300'
                    }`}
                  >
                    {CLUSTER_ICONS[cluster.id] ?? <Cpu className="h-4 w-4" />}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? 'text-cobalt-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {cluster.items.length} Core Pillars
                  </span>
                </div>
                <h3
                  className={`mt-4 font-display text-lg font-bold ${
                    isActive ? 'text-white' : 'text-ink dark:text-white'
                  }`}
                >
                  {cluster.title}
                </h3>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isActive ? 'text-cobalt-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cluster.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Cluster Breakdown */}
        <div className="hairline-card mt-6 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 pb-4 dark:border-white/10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-amberish-600 dark:text-amberish-400">
                {activeCluster.category}
              </span>
              <h3 className="font-display text-xl font-bold text-ink dark:text-white">
                {activeCluster.title}
              </h3>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs text-slate-600 dark:bg-white/5 dark:text-slate-300">
              Verified Resume Competencies
            </span>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {activeCluster.items.map((skill) => (
              <div
                key={skill.name}
                className="rounded-xl border border-slate-900/10 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-obsidian/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-ink dark:text-white">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-cobalt-700 dark:text-cobalt-400">
                    {skill.level}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{skill.context}</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cobalt-600 to-amberish-500 transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Exact Resume Skill Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-900/10 pt-5 dark:border-white/10">
            <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Resume Tag Index:
            </span>
            {[
              'RAG',
              'Agentic AI',
              'AI Agents',
              'Virtual Assistants',
              'SQL',
              'Hotjar',
              'Product Roadmap',
              'Quantitative & Qualitative UX Analysis',
              'UI Prototyping in Figma',
              'Market Research',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-slate-900/10 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-slatecard dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
