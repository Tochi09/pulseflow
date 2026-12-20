import { useState, useEffect } from 'react';
import { Activity, Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('pulseflow-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pulseflow-theme', 'light');
    }
  }, [dark]);

  const navLinks = [
    { label: 'Architecture', href: '#workflows' },
    { label: 'ROI Simulator', href: '#calculator' },
    { label: 'Security', href: '#security' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <header className="sticky top-4 z-50 px-4">
      <div className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-zinc-200/90 bg-white/85 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md transition-colors dark:border-zinc-800 dark:bg-zinc-900/85 sm:px-6">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-indigo-500">
            <Activity className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm font-bold tracking-tight text-zinc-950 dark:text-white">
            PulseFlow
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Theme Switcher Button */}
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-amber-300 dark:hover:border-zinc-600"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href="#book-audit"
            className="hidden items-center gap-1 rounded-full bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-white md:inline-flex"
          >
            Book Audit
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="rounded-full p-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-4xl rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book-audit"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white dark:bg-indigo-600"
            >
              Book 15-Min Audit
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}