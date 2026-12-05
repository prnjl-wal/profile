import React, { useMemo, useState } from 'react';
import { Bot, Database, Send, Sparkles, X } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/profileData';

interface RagAssistantModalProps {
  open: boolean;
  onClose: () => void;
}

interface KnowledgeChunk {
  id: string;
  source: string;
  keywords: string[];
  snippet: string;
  answer: string;
}

const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: 'bofa-ai',
    source: 'Bank of America · AI Product Manager (2021–Present)',
    keywords: ['fraud', 'risk', 'bank', 'bofa', 'ai', 'ml', 'machine learning', 'compliance', 'responsible'],
    snippet: 'Launched AI-powered risk assessment tool & ML fraud detection system; embedded Responsible AI workflows.',
    answer:
      'At Bank of America (Gurgaon, June 2021–Present), Pranjal directed cross-functional teams to launch an AI-powered risk assessment tool and spearheaded the deployment of an ML fraud detection system for high-volume banking operations—while embedding Responsible AI governance into product pipelines.',
  },
  {
    id: 'velocity',
    source: 'Delivery & Backlog Velocity · Jira & Confluence',
    keywords: ['jira', 'confluence', 'story', 'stories', 'cycle', 'backlog', 'agile', 'roadmap', 'metric', '35%', '120'],
    snippet: '120+ user stories quarterly; 35% reduction in backlog grooming cycle time over 18 months.',
    answer:
      'Pranjal authored 120+ user stories per quarter in Jira & Confluence and partnered with engineering & analytics to implement data-driven feature prioritization frameworks—achieving a 35% reduction in backlog grooming and cross-team alignment cycle time over 18 months.',
  },
  {
    id: 'transition',
    source: 'Career Arc · Storage Systems → AI Product',
    keywords: ['transition', 'storage', 'netapp', 'san', 'nas', 'cadence', 'vodafone', 'orange', 'wipro', 'hcl', '15', 'years'],
    snippet: '10+ yrs enterprise storage & client demos (HCL → Wipro → Vodafone → Orange → Cadence) before BofA AI PM.',
    answer:
      'Pranjal brings 15 total years in tech: 10+ years mastering enterprise SAN/NAS infrastructure (HCL, Wipro, Vodafone, Orange Business Services) and client-facing technical demos + HLD/LLD/SOW ownership at Cadence Design Systems, followed by 4+ years leading AI & Digital Banking products at Bank of America.',
  },
  {
    id: 'skills-rag',
    source: 'Skills · Technical & Industry Competencies',
    keywords: ['rag', 'agentic', 'agent', 'virtual', 'sql', 'hotjar', 'figma', 'ux', 'skill', 'skills', 'tech'],
    snippet: 'Technical: RAG, Agentic AI, AI Agents, Virtual Assistants. Industry: SQL, Hotjar, Figma, UX Analysis, Market Research.',
    answer:
      'His technical AI toolkit covers RAG, Agentic AI, AI Agents, and Virtual Assistants. On the product craft side, he pairs SQL, Hotjar, Quantitative & Qualitative UX Analysis, UI Prototyping in Figma, Product Roadmaps, and Market Research.',
  },
  {
    id: 'highradius-contact',
    source: 'Next Chapter · HighRadius & Contact Details',
    keywords: ['highradius', 'fintech', 'contact', 'email', 'phone', 'hire', 'gurgaon', 'location', 'education', 'degree'],
    snippet: 'Seeking PM role at HighRadius; B.E. (Minor in CS) RGTU Bhopal 2008; Gurgaon, India.',
    answer: `Pranjal is based in ${PROFILE.location} and is seeking a Product Manager role at HighRadius to build cutting-edge FinTech products. Education: ${PROFILE.education.degree} (${PROFILE.education.minor}), ${PROFILE.education.institution} (${PROFILE.education.year}). Reach him at ${PROFILE.email} or ${PROFILE.phone}.`,
  },
];

const SUGGESTED_PROMPTS = [
  'Tell me about his AI Risk & ML Fraud launches at Bank of America',
  'How did he cut backlog cycle time by 35%?',
  'Explain his transition from NetApp/SAN to AI PM',
  'What RAG, Agentic AI & UX skills does he bring?',
  'What is his target role & contact info?',
];

export const RagAssistantModal: React.FC<RagAssistantModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState(SUGGESTED_PROMPTS[0]);
  const [history, setHistory] = useState<
    { question: string; answer: string; chunks: { source: string; score: number; snippet: string }[] }[]
  >(() => {
    const first = KNOWLEDGE_BASE[0];
    return [
      {
        question: SUGGESTED_PROMPTS[0],
        answer: first.answer,
        chunks: [
          { source: first.source, score: 0.96, snippet: first.snippet },
          { source: KNOWLEDGE_BASE[1].source, score: 0.84, snippet: KNOWLEDGE_BASE[1].snippet },
        ],
      },
    ];
  });

  const allRolesCount = useMemo(() => EXPERIENCES.length, []);

  if (!open) return null;

  const runRetrieval = (input: string) => {
    const q = input.trim();
    if (!q) return;
    const lower = q.toLowerCase();

    const scored = KNOWLEDGE_BASE.map((chunk) => {
      const hits = chunk.keywords.reduce((acc, kw) => (lower.includes(kw) ? acc + 1 : acc), 0);
      const score = Math.min(0.98, Number((0.52 + hits * 0.14).toFixed(2)));
      return { chunk, hits, score };
    }).sort((a, b) => b.score - a.score);

    const top = scored.slice(0, 2);
    const primary = top[0];

    const responseText =
      primary.hits > 0
        ? top
            .filter((t) => t.hits > 0)
            .map((t) => t.chunk.answer)
            .join(' ')
        : `Based on Pranjal Agrawal's ${allRolesCount}-role career archive: ${PROFILE.summary} You can ask specifically about Bank of America AI initiatives, Jira velocity (-35% cycle time), Cadence HLD/LLD/demos, NetApp/SAN background, RAG/Agentic AI skills, or HighRadius goals.`;

    setHistory((prev) => [
      ...prev,
      {
        question: q,
        answer: responseText,
        chunks: top.map((t) => ({
          source: t.chunk.source,
          score: t.score,
          snippet: t.chunk.snippet,
        })),
      },
    ]);
    setQuery('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runRetrieval(query);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Ask Pranjal's AI Profile Twin"
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-900/15 bg-white shadow-2xl dark:border-white/15 dark:bg-slatecard">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-900/10 bg-slate-50 px-5 py-4 dark:border-white/10 dark:bg-obsidian">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt-600 text-white">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 font-display text-sm font-bold text-ink dark:text-white">
                Pranjal&apos;s Profile AI Twin
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3" /> Client-Side RAG Trace
                </span>
              </div>
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Grounded strictly in Pranjal Agrawal&apos;s verified resume &amp; career data
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/70 hover:text-ink dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label="Close AI Twin"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Suggested Prompts */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-900/10 bg-slate-50/50 px-5 py-3 dark:border-white/10 dark:bg-white/[0.02]">
          {SUGGESTED_PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => runRetrieval(p)}
              className="rounded-full border border-slate-900/10 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 transition hover:border-cobalt-600 hover:text-cobalt-700 dark:border-white/10 dark:bg-obsidian dark:text-slate-300 dark:hover:border-cobalt-400"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Conversation & RAG Trace */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {history.map((turn, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex justify-end">
                <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-cobalt-600 px-4 py-2.5 text-sm font-medium text-white">
                  {turn.question}
                </div>
              </div>

              <div className="rounded-2xl rounded-bl-sm border border-slate-900/10 bg-slate-50 p-4 dark:border-white/10 dark:bg-obsidian/80">
                <p className="text-sm leading-relaxed text-ink dark:text-slate-200">{turn.answer}</p>

                {/* Grounded RAG Chunks Trace */}
                <div className="mt-3 border-t border-slate-900/10 pt-3 dark:border-white/10">
                  <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Database className="h-3 w-3 text-cobalt-600 dark:text-cobalt-400" />
                    Retrieved Grounding Context
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {turn.chunks.map((c, cIdx) => (
                      <div
                        key={cIdx}
                        className="rounded-lg border border-slate-900/10 bg-white p-2.5 text-xs dark:border-white/10 dark:bg-slatecard"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                          <span className="truncate font-semibold text-cobalt-700 dark:text-cobalt-400">
                            {c.source}
                          </span>
                          <span className="shrink-0 rounded bg-emerald-500/10 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300">
                            sim {c.score}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">{c.snippet}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-slate-900/10 bg-white px-5 py-3.5 dark:border-white/10 dark:bg-slatecard"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about fraud ML, Jira metrics, NetApp/SAN background, RAG skills..."
            className="flex-1 rounded-xl border border-slate-900/15 bg-slate-50 px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none dark:border-white/15 dark:bg-obsidian dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-cobalt-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cobalt-700"
          >
            <Send className="h-4 w-4" />
            Ask
          </button>
        </form>
      </div>
    </div>
  );
};
