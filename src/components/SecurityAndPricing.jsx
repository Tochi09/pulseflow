import { useState } from 'react';
import { ShieldCheck, EyeOff, Check, ArrowRight, Activity, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

export default function SecurityAndPricing({ onSelectPlan }) {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [retryState, setRetryState] = useState('healthy');

  const simulateOutage = () => {
    setRetryState('retrying');
    setTimeout(() => setRetryState('recovered'), 1400);
    setTimeout(() => setRetryState('healthy'), 4200);
  };

  const plans = [
    {
      name: 'Growth Ops',
      price: annualBilling ? '$1,275' : '$1,500',
      period: '/mo',
      billingNote: annualBilling ? 'Billed quarterly (save $2,700/yr)' : 'Billed month-to-month',
      tagline: 'For scaling teams automating 1–2 core departments.',
      features: [
        'Up to 5 production AI & API workflows',
        '14-day custom build & deployment sprint',
        '24/7 automated error recovery & Slack alerts',
        'Bi-weekly optimization & prompt tuning',
      ],
      featured: false,
    },
    {
      name: 'Scale Enterprise',
      price: annualBilling ? '$2,420' : '$2,850',
      period: '/mo',
      billingNote: annualBilling ? 'Billed quarterly (save $5,160/yr)' : 'Billed month-to-month',
      tagline: 'Full-stack RevOps, Support & Finance orchestration.',
      features: [
        'Unlimited production workflows & custom webhooks',
        'Dedicated Slack engineering channel (<2h SLA)',
        'Custom internal tools & database sync workers',
        'SOC 2 compliance pack & quarterly ROI audit',
      ],
      featured: true,
    },
  ];

  const handlePlanClick = (planName) => {
    onSelectPlan(`${planName} (${annualBilling ? 'Quarterly -15%' : 'Monthly'})`);
    const el = document.getElementById('book-audit');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="security"
        className="border-t border-zinc-200 bg-white py-20 transition-colors dark:border-zinc-800 dark:bg-zinc-950 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Enterprise Governance
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Engineered to clear security review on day one.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-[#FAFAFA] p-7 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-2.5 text-indigo-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-indigo-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-zinc-950 dark:text-white">
                    SOC 2 Type II & Isolated VPC Execution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Every client pipeline runs inside single-tenant isolated workers with granular
                    role-based OAuth scopes and immutable webhook audit logs.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                  <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-700 dark:bg-zinc-950">
                    AES-256 At Rest
                  </span>
                  <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-700 dark:bg-zinc-950">
                    TLS 1.3 In Transit
                  </span>
                  <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 dark:border-zinc-700 dark:bg-zinc-950">
                    RBAC Scoped Tokens
                  </span>
                </div>
              </motion.div>
            </Reveal>

            <div className="grid gap-5 md:col-span-5">
              <Reveal delay={0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="rounded-3xl border border-zinc-200 bg-[#FAFAFA] p-6 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="flex items-center justify-between">
                    <EyeOff className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      ZERO RETENTION
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">
                    Zero LLM Model Training
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Enterprise AI endpoints process payloads in-memory only—your customer data never
                    trains public foundation models.
                  </p>
                </motion.div>
              </Reveal>

              <Reveal delay={0.14}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="rounded-3xl border border-zinc-200 bg-zinc-950 p-6 text-white dark:border-indigo-500/30"
                >
                  <div className="flex items-center justify-between">
                    <Activity
                      className={`h-5 w-5 ${
                        retryState === 'retrying' ? 'text-amber-400 animate-spin' : 'text-emerald-400'
                      }`}
                    />
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={simulateOutage}
                      disabled={retryState === 'retrying'}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-200 transition hover:bg-white/20"
                    >
                      <RefreshCw className={`h-3 w-3 ${retryState === 'retrying' ? 'animate-spin' : ''}`} />
                      Simulate API 503
                    </motion.button>
                  </div>
                  <h3 className="mt-3 text-base font-bold">Self-Healing Retry Queues</h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {retryState === 'healthy' && '● Status: 99.98% Healthy · 0 dropped payloads'}
                    {retryState === 'retrying' && '▲ HubSpot 503 detected — executing backoff retry...'}
                    {retryState === 'recovered' && '✓ Recovered in 1.1s · Payload replayed cleanly'}
                  </p>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{
                        width:
                          retryState === 'healthy'
                            ? '100%'
                            : retryState === 'retrying'
                            ? '45%'
                            : '100%',
                      }}
                      transition={{ duration: 0.5 }}
                      className={`h-full ${
                        retryState === 'retrying' ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                    />
                  </div>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="border-t border-zinc-200 bg-[#FAFAFA] py-20 transition-colors dark:border-zinc-800 dark:bg-[#09090B] sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  Transparent Retainers
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                  Fraction of one full-time ops hire.
                </h2>
              </div>

              {/* Spring-Sliding Billing Pill */}
              <div className="relative inline-flex items-center self-start rounded-full border border-zinc-200 bg-white p-1.5 dark:border-zinc-800 dark:bg-zinc-900 md:self-end">
                <button
                  type="button"
                  onClick={() => setAnnualBilling(false)}
                  className={`relative z-10 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    !annualBilling ? 'text-white' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {!annualBilling && (
                    <motion.span
                      layoutId="billingCadencePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-950 dark:bg-indigo-600"
                    />
                  )}
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnualBilling(true)}
                  className={`relative z-10 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    annualBilling ? 'text-white' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {annualBilling && (
                    <motion.span
                      layoutId="billingCadencePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-950 dark:bg-indigo-600"
                    />
                  )}
                  Quarterly <span className="text-emerald-400">-15%</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {plans.map((plan, idx) => (
              <Reveal key={plan.name} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className={`flex h-full flex-col justify-between rounded-3xl border p-8 transition-colors ${
                    plan.featured
                      ? 'border-zinc-950 bg-white shadow-[0_24px_60px_-15px_rgba(79,70,229,0.16)] dark:border-indigo-500 dark:bg-zinc-900'
                      : 'border-zinc-200 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-zinc-950 dark:text-white">{plan.name}</h3>
                      {plan.featured && (
                        <span className="rounded-full bg-indigo-600 px-3 py-1 font-mono text-[10px] font-semibold text-white">
                          MOST POPULAR
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{plan.tagline}</p>

                    <div className="mt-6 flex items-baseline gap-1">
                      <motion.span
                        key={plan.price}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                        className="text-4xl font-extrabold text-zinc-950 dark:text-white"
                      >
                        {plan.price}
                      </motion.span>
                      <span className="text-sm text-zinc-500">{plan.period}</span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      {plan.billingNote}
                    </div>

                    <ul className="mt-6 space-y-3 border-t border-zinc-100 pt-6 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => handlePlanClick(plan.name)}
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition ${
                      plan.featured
                        ? 'bg-zinc-950 text-white hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500'
                        : 'border border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-500'
                    }`}
                  >
                    Select {plan.name} & Book Audit
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
