const stories = [
  { name: 'Premium', status: 'LIVE' },
  { name: 'Reels', status: 'TREND' },
  { name: 'AI', status: 'SEARCH' },
  { name: 'Betting', status: 'EDGE' },
  { name: 'Creators', status: 'HOT' },
];

function bubbleColor(status) {
  if (status === 'LIVE') return 'from-rose-500 via-orange-400 to-amber-400';
  if (status === 'TREND') return 'from-violet-500 via-fuchsia-500 to-sky-500';
  if (status === 'SEARCH') return 'from-cyan-400 via-indigo-500 to-violet-500';
  if (status === 'EDGE') return 'from-emerald-400 via-lime-400 to-yellow-300';
  return 'from-purple-500 via-pink-500 to-orange-400';
}

export default function StoriesStrip() {
  return (
    <section className="mb-10 overflow-hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">Stories</p>
          <h2 className="text-2xl font-semibold text-white">Swipe through featured drops</h2>
        </div>
        <p className="hidden text-sm text-zinc-400 md:block">Quick access to premium reels, search, betting, and creator tools.</p>
      </div>

      <div className="mt-6 scroll-mt-16 flex gap-4 overflow-x-auto px-6 pb-4 lg:px-8">
        {stories.map((story) => (
          <div key={story.name} className="min-w-[120px] rounded-[2rem] border border-zinc-800 bg-zinc-950/85 p-4 text-center shadow-xl shadow-purple-500/5">
            <div className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${bubbleColor(story.status)} text-lg text-white shadow-2xl shadow-black/30`}>
              {story.name[0]}
            </div>
            <p className="text-sm font-semibold text-white">{story.name}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-400 mt-1">{story.status}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
