export default function PremiumHeader({ isPremium }) {
  return (
    <header className="w-full px-6 py-4 bg-black border-b border-zinc-800 flex items-center justify-between relative overflow-hidden">

      {/* Holographic background grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="headerHolo" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {[...Array(30)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${i * 3.5}%`}
              y1="0%"
              x2={`${i * 3.5}%`}
              y2="100%"
              stroke="url(#headerHolo)"
              strokeWidth="0.4"
              className="animate-[pulseLine_4s_ease-in-out_infinite]"
            />
          ))}
        </svg>
      </div>

      {/* LEFT SIDE — BRAND */}
      <div className="flex items-center gap-3 z-10">
        <div className="w-10 h-10 rounded-full border-2 border-purple-500 flex items-center justify-center bg-black/40 backdrop-blur-md">
          <span className="text-purple-300 text-xl font-bold">⚡</span>
        </div>

        <h1 className="text-xl font-bold tracking-widest text-purple-300">
          JEETA4K ENGINE
        </h1>
      </div>

      {/* RIGHT SIDE — STATUS */}
      <div className="flex items-center gap-6 z-10">

        {/* AI Fusion Indicator */}
        <div className="flex flex-col items-end">
          <p className="text-xs text-zinc-500 tracking-widest">AI FUSION LEVEL</p>
          <p className="text-purple-400 font-semibold tracking-widest">
            {isPremium ? "UNLOCKED" : "RESTRICTED"}
          </p>
        </div>

        {/* Premium Badge */}
        <div
          className={`px-4 py-2 rounded-md text-sm font-semibold tracking-widest border 
            ${isPremium 
              ? "border-purple-500 text-purple-300 bg-black/40 backdrop-blur-md" 
              : "border-zinc-700 text-zinc-500"
            }
          `}
        >
          {isPremium ? "PREMIUM ACTIVE" : "STANDARD MODE"}
        </div>
      </div>
    </header>
  );
}
