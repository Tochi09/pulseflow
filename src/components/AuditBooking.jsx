import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Sparkles, ArrowRight, Activity } from 'lucide-react';
import Reveal from './Reveal';

const WHATSAPP_URL =
  'https://wa.me/2349072534867?text=Hi%20Tochukwu%2C%20I%20need%20a%20website%20built%20and%20wanted%20to%20reach%20out.';

export default function AuditBooking({ roiSnapshot, selectedPlan }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (roiSnapshot || selectedPlan) {
      const parts = [];
      if (selectedPlan) parts.push(`Tier: ${selectedPlan}`);
      if (roiSnapshot) {
        parts.push(
          `Team: ${roiSnapshot.teamSize} · Est. Savings: $${roiSnapshot.netAnnualSavings.toLocaleString()}/yr (${roiSnapshot.annualHoursSaved.toLocaleString()} hrs)`
        );
      }
      setBottleneck(parts.join(' | '));
    }
  }, [roiSnapshot, selectedPlan]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="book-audit"
      className="border-t border-zinc-200/80 bg-[#F3F4F8] pt-20 pb-20 transition-colors dark:border-zinc-800 dark:bg-zinc-950 sm:pt-24 sm:pb-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#F8F9FC] px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  15-Min Architecture Audit
                </div>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Get your custom automation roadmap.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Bring your messiest manual workflow. We will map the exact API triggers, AI
                  enrichment steps, and ROI timeline live on the call.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-zinc-200 pt-6 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Direct session with a Senior Automation Architect</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Fixed implementation scope delivered within 24h</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-emerald-200 bg-[#F8F9FC] p-8 dark:border-emerald-500/30 dark:bg-zinc-950">
                    <div className="rounded-full bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-zinc-950 dark:text-white">
                      Audit Brief Locked In, {name}.
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      Calendar invite and pre-call stack checklist sent to{' '}
                      <span className="font-semibold text-zinc-950 dark:text-white">{email}</span>.
                    </p>
                    {bottleneck && (
                      <div className="mt-4 w-full rounded-xl border border-zinc-200 bg-white p-3.5 font-mono text-xs text-indigo-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-indigo-300">
                        Attached Brief: {bottleneck}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-xs font-semibold text-zinc-500 underline hover:text-zinc-950 dark:hover:text-white"
                    >
                      Edit submission details
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-2xl border border-zinc-200/90 bg-[#F8F9FC] p-6 dark:border-zinc-800 dark:bg-zinc-950 sm:p-8"
                  >
                    {(roiSnapshot || selectedPlan) && (
                      <div className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs text-indigo-900 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200">
                        <Sparkles className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                        <span>Custom ROI & tier context automatically attached.</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                        >
                          Full Name *
                        </label>
                        <input
                          id="full-name"
                          type="text"
                          required
                          placeholder="Alex Rivera"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="work-email"
                          className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                        >
                          Work Email *
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="workflow-notes"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                      >
                        Primary Bottleneck & ROI Context
                      </label>
                      <textarea
                        id="workflow-notes"
                        rows="3"
                        placeholder="e.g., Syncing HubSpot deals to Stripe invoicing and Slack onboarding..."
                        value={bottleneck}
                        onChange={(e) => setBottleneck(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                    >
                      Confirm 15-Min Workflow Audit
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 text-center text-xs text-zinc-500 dark:border-zinc-800 sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-zinc-950 dark:text-indigo-400" />
            <span className="font-bold text-zinc-950 dark:text-white">PulseFlow Inc.</span>
            <span>· Autonomous Workflow Infrastructure</span>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            Designed & built by{' '}
            <span className="font-semibold text-zinc-950 dark:text-white">
              Igwebuike Tochukwu Benjamin
            </span>{' '}
            — Want a high-converting site like this?{' '}
            <span className="font-semibold text-indigo-600 underline dark:text-indigo-400">
              Let's chat.
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
