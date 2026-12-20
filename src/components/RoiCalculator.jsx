import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useSpring } from 'framer-motion';
import Reveal from './Reveal';

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const spring = useSpring(value, { stiffness: 120, damping: 20 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [spring]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function RoiCalculator({ onApplyRoi }) {
  const [teamSize, setTeamSize] = useState(12);
  const [hoursPerPerson, setHoursPerPerson] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(65);

  const annualHoursSaved = Math.round(teamSize * hoursPerPerson * 50 * 0.8);
  const annualGrossSavings = annualHoursSaved * hourlyRate;
  const estimatedPlanCost = teamSize <= 15 ? 18000 : 34000;
  const netAnnualSavings = Math.max(0, annualGrossSavings - estimatedPlanCost);
  const paybackDays =
    annualGrossSavings > 0 ? Math.max(4, Math.round((estimatedPlanCost / annualGrossSavings) * 365)) : 30;

  const roiRatio =
    annualGrossSavings > 0 ? Math.min(94, Math.round((netAnnualSavings / annualGrossSavings) * 100)) : 0;

  const handleLockIn = () => {
    onApplyRoi({ teamSize, annualHoursSaved, netAnnualSavings, paybackDays });
    const el = document.getElementById('book-audit');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="calculator"
      className="border-t border-zinc-200/80 bg-white py-20 transition-colors dark:border-zinc-800 dark:bg-[#09090B] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Interactive ROI Simulator
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Model your payback before writing a line of code.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-8 rounded-3xl border border-zinc-200/90 bg-[#F8F9FC] p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.08)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-10 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="team-slider" className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    Operations & GTM Team Size
                  </label>
                  <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-zinc-900 shadow-2xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                    {teamSize} people
                  </span>
                </div>
                <input
                  id="team-slider"
                  type="range"
                  min="3"
                  max="60"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200/90 accent-indigo-600 dark:bg-zinc-800"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="hours-slider" className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    Manual Copy-Paste / Triage Hours per Person (Weekly)
                  </label>
                  <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-zinc-900 shadow-2xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                    {hoursPerPerson} hrs/wk
                  </span>
                </div>
                <input
                  id="hours-slider"
                  type="range"
                  min="1"
                  max="15"
                  value={hoursPerPerson}
                  onChange={(e) => setHoursPerPerson(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200/90 accent-indigo-600 dark:bg-zinc-800"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="rate-slider" className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    Blended Fully-Loaded Hourly Cost ($ USD)
                  </label>
                  <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-zinc-900 shadow-2xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                    ${hourlyRate}/hr
                  </span>
                </div>
                <input
                  id="rate-slider"
                  type="range"
                  min="25"
                  max="150"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200/90 accent-indigo-600 dark:bg-zinc-800"
                />
              </div>

              {/* Live Margin Allocation Bar */}
              <div className="rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                  <span>RETAINER COST ({100 - roiRatio}%)</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    NET RETAINED GAIN ({roiRatio}%)
                  </span>
                </div>
                <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <motion.div
                    animate={{ width: `${100 - roiRatio}%` }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    className="bg-indigo-500"
                  />
                  <motion.div
                    animate={{ width: `${roiRatio}%` }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    className="bg-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-zinc-950 p-7 text-white shadow-xl shadow-zinc-950/10 dark:border dark:border-indigo-500/30 dark:bg-zinc-950 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  Projected Year-1 Net Impact
                </div>

                <div className="mt-5">
                  <div className="text-xs text-zinc-400">Net Annual Savings (After Retainer)</div>
                  <div className="mt-1 text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">
                    <AnimatedCounter value={netAnnualSavings} prefix="$" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="text-xs text-zinc-400">Hours Reclaimed</div>
                    <div className="mt-1 font-mono text-xl font-bold text-emerald-400 tabular-nums">
                      <AnimatedCounter value={annualHoursSaved} suffix=" hrs" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Payback Window</div>
                    <div className="mt-1 font-mono text-xl font-bold text-indigo-300 tabular-nums">
                      <AnimatedCounter value={paybackDays} suffix=" days" />
                    </div>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleLockIn}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
              >
                Lock In Numbers & Book Audit
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
