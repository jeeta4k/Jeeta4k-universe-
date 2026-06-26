export default function SearchResults({ isPremium, results }) {
  return (
    <div className="mt-20 max-w-5xl mx-auto">

      <h2 className="text-3xl font-bold text-purple-300 tracking-widest text-center mb-10">
        SEARCH RESULTS
      </h2>

      {!isPremium && results.length === 0 && (
        <p className="text-center text-zinc-500 tracking-widest">
          Free searches deliver limited results. Upgrade to premium for the complete vault.
        </p>
      )}

      {!isPremium && results.length > 0 && (
        <p className="text-center text-zinc-500 tracking-widest mb-8">
          Showing limited results for free users. Premium unlocks the full archive.
        </p>
      )}

      {isPremium && results.length === 0 && (
        <p className="text-center text-zinc-500 tracking-widest">
          No results found.
        </p>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {results.map((item, i) => (
            <div
              key={i}
              className="relative p-6 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg className="w-full h-full">
                  <defs>
                    <linearGradient id={`resultHolo${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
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
                      stroke={`url(#resultHolo${i})`}
                      strokeWidth="0.4"
                      className="animate-[pulseLine_4s_ease-in-out_infinite]"
                    />
                  ))}
                </svg>
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold text-purple-300 tracking-widest mb-3">
                  {item.title}
                </h3>

                <p className="text-zinc-400 text-sm mb-4">
                  {item.description}
                </p>

                <div className="text-xs text-zinc-500 tracking-widest">
                  SOURCE: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
