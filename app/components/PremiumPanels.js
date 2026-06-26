export default function PremiumPanels({ isPremium }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 px-4">

      {/* PANEL 1 — AI FUSION STATUS */}
      <div className="relative p-6 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden">

        {/* Holographic grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="panelHolo1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {[...Array(25)].map((_, i) => (
              <line
                key={`v1-${i}`}
                x1={`${i * 4}%`}
                y1="0%"
                x2={`${i * 4}%`}
                y2="100%"
                stroke="url(#panelHolo1)"
                strokeWidth="0.4"
                className="animate-[pulseLine_4s_ease-in-out_infinite]"
              />
            ))}
          </svg>
        </div>

        <h2 className="text-xl font-bold text-purple-300 tracking-widest mb-4">
          AI FUSION STATUS
        </h2>

        <p className="text-zinc-400 text-sm mb-4">
          System fusion level indicates how deeply the AI engines are synchronized.
        </p>

        <p className="text-3xl font-bold tracking-widest text-purple-400">
          {isPremium ? "LEVEL 5 — FULL SYNC" : "LEVEL 1 — LOCKED"}
        </p>
      </div>

      {/* PANEL 2 — QUERY HISTORY */}
      <div className="relative p-6 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden">

        {/* Holographic grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="panelHolo2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {[...Array(25)].map((_, i) => (
              <line
                key={`v2-${i}`}
                x1={`${i * 4}%`}
                y1="0%"
                x2={`${i * 4}%`}
                y2="100%"
                stroke="url(#panelHolo2)"
                strokeWidth="0.4"
                className="animate-[pulseLine_4s_ease-in-out_infinite]"
              />
            ))}
          </svg>
        </div>

        <h2 className="text-xl font-bold text-purple-300 tracking-widest mb-4">
          QUERY HISTORY
        </h2>

        <p className="text-zinc-400 text-sm mb-4">
          Recent forbidden engine queries will appear here.
        </p>

        <div className="text-zinc-500 italic">
          No queries logged.
        </div>
      </div>

      {/* PANEL 3 — SYSTEM DIAGNOSTICS */}
      <div className="relative p-6 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden">

        {/* Holographic grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="panelHolo3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {[...Array(25)].map((_, i) => (
              <line
                key={`v3-${i}`}
                x1={`${i * 4}%`}
                y1="0%"
                x2={`${i * 4}%`}
                y2="100%"
                stroke="url(#panelHolo3)"
                strokeWidth="0.4"
                className="animate-[pulseLine_4s_ease-in-out_infinite]"
              />
            ))}
          </svg>
        </div>

        <h2 className="text-xl font-bold text-purple-300 tracking-widest mb-4">
          SYSTEM DIAGNOSTICS
        </h2>

        <p className="text-zinc-400 text-sm mb-4">
          Real‑time system health and AI engine performance.
        </p>

        <ul className="text-zinc-300 text-sm space-y-2">
          <li>• Engine A — Stable</li>
          <li>• Engine B — Stable</li>
          <li>• Engine C — Stable</li>
          <li>• Neural Grid — Active</li>
        </ul>
      </div>

      {/* PANEL 4 — PREMIUM INSIGHTS */}
      <div className="relative p-6 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden">

        {/* Holographic grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="panelHolo4" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {[...Array(25)].map((_, i) => (
              <line
                key={`v4-${i}`}
                x1={`${i * 4}%`}
                y1="0%"
                x2={`${i * 4}%`}
                y2="100%"
                stroke="url(#panelHolo4)"
                strokeWidth="0.4"
                className="animate-[pulseLine_4s_ease-in-out_infinite]"
              />
            ))}
          </svg>
        </div>

        <h2 className="text-xl font-bold text-purple-300 tracking-widest mb-4">
          PREMIUM INSIGHTS
        </h2>

        <p className="text-zinc-400 text-sm mb-4">
          Exclusive intelligence modules available only in premium mode.
        </p>

        <p className="text-purple-400 font-semibold tracking-widest">
          {isPremium ? "ACCESS GRANTED" : "ACCESS LOCKED"}
        </p>
      </div>
    </div>
  );
}
