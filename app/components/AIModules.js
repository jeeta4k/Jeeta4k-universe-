export default function AIModules({ isPremium }) {
  const modules = [
    {
      name: "NEURAL SCAN",
      desc: "Deep‑pattern analysis across encrypted datasets.",
      locked: !isPremium,
    },
    {
      name: "FUSION ENGINE",
      desc: "Multi‑AI synchronization for enhanced reasoning.",
      locked: !isPremium,
    },
    {
      name: "SHADOW ARCHIVE",
      desc: "Access to suppressed and forgotten digital records.",
      locked: !isPremium,
    },
    {
      name: "PREDICTION CORE",
      desc: "High‑level forecasting using multi‑model inference.",
      locked: !isPremium,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 px-4">

      {modules.map((mod, i) => (
        <div
          key={i}
          className="relative p-8 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden"
        >
          {/* Holographic Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full">
              <defs>
                <linearGradient id={`moduleHolo${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>

              {[...Array(40)].map((_, j) => (
                <line
                  key={`v-${j}`}
                  x1={`${j * 2.5}%`}
                  y1="0%"
                  x2={`${j * 2.5}%`}
                  y2="100%"
                  stroke={`url(#moduleHolo${i})`}
                  strokeWidth="0.4"
                  className="animate-[pulseLine_4s_ease-in-out_infinite]"
                />
              ))}
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10">

            {/* Module Name */}
            <h2 className="text-2xl font-bold text-purple-300 tracking-widest mb-4">
              {mod.name}
            </h2>

            {/* Description */}
            <p className="text-zinc-400 text-sm mb-6">
              {mod.desc}
            </p>

            {/* Status */}
            <div
              className={`px-4 py-2 rounded-md text-sm font-semibold tracking-widest border inline-block
                ${mod.locked
                  ? "border-zinc-700 text-zinc-500"
                  : "border-purple-500 text-purple-300 bg-black/40 backdrop-blur-md"
                }
              `}
            >
              {mod.locked ? "LOCKED" : "ACTIVE"}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
