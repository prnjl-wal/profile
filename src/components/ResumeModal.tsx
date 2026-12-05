import React from 'react';
import { Printer, X } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/profileData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-900/15 bg-white text-slate-900 shadow-2xl print:max-h-none print:border-0 print:shadow-none">
        {/* Top Action Bar */}
        <div className="no-print flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3.5">
          <div>
            <span className="font-display text-sm font-bold text-slate-900">
              ATS-Ready Curriculum Vitae — {PROFILE.name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-cobalt-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-cobalt-700"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
              aria-label="Close Resume"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="overflow-y-auto p-6 sm:p-10 print:overflow-visible print:p-0">
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              {PROFILE.name}
            </h1>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-700">
              <span>{PROFILE.location}</span>
              <span>·</span>
              <span>{PROFILE.email}</span>
              <span>·</span>
              <span>{PROFILE.phone}</span>
            </div>
          </div>

          <section className="mt-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt-700">
              Summary
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
              {PROFILE.summary} {PROFILE.targetRole}
            </p>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt-700">
              Experience
            </h2>
            <div className="mt-3 space-y-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {exp.role} <span className="font-normal text-slate-600">| {exp.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-slate-600">
                      {exp.location} | {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 grid gap-6 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt-700">
                Education
              </h2>
              <div className="mt-1.5 text-sm font-semibold text-slate-900">
                {PROFILE.education.degree} · {PROFILE.education.minor}
              </div>
              <div className="text-xs text-slate-700">
                {PROFILE.education.institution} | {PROFILE.education.location} | {PROFILE.education.year}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt-700">
                Skills
              </h2>
              <div className="mt-1.5 space-y-1 text-xs text-slate-700">
                <p>
                  <strong className="text-slate-900">Industry Skills:</strong> SQL, Hotjar, Product Roadmap, Quantitative and Qualitative UX Analysis, UI prototyping in Figma, Market Research
                </p>
                <p>
                  <strong className="text-slate-900">Technical Skills:</strong> RAG, Agentic AI, AI Agents, Virtual Assistants
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
