import { motion } from 'framer-motion';

const CIRCUIT_PATHS = [
  {
    id: 'beam-indigo-1',
    d: 'M -40 140 H 340 L 380 180 V 340 H 620',
    color: '#4F46E5',
    duration: 5.5,
    delay: 0,
  },
  {
    id: 'beam-emerald-1',
    d: 'M 1480 220 H 1080 L 1040 260 V 420 H 780',
    color: '#059669',
    duration: 6.2,
    delay: 1.4,
  },
  {
    id: 'beam-indigo-2',
    d: 'M -40 520 H 460 L 500 480 H 960 L 1000 520 H 1480',
    color: '#4F46E5',
    duration: 7.5,
    delay: 2.2,
  },
  {
    id: 'beam-emerald-2',
    d: 'M 1180 -20 V 180 L 1140 220 V 580 L 1180 620 V 780',
    color: '#059669',
    duration: 6.8,
    delay: 0.8,
  },
  {
    id: 'beam-indigo-3',
    d: 'M 240 -20 V 240 L 280 280 V 600 L 240 640 V 780',
    color: '#4F46E5',
    duration: 7.2,
    delay: 3.1,
  },
];

export default function HeroCircuitBackground({ pointer }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft Daylight Atmospheric Mesh Wash */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/12 via-sky-400/10 to-emerald-400/10 blur-3xl dark:from-indigo-600/15 dark:via-indigo-500/5 dark:to-emerald-500/10" />

      {/* Base Dot Matrix */}
      <div className="absolute inset-0 bg-dot-matrix opacity-90" />

      {/* Interactive Cursor-Illuminated Blueprint Grid */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          backgroundImage: `
            linear-gradient(to right, rgba(79, 70, 229, 0.28) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(79, 70, 229, 0.28) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          WebkitMaskImage: `radial-gradient(300px circle at ${pointer.x}px ${pointer.y}px, black 0%, transparent 75%)`,
          maskImage: `radial-gradient(300px circle at ${pointer.x}px ${pointer.y}px, black 0%, transparent 75%)`,
        }}
      />

      {/* Soft Cursor Radial Glow */}
      <div
        className="absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${pointer.x}px ${pointer.y}px, rgba(79, 70, 229, 0.14), transparent 70%)`,
        }}
      />

      {/* Architectural Circuit Traces + Animated Glowing Signal Beams */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <filter id="pulse-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {CIRCUIT_PATHS.map((track) => (
          <g key={track.id}>
            <path
              d={track.d}
              stroke="currentColor"
              strokeWidth="1.15"
              className="text-zinc-300 dark:text-zinc-800/90"
            />

            <motion.path
              d={track.d}
              stroke={track.color}
              strokeWidth="2.4"
              strokeLinecap="round"
              filter="url(#pulse-glow)"
              initial={{ pathLength: 0.16, pathOffset: -0.2, opacity: 0 }}
              animate={{
                pathOffset: [-0.2, 1.1],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: track.duration,
                repeat: Infinity,
                repeatDelay: 1.2,
                delay: track.delay,
                ease: 'easeInOut',
              }}
            />
          </g>
        ))}

        {[
          [340, 140],
          [380, 180],
          [1080, 220],
          [1040, 260],
          [460, 520],
          [960, 480],
          [240, 240],
          [1180, 180],
        ].map(([cx, cy], idx) => (
          <g key={`${cx}-${cy}`}>
            <circle
              cx={cx}
              cy={cy}
              r="3.5"
              className="fill-white stroke-zinc-300 dark:fill-zinc-950 dark:stroke-zinc-700"
              strokeWidth="1.5"
            />
            <circle
              cx={cx}
              cy={cy}
              r="1.4"
              fill={idx % 2 === 0 ? '#4F46E5' : '#059669'}
            />
          </g>
        ))}
      </svg>

      {/* Seamless Bottom Blend into #F3F4F8 */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F3F4F8] to-transparent dark:from-[#09090B]" />
    </div>
  );
}
