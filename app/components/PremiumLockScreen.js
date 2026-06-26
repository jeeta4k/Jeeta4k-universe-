export default function PremiumLockScreen() {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 overflow-hidden">

      {/* HOLOGRAPHIC GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="holoLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {[...Array(20)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${i * 5}%`}
              y1="0%"
              x2={`${i * 5}%`}
              y2="100%"
              stroke="url(#holoLine)"
              strokeWidth="0.5"
              className="animate-[pulseLine_3s_ease-in-out_infinite]"
            />
          ))}

          {[...Array(20)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0%"
              y1={`${i * 5}%`}
              x2="100%"
              y2={`${i * 5}%`}
              stroke="url(#holoLine)"
              strokeWidth="0.5"
              className="animate-[pulseLine_3s_ease-in-out_infinite]"
            />
          ))}
        </svg>
      </div>

      {/* HOLOGRAPHIC LOCK CORE */}
      <div className="relative mb-10">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-purple-900 opacity-40 animate-spin"></div>

        {/* Middle pulsing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-purple-700 opacity-60 animate-[pulseGlow_2s_ease-in-out_infinite]"></div>

        {/* Inner lock */}
        <div className="w-32 h-32 rounded-full border-4 border-purple-500 flex items-center justify-center bg-black/40 backdrop-blur-md">
          <span className="text-6xl text-purple-300">🔒</span>
        </div>
      </div>

      {/* ACCESS DENIED */}
      <h1 className="text-4xl font-bold text-purple-400 tracking-[0.3em] mb-4">
        ACCESS DENIED
      </h1>

      {/* HOLOGRAPHIC SUBTEXT */}
      <p className="text-zinc-400 text-center max-w-lg mb-10 tracking-widest animate-pulse">
        Multi‑AI Fusion Mode is locked.  
        Premium authorization required to access advanced intelligence systems.
      </p>

      {/* UPGRADE BUTTON */}
      <button className="px-10 py-4 bg-gradient-to-r from-purple-700 to-purple-500 rounded-md text-white font-semibold tracking-widest hover:opacity-90 transition">
        UPGRADE TO PREMIUM
      </button>
    </div>
  );
}
