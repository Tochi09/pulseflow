import { useState } from 'react';
import {
  TrendingUp,
  Headphones,
  Receipt,
  MoveHorizontal,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const SCENARIOS = [
  {
    id: 'revops',
    label: 'RevOps & Sales',
    icon: TrendingUp,
    saved: '14.5 hrs/wk reclaimed',
    beforeTitle: 'Manual CRM & Slack Chaos (4h 20m lag)',
    beforeItems: [
      { tag: 'OVERDUE · 4H', text: 'Stripe invoice #4091 paid — waiting on AE to create Notion portal' },
      { tag: 'MISSING DATA', text: 'HubSpot deal "Acme Corp" missing company size & billing contact' },
      { tag: 'MANUAL COPY', text: '3 SDRs exporting CSVs to update weekly pipeline forecast' },
    ],
    afterTitle: 'PulseFlow Autonomous RevOps (0.8s execution)',
    afterItems: [
      { tag: '0.2s · SYNCED', text: 'Notion workspace & Slack #acme-vip channel auto-provisioned' },
      { tag: '0.5s · ENRICHED', text: 'Clearbit + GPT-4o populated 14 firmographic fields in HubSpot' },
      { tag: '0.8s · VERIFIED', text: 'Live ARR dashboard & CFO Slack summary updated automatically' },
    ],
  },
  {
    id: 'support',
    label: 'Customer Support',
    icon: Headphones,
    saved: '68% faster first response',
    beforeTitle: 'Manual Ticket Triage Queue (52m avg wait)',
    beforeItems: [
      { tag: 'UNASSIGNED', text: 'Enterprise VIP bug report buried behind 40 password-reset tickets' },
      { tag: 'CONTEXT GAP', text: 'Agent switching across Datadog, Stripe & Postgres to find user logs' },
      { tag: 'INCOMPLETE', text: 'Linear bug ticket bounced back due to missing stack trace' },
    ],
    afterTitle: 'PulseFlow AI Triage & Diagnostics (0.6s)',
    afterItems: [
      { tag: '0.1s · VIP FLAG', text: 'Enterprise SLA detected — routed straight to Tier-3 escalation' },
      { tag: '0.4s · TRACED', text: 'Datadog 504 error trace & Stripe plan status attached automatically' },
      { tag: '0.6s · RESOLVED', text: 'Linear issue ENG-492 created + personalized ETA sent to client' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance & Billing',
    icon: Receipt,
    saved: '3-day faster month-end close',
    beforeTitle: 'Spreadsheet & Approval Bottlenecks (2.5d lag)',
    beforeItems: [
      { tag: 'STALLED · 48H', text: 'Vendor PDF invoice lost in Slack DMs awaiting VP sign-off' },
      { tag: 'REVENUE LEAK', text: 'API usage overages unbilled between Postgres & Stripe' },
      { tag: 'MANUAL MATCH', text: 'Controller matching 120 bank rows to NetSuite by hand' },
    ],
    afterTitle: 'PulseFlow Autonomous Ledger (1.2s)',
    afterItems: [
      { tag: '0.3s · OCR MATCH', text: 'PDF invoice parsed, matched to PO #882 & approved in 1 click' },
      { tag: '0.7s · METERED', text: 'Nightly usage overages synced cleanly to Stripe metered billing' },
      { tag: '1.2s · RECONCILED', text: 'NetSuite journal entries posted with immutable audit trail' },
    ],
  },
];

export default function WorkflowTabs() {
  const [activeId, setActiveId] = useState('revops');
  const [sliderPos, setSliderPos] = useState(50);

  const active = SCENARIOS.find((s) => s.id === activeId);

  return (
    <section
      id="workflows"
      className="border-t border-zinc-200 bg-white py-20 transition-colors dark:border-zinc-800 dark:bg-zinc-950 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Interactive Before / After
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                Drag the slider to replace manual chaos with autonomy.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900">
              {SCENARIOS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveId(tab.id)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? 'text-white'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="interactiveSliderTab"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-indigo-600"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 select-none dark:border-zinc-800">
              {/* AFTER LAYER */}
              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <span className="font-bold text-white sm:text-lg">{active.afterTitle}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    <Clock className="h-3.5 w-3.5" />
                    {active.saved}
                  </span>
                </div>

                <div className="mt-6 space-y-3.5">
                  {active.afterItems.map((item) => (
                    <div
                      key={item.text}
                      className="flex flex-col justify-between gap-2 rounded-2xl border border-emerald-500/25 bg-white/5 p-4 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-zinc-100">{item.text}</span>
                      <span className="w-fit shrink-0 rounded-md bg-emerald-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* BEFORE LAYER */}
              <div
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                className="absolute inset-0 bg-[#FFF8F8] p-6 dark:bg-[#1A1012] sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200 pb-5 dark:border-rose-500/20">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                    <span className="font-bold text-zinc-950 dark:text-white sm:text-lg">
                      {active.beforeTitle}
                    </span>
                  </div>
                  <span className="rounded-full bg-rose-100 px-3 py-1 font-mono text-xs font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                    HIGH FRICTION
                  </span>
                </div>

                <div className="mt-6 space-y-3.5">
                  {active.beforeItems.map((item) => (
                    <div
                      key={item.text}
                      className="flex flex-col justify-between gap-2 rounded-2xl border border-rose-200 bg-white p-4 shadow-2xs dark:border-rose-500/20 dark:bg-zinc-950/90 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {item.text}
                      </span>
                      <span className="w-fit shrink-0 rounded-md bg-rose-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vertical Divider Handle */}
              <div
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.8)]"
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-indigo-600 bg-white text-indigo-600 shadow-lg dark:bg-zinc-900 dark:text-indigo-400">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare Manual Ops vs PulseFlow Automated"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-xs text-zinc-500">
              <span>← Drag right to inspect Manual Ops</span>
              <span>Drag left to reveal PulseFlow →</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}