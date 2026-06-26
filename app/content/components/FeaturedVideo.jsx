export default function FeaturedVideo() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-gray-900 via-black to-gray-950 p-6 md:p-8 transition-all duration-300 hover:scale-[1.06] hover:shadow-[0_0_80px_rgba(255,215,0,0.35)] hover:border-yellow-400">
      
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -top-10 -left-10 h-52 w-52 rounded-full bg-blue-500 blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full bg-yellow-500 blur-2xl animate-pulse"></div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
        
        <div className="flex-1">
          <p className="text-xs uppercase tracking-[0.2em] text-yellow-400 mb-2">
            Featured Clip
          </p>

          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
            Jeeta4K Universe — Origin Sequence
          </h2>

          <p className="text-sm md:text-base text-gray-300 mb-4 max-w-xl">
            A cinematic breakdown of how the Jeeta Universe came to life — blending aviation, motion graphics, and creator‑driven energy.
          </p>

          <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
            <span className="px-2 py-1 rounded-full bg-gray-900 border border-gray-700">4K • HDR</span>
            <span className="px-2 py-1 rounded-full bg-gray-900 border border-gray-700">12 min</span>
            <span className="px-2 py-1 rounded-full bg-gray-900 border border-gray-700">Motion Graphics</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-yellow-400 text-black px-5 py-2 text-sm font-semibold shadow-lg shadow-yellow-500/40 hover:bg-yellow-300 transition">
              ▶ Play Featured Clip
            </button>

            <button className="inline-flex items-center gap-2 rounded-full border border-gray-600 bg-black/60 px-5 py-2 text-sm text-gray-200 hover:border-yellow-400 hover:text-yellow-300 transition">
              More Details
            </button>
          </div>
        </div>

        <div className="flex-1">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gray-700 bg-black transition-all duration-300 hover:scale-[1.05]">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-black to-purple-900 opacity-70"></div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-16 w-16 rounded-full border border-yellow-400 bg-black/70 flex items-center justify-center shadow-lg shadow-yellow-500/40 hover:scale-110 transition">
                <span className="ml-1 text-yellow-400 text-2xl">▶</span>
              </div>
            </div>

            <div className="absolute bottom-3 left-3 text-xs text-gray-300 bg-black/60 px-2 py-1 rounded-full border border-gray-700">
              Jeeta+ Original
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
