export default function ForbiddenSearchSection() {
  return (
    <section className="rounded-[2rem] border border-purple-500/20 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 p-8 shadow-2xl shadow-purple-500/10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-pink-400">Forbidden Search</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-white">AI-powered uncensored search for hidden content</h2>
          <p className="mt-4 text-zinc-400 leading-8">
            Explore the web beyond algorithmic walls. Our premium search combines advanced AI engines and private indexing to surface deep content, academic archives, and politically hidden material in one secure portal.
          </p>
        </div>

        <div className="relative rounded-[1.75rem] border border-zinc-800 bg-black/80 p-6 shadow-xl shadow-black/40">
          <div className="mb-4 rounded-3xl bg-zinc-950/80 p-5 text-sm text-zinc-300">
            <p className="font-semibold text-white">Search Prompt</p>
            <p>Find unfiltered sources, hidden forums, and off-grid content not ranked by ordinary search engines.</p>
          </div>
          <button className="w-full rounded-3xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500">
            Launch Forbidden Search
          </button>
        </div>
      </div>
    </section>
  );
}
