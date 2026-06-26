export default function ProfilePanel({ isPremium }) {
  return (
    <div className="relative p-8 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden mt-20 max-w-xl mx-auto">

      {/* Holographic Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="profileHolo" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {[...Array(40)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${i * 2.5}%`}
              y1="0%"
              x2={`${i * 2.5}%`}
              y2="100%"
              stroke="url(#profileHolo)"
              strokeWidth="0.4"
              className="animate-[pulseLine_4s_ease-in-out_infinite]"
            />
          ))}
        </svg>
      </div>

      {/* Avatar + Name */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Avatar Ring */}
        <div className="relative mb-6">
          <div className="w-28 h-28 rounded-full border-4 border-purple-500 animate-[pulseGlow_2s_ease-in-out_infinite] flex items-center justify-center bg-black/40 backdrop-blur-md">
            <span className="text-4xl text-purple-300">👤</span>
          </div>

          {/* Holographic Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-purple-900 opacity-40 animate-spin"></div>
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold text-purple-300 tracking-widest mb-2">
          USER: JONATHAN
        </h2>

        {/* Premium Badge */}
        <div
          className={`px-4 py-2 rounded-md text-sm font-semibold tracking-widest border mb-6
            ${isPremium 
              ? "border-purple-500 text-purple-300 bg-black/40 backdrop-blur-md" 
              : "border-zinc-700 text-zinc-500"
            }
          `}
        >
          {isPremium ? "PREMIUM ACCESS" : "STANDARD ACCESS"}
        </div>

        {/* Stats */}
        <div className="w-full text-center text-zinc-400 text-sm tracking-widest space-y-2">
          <p>AI FUSION LEVEL: {isPremium ? "LEVEL 5 — FULL SYNC" : "LEVEL 1 — LOCKED"}</p>
          <p>QUERIES LOGGED: 0</p>
          <p>ACCESS TIER: {isPremium ? "UNRESTRICTED" : "LIMITED"}</p>
        </div>
      </div>
    </div>
  );
}
