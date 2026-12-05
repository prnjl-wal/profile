import React, { useMemo, useState } from 'react';
import { Plus, RotateCcw, Sliders, Sparkles, TrendingUp } from 'lucide-react';
import { INITIAL_INITIATIVES, PrioritizationInitiative } from '../data/profileData';

export const AIPrioritizationLab: React.FC = () => {
  const [initiatives, setInitiatives] = useState<PrioritizationInitiative[]>(INITIAL_INITIATIVES);
  const [weights, setWeights] = useState({
    impact: 40,
    compliance: 35,
    urgency: 25,
    effortPenalty: 25,
  });
  const [selectedId, setSelectedId] = useState<string>(INITIAL_INITIATIVES[0].id);
  const [newTitle, setNewTitle] = useState('');

  const ranked = useMemo(() => {
    return initiatives
      .map((item) => {
        const valueScore =
          (item.impact * weights.impact +
            item.compliance * weights.compliance +
            item.urgency * weights.urgency) /
          100;
        const penalty = (item.effort * weights.effortPenalty) / 100;
        const finalScore = Math.max(1, Number((valueScore * 10 - penalty * 3.5).toFixed(1)));
        const quadrant =
          valueScore >= 7.5 && item.effort <= 5
            ? 'Quick Win'
            : valueScore >= 7.5
              ? 'Strategic Bet'
              : item.effort <= 5
                ? 'Tactical Fill'
                : 'Defer / Re-scope';
        return { ...item, valueScore: Number(valueScore.toFixed(1)), finalScore, quadrant };
      })
      .sort((a, b) => b.finalScore - a.finalScore);
  }, [initiatives, weights]);

  const activeItem = ranked.find((i) => i.id === selectedId) ?? ranked[0];

  const updateInitiativeField = (id: string, field: 'impact' | 'compliance' | 'effort' | 'urgency', val: number) => {
    setInitiatives((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: val } : it)));
  };

  const handleAddInitiative = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const newItem: PrioritizationInitiative = {
      id: `custom-${Date.now()}`,
      name: trimmed,
      domain: 'Custom Scenario',
      impact: 8,
      compliance: 8,
      effort: 5,
      urgency: 7,
      rationale: 'Custom FinTech / AI product initiative added for live prioritization modeling.',
    };
    setInitiatives((prev) => [...prev, newItem]);
    setSelectedId(newItem.id);
    setNewTitle('');
  };

  const handleReset = () => {
    setInitiatives(INITIAL_INITIATIVES);
    setWeights({ impact: 40, compliance: 35, urgency: 25, effortPenalty: 25 });
    setSelectedId(INITIAL_INITIATIVES[0].id);
  };

  return (
    <section id="playbook" className="blueprint-grid border-b border-slate-900/10 py-16 sm:py-24 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-700 dark:text-cobalt-400">
              02 · Interactive PM Playbook
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl dark:text-white">
              AI Risk &amp; Feature Prioritization Simulator
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Inspired by my Bank of America framework that cut backlog grooming cycle time by 35%. Adjust strategic weights or initiative scores to test live sprint trade-offs.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-900/10 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slatecard dark:text-slate-200 dark:hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Simulation
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Controls: Weight Sliders & Initiative Editor */}
          <div className="space-y-6 lg:col-span-5">
            <div className="hairline-card rounded-2xl p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <Sliders className="h-4 w-4 text-cobalt-600 dark:text-cobalt-400" />
                Portfolio Scoring Weights
              </div>

              <div className="mt-4 space-y-3.5">
                {[
                  { key: 'impact' as const, label: 'Customer & Business Impact', max: 60 },
                  { key: 'compliance' as const, label: 'Compliance & Risk Mitigation', max: 60 },
                  { key: 'urgency' as const, label: 'Regulatory / Market Urgency', max: 50 },
                  { key: 'effortPenalty' as const, label: 'Engineering Effort Penalty', max: 50 },
                ].map((slider) => (
                  <div key={slider.key}>
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{slider.label}</span>
                      <span className="font-mono font-semibold text-cobalt-700 dark:text-cobalt-400">
                        {weights[slider.key]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={slider.max}
                      value={weights[slider.key]}
                      onChange={(e) =>
                        setWeights((w) => ({ ...w, [slider.key]: Number(e.target.value) }))
                      }
                      className="mt-1.5 h-1.5 w-full cursor-pointer accent-cobalt-600"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Initiative Tuner */}
            {activeItem && (
              <div className="hairline-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-amberish-600 dark:text-amberish-400">
                    Tune Selected Initiative
                  </span>
                  <span className="rounded-md bg-cobalt-600/10 px-2 py-0.5 font-mono text-xs font-bold text-cobalt-700 dark:bg-cobalt-500/20 dark:text-cobalt-300">
                    Score: {activeItem.finalScore}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-ink dark:text-white">
                  {activeItem.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{activeItem.rationale}</p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {(
                    [
                      { key: 'impact', label: 'Impact' },
                      { key: 'compliance', label: 'Compliance' },
                      { key: 'urgency', label: 'Urgency' },
                      { key: 'effort', label: 'Eng Effort' },
                    ] as const
                  ).map((f) => (
                    <label key={f.key} className="block rounded-lg border border-slate-900/10 bg-slate-50/80 p-2.5 dark:border-white/10 dark:bg-white/5">
                      <div className="flex justify-between font-mono text-[11px] text-slate-600 dark:text-slate-300">
                        <span>{f.label}</span>
                        <span className="font-bold">{activeItem[f.key]}/10</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={activeItem[f.key]}
                        onChange={(e) => updateInitiativeField(activeItem.id, f.key, Number(e.target.value))}
                        className="mt-1 h-1 w-full cursor-pointer accent-amberish-600"
                      />
                    </label>
                  ))}
                </div>

                {/* Add custom initiative */}
                <form onSubmit={handleAddInitiative} className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Add custom AI feature to test..."
                    className="flex-1 rounded-lg border border-slate-900/10 bg-white px-3 py-1.5 text-xs text-ink placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none dark:border-white/10 dark:bg-obsidian dark:text-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-cobalt-600 dark:hover:bg-cobalt-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Right Output: Quadrant Plot & Ranked Roadmap */}
          <div className="space-y-6 lg:col-span-7">
            {/* 2x2 Interactive Quadrant */}
            <div className="hairline-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Value vs. Effort Matrix (Click a node)
                </div>
                <span className="font-mono text-[11px] text-slate-400">Live Coordinates</span>
              </div>

              <div className="relative mt-4 h-64 w-full rounded-xl border border-slate-900/10 bg-slate-50/90 p-3 dark:border-white/10 dark:bg-obsidian/70">
                {/* Crosshairs */}
                <div className="pointer-events-none absolute inset-x-3 top-1/2 border-t border-dashed border-slate-300 dark:border-slate-700" />
                <div className="pointer-events-none absolute inset-y-3 left-1/2 border-l border-dashed border-slate-300 dark:border-slate-700" />

                {/* Quadrant Labels */}
                <span className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] font-semibold uppercase text-emerald-600 dark:text-emerald-400">
                  Quick Wins (High Value · Low Effort)
                </span>
                <span className="pointer-events-none absolute right-4 top-3 font-mono text-[10px] font-semibold uppercase text-cobalt-600 dark:text-cobalt-400">
                  Strategic Bets (High Value · High Effort)
                </span>
                <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase text-slate-400">
                  Tactical Fill
                </span>
                <span className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase text-slate-400">
                  Re-scope
                </span>

                {/* Plotted Nodes */}
                {ranked.map((item, idx) => {
                  const xPct = Math.min(90, Math.max(10, item.effort * 9.5));
                  const yPct = Math.min(86, Math.max(14, 100 - item.valueScore * 9.2));
                  const isActive = item.id === activeItem?.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      style={{ left: `${xPct}%`, top: `${yPct}%` }}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm transition-all ${
                        isActive
                          ? 'z-20 scale-110 border-cobalt-600 bg-cobalt-600 text-white shadow-cobalt-600/30'
                          : 'z-10 border-slate-900/15 bg-white text-ink hover:scale-105 dark:border-white/20 dark:bg-slatecard dark:text-white'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-80">#{idx + 1}</span>{' '}
                      <span className="hidden sm:inline">{item.name.split(' ').slice(0, 3).join(' ')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ranked Backlog Table */}
            <div className="hairline-card overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-900/10 px-5 py-3.5 dark:border-white/10">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Prioritized Sprint Backlog Order
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  <Sparkles className="h-3 w-3" /> Auto-ranked
                </span>
              </div>
              <div className="divide-y divide-slate-900/10 dark:divide-white/10">
                {ranked.map((item, index) => {
                  const isActive = item.id === activeItem?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition ${
                        isActive ? 'bg-cobalt-50/70 dark:bg-cobalt-500/10' : 'hover:bg-slate-50/70 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900/5 font-mono text-xs font-bold text-ink dark:bg-white/10 dark:text-white">
                          P{index + 1}
                        </span>
                        <div>
                          <div className="font-display text-sm font-bold text-ink dark:text-white">
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {item.domain} · Effort {item.effort}/10 · Compliance {item.compliance}/10
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="hidden rounded-md border border-slate-900/10 px-2 py-0.5 font-mono text-[11px] text-slate-600 sm:inline-block dark:border-white/10 dark:text-slate-300">
                          {item.quadrant}
                        </span>
                        <span className="font-mono text-sm font-bold text-cobalt-700 dark:text-cobalt-400">
                          {item.finalScore}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
