import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/profileData';

interface ContactFooterProps {
  onNotify: (msg: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onNotify }) => {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');
  const [sentPreview, setSentPreview] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (val: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      onNotify(`Copied ${val}`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(val);
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}${org ? ` (${org})` : ''}`);
    const body = encodeURIComponent(`${message}\n\n— ${name || 'Visitor'}${org ? `, ${org}` : ''}`);
    setSentPreview(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hairline-card overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Direct Details */}
            <div className="lg:col-span-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-700 dark:text-cobalt-400">
                05 · Connect Directly
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl dark:text-white">
                Let&apos;s Build Next-Gen FinTech &amp; AI Products
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Available for AI Product Management roles (including FinTech leadership opportunities like HighRadius), advisory conversations, and product strategy discussions.
              </p>

              <div className="mt-7 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-900/10 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-obsidian/70">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-cobalt-600 dark:text-cobalt-400" />
                    <div>
                      <div className="font-mono text-[10px] uppercase text-slate-400">Email</div>
                      <a href={`mailto:${PROFILE.email}`} className="text-sm font-semibold text-ink hover:underline dark:text-white">
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-white/10"
                    aria-label="Copy email"
                  >
                    {copiedField === 'email' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-900/10 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-obsidian/70">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <div className="font-mono text-[10px] uppercase text-slate-400">Phone</div>
                      <a href={`tel:${PROFILE.phone}`} className="font-mono text-sm font-semibold text-ink hover:underline dark:text-white">
                        +91 {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-white/10"
                    aria-label="Copy phone"
                  >
                    {copiedField === 'phone' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-900/10 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-obsidian/70">
                  <MapPin className="h-4 w-4 text-amberish-600 dark:text-amberish-400" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-slate-400">Location</div>
                    <div className="text-sm font-semibold text-ink dark:text-white">{PROFILE.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Quick Message Composer */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleCompose}
                className="rounded-2xl border border-slate-900/10 bg-slate-50/70 p-5 sm:p-6 dark:border-white/10 dark:bg-obsidian/70"
              >
                <div className="font-display text-base font-bold text-ink dark:text-white">
                  Quick Recruiter / Peer Note
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Drafts a direct email to {PROFILE.email} in your default mail client.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Hiring Lead"
                      className="w-full rounded-xl border border-slate-900/10 bg-white px-3.5 py-2 text-sm text-ink focus:border-cobalt-600 focus:outline-none dark:border-white/10 dark:bg-slatecard dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Company / Team
                    </label>
                    <input
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="e.g. HighRadius"
                      className="w-full rounded-xl border border-slate-900/10 bg-white px-3.5 py-2 text-sm text-ink focus:border-cobalt-600 focus:outline-none dark:border-white/10 dark:bg-slatecard dark:text-white"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, product challenge, or interview timing..."
                    className="w-full rounded-xl border border-slate-900/10 bg-white px-3.5 py-2 text-sm text-ink focus:border-cobalt-600 focus:outline-none dark:border-white/10 dark:bg-slatecard dark:text-white"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-cobalt-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cobalt-700"
                  >
                    <Send className="h-4 w-4" />
                    Open Email Draft
                  </button>
                  {sentPreview && (
                    <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      Mail draft launched!
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center font-mono text-xs text-slate-500 sm:flex-row dark:text-slate-400">
          <span>© {new Date().getFullYear()} {PROFILE.name} · Built as an interactive AI PM portfolio</span>
          <span>Press Ctrl+K / ⌘K anytime for Command Palette</span>
        </div>
      </div>
    </footer>
  );
};
