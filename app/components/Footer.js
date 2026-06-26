export default function Footer() {
  return (
    <footer className="relative w-full mt-20 py-10 bg-black border-t border-purple-700/40 overflow-hidden">

      {/* Holographic Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="footerHolo" x1="0%" y1="0%" x2="100%" y2="0%">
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
              stroke="url(#footerHolo)"
              strokeWidth="0.4"
              className="animate-[pulseLine_5s_ease-in-out_infinite]"
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">

        <h2 className="text-purple-300 text-xl font-bold tracking-widest mb-4">
          JEETA4K UNIVERSE
        </h2>

        <p className="text-zinc-500 tracking-widest text-sm mb-6">
          Encrypted Systems • Multi‑AI Fusion • Forbidden Archives
        </p>

        <p className="text-zinc-600 text-xs tracking-widest">
          © {new Date().getFullYear()} JEETA4K. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
