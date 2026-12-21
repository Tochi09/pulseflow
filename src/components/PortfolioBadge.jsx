import { ArrowUpRight } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/2349072534867?text=Hi%20Tochukwu%2C%20I%20need%20a%20website%20built%20and%20wanted%20to%20reach%20out.';

export default function PortfolioBadge() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 px-3.5 py-2 text-xs shadow-lg shadow-zinc-950/10 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-black/40"
    >
      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
      <span className="text-zinc-600 dark:text-zinc-400">
        Built by{' '}
        <strong className="font-semibold text-zinc-950 dark:text-white">
          Igwebuike Tochukwu Benjamin
        </strong>
      </span>
      <span className="hidden text-zinc-300 dark:text-zinc-700 sm:inline">|</span>
      <span className="hidden items-center gap-0.5 font-semibold text-indigo-600 dark:text-indigo-400 sm:inline-flex">
        Get a site like this
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}
