const followers = [
  { id: 1, name: 'FluxCreator', handle: '@flux', status: 'LIVE' },
  { id: 2, name: 'NovaBeats', handle: '@nova', status: 'TRENDING' },
  { id: 3, name: 'KicksWave', handle: '@kicks', status: 'NEW' },
  { id: 4, name: 'MiloMoves', handle: '@milo', status: 'FAN' },
  { id: 5, name: 'StreetLace', handle: '@street', status: 'LIVE' },
];

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function FollowersStrip() {
  return (
    <section className="bg-[#07050c] border-t border-zinc-900 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Creators</p>
            <h2 className="text-3xl font-bold tracking-tight text-white">Creators you follow</h2>
          </div>
          <button className="rounded-full border border-amber-400/20 bg-amber-500/10 px-5 py-2 text-sm font-semibold text-amber-200 transition hover:border-amber-300/50 hover:bg-amber-500/15">
            Explore creators
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900">
          {followers.map((creator, index) => (
            <div key={creator.id} className="min-w-[190px] rounded-[2rem] border border-zinc-800 bg-zinc-900/80 p-4 shadow-xl shadow-purple-500/5 transition hover:border-purple-500/40">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-700 via-fuchsia-700 to-violet-700 text-xl font-semibold text-white shadow-lg shadow-purple-500/20">
                  {initials(creator.name)}
                </div>
                <div>
                  <p className="text-base font-semibold text-white">{creator.name}</p>
                  <p className="text-sm text-zinc-500">{creator.handle}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-zinc-400">
                <span className="rounded-full bg-zinc-950/80 px-3 py-1 uppercase tracking-[0.35em] text-xs text-purple-300">{creator.status}</span>
                <button className="rounded-full bg-purple-600/10 px-3 py-1 text-xs font-semibold text-purple-200 hover:bg-purple-600/20">
                  Follow
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
