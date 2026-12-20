import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Calculator,
  Sparkles,
  Zap,
  Database,
  MessageSquare,
  Play,
  RotateCcw,
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import HeroCircuitBackground from './HeroCircuitBackground';

export default function Hero() {
  const [dealAmount, setDealAmount] = useState(4800);
  const [step, setStep] = useState(4);
  const [running, setRunning] = useState(false);
  const [inspectedIdx, setInspectedIdx] = useState(0);

  const heroRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 500, y: 260, active: false });

  // 3D Tilt physics for the Live Canvas
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 180, damping: 25 });

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleCanvasTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const resetCanvasTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const tier = dealAmount >= 10000 ? 'Enterprise VIP' : dealAmount >= 3000 ? 'Growth Annual' : 'Starter';
  const assignedLead = dealAmount >= 10000 ? 'VP Solutions Architect' : 'Senior Onboarding Lead';

  const nodes = [
    {
      id: 'trigger',
      role: '01 · TRIGGER',
      title: 'Stripe Invoice Paid',
      subtitle: `$${Number(dealAmount || 0).toLocaleString()} · ${tier}`,
      icon: Zap,
      color: 'text-amber-600 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/25',
      payload: `{ "event": "invoice.paid", "amount_usd": ${Number(dealAmount || 0)}, "tier": "${tier}" }`,
    },
    {
      id: 'enrich',
      role: '02 · AI ENRICH',
      title: 'Clearbit + GPT-4o',
      subtitle: `Routed to ${assignedLead}`,
      icon: Sparkles,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:text-indigo-400 dark:bg-indigo-500/10 dark:border-indigo-500/25',
      payload: `{ "icp_score": ${dealAmount >= 10000 ? 99 : 88}, "owner": "${assignedLead}" }`,
    },
    {
      id: 'crm',
      role: '03 · CRM & PORTAL',
      title: 'HubSpot + Notion Sync',
      subtitle: 'Deal Closed Won · Portal live',
      icon: Database,
      color: 'text-sky-600 bg-sky-50 border-sky-200 dark:text-sky-400 dark:bg-sky-500/10 dark:border-sky-500/25',
      payload: `{ "hubspot_stage": "closedwon", "arr_added": ${Number(dealAmount || 0)}, "portal": "provisioned" }`,
    },
    {
      id: 'notify',
      role: '04 · DISPATCH',
      title: 'Slack #wins Alert',
      subtitle: '18 mins manual work saved',
      icon: MessageSquare,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/25',
      payload: `{ "channel": "#wins", "alert": "New $${Number(dealAmount || 0).toLocaleString()} ${tier} closed!", "human_touches": 0 }`,
    },
  ];

  const triggerRun = () => {
    setRunning(true);
    setStep(0);
  };

  useEffect(() => {
    if (!running) return;
    if (step < nodes.length) {
      const t = setTimeout(() => {
        setStep((s) => s + 1);
        setInspectedIdx(Math.min(step, nodes.length - 1));
      }, 460);
      return () => clearTimeout(t);
    } else {
      setRunning(false);
    }
  }, [running, step, nodes.length]);

  const brands = ['HubSpot', 'Stripe', 'Slack', 'Linear', 'Notion', 'Salesforce', 'Datadog'];

  const heroContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };

  const heroItem = {
    hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 260, damping: 24 },
    },
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24"
    >
      <HeroCircuitBackground pointer={pointer} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            variants={heroItem}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Q1 Onboarding · 4 Enterprise Audit Slots Open
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
          >
            Operations that run{' '}
            <span className="font-serif italic font-normal text-indigo-600 dark:text-indigo-400">
              themselves
            </span>
            , while your team ships.
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            PulseFlow engineers self-healing AI pipelines across your CRM, billing, and support
            stack—reclaiming 20+ hours per week in under 14 days.
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              href="#book-audit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 sm:w-auto"
            >
              Book 15-Min Architecture Audit
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              href="#calculator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-zinc-800 backdrop-blur-xs hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:border-zinc-600 sm:w-auto"
            >
              <Calculator className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Estimate Annual Savings
            </motion.a>
          </motion.div>
        </motion.div>

        {/* 3D Perspective Tilt Interactive Live Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.25 }}
          style={{ perspective: 1200 }}
          className="mt-12"
        >
          <motion.div
            id="canvas"
            onMouseMove={handleCanvasTilt}
            onMouseLeave={resetCanvasTilt}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="scroll-mt-24 rounded-3xl border border-zinc-200/90 bg-white/95 p-4 shadow-[0_30px_70px_-15px_rgba(79,70,229,0.14)] backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Test Payload:
                </span>
                <div className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 dark:border-zinc-700 dark:bg-zinc-950">
                  <span className="font-mono text-xs text-zinc-500">Deal $</span>
                  <input
                    type="number"
                    min="500"
                    max="250000"
                    step="500"
                    value={dealAmount}
                    onChange={(e) => setDealAmount(Number(e.target.value))}
                    aria-label="Test Deal Amount"
                    className="w-20 bg-transparent font-mono text-xs font-bold text-zinc-950 focus:outline-none dark:text-white"
                  />
                </div>
                <div className="hidden gap-1.5 sm:flex">
                  {[2500, 12000, 45000].map((preset) => (
                    <motion.button
                      key={preset}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={() => {
                        setDealAmount(preset);
                        triggerRun();
                      }}
                      className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition ${
                        dealAmount === preset
                          ? 'bg-zinc-950 text-white dark:bg-indigo-600'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      ${(preset / 1000).toFixed(1)}k
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={triggerRun}
                disabled={running}
                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 font-mono text-xs font-semibold text-white shadow-md shadow-indigo-600/25 transition hover:bg-indigo-500 disabled:opacity-50"
              >
                {running ? (
                  <>
                    <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                    FIRING WEBHOOK...
                  </>
                ) : step === nodes.length ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    FIRE WEBHOOK
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    RUN FLOW
                  </>
                )}
              </motion.button>
            </div>

            {/* 4-Node Pipeline with Traveling Glowing Orb */}
            <div className="relative mt-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-8 left-8 hidden h-1 -translate-y-1/2 rounded-full bg-zinc-100 dark:bg-zinc-800 lg:block"
              >
                <motion.div
                  animate={{ width: `${(step / nodes.length) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  className="relative h-full rounded-full bg-gradient-to-r from-amber-500 via-indigo-500 to-emerald-500"
                >
                  {running && (
                    <span className="absolute -top-1.5 right-0 h-4 w-4 rounded-full bg-indigo-400 shadow-[0_0_16px_4px_rgba(99,102,241,0.9)]" />
                  )}
                </motion.div>
              </div>

              <div className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {nodes.map((node, idx) => {
                  const Icon = node.icon;
                  const done = idx < step;
                  const active = idx === step && running;
                  const isInspected = inspectedIdx === idx;

                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => setInspectedIdx(idx)}
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      animate={{
                        scale: active ? 1.05 : 1,
                        y: active ? -6 : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      className={`text-left rounded-2xl border p-4 transition-colors ${
                        isInspected
                          ? 'border-indigo-600 bg-white shadow-lg ring-2 ring-indigo-600/20 dark:border-indigo-500 dark:bg-zinc-950'
                          : done
                          ? 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/90 dark:hover:border-zinc-700'
                          : 'border-zinc-200/60 bg-zinc-50/70 opacity-50 dark:border-zinc-800/60 dark:bg-zinc-950/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`rounded-xl border p-2 ${node.color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className={`font-mono text-[10px] font-semibold ${
                            done
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : active
                              ? 'text-indigo-600 dark:text-indigo-400'
                              : 'text-zinc-400'
                          }`}
                        >
                          {done ? '✓ 200 OK' : active ? '● EXEC' : 'QUEUED'}
                        </span>
                      </div>

                      <div className="mt-3 font-mono text-[10px] font-semibold tracking-wider text-zinc-400">
                        {node.role}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-zinc-950 dark:text-white">
                        {node.title}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                        {node.subtitle}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-2 rounded-xl bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-300 dark:border dark:border-zinc-800 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span className="shrink-0 rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                  {nodes[inspectedIdx]?.role}
                </span>
                <code className="whitespace-nowrap text-emerald-300">
                  {nodes[inspectedIdx]?.payload}
                </code>
              </div>
              <span className="shrink-0 text-[11px] text-zinc-500">
                Edit Deal $ above & click Fire Webhook
              </span>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-600">
          {brands.map((b) => (
            <span key={b} className="transition hover:text-zinc-700 dark:hover:text-zinc-300">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
