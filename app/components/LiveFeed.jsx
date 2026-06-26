const liveRooms = [
  { id: 1, title: "RPG Beat Live", host: "NovaBeats", viewers: "4.1K", category: "Music" },
  { id: 2, title: "Hoops Live Jam", host: "StreetLace", viewers: "3.7K", category: "Sports" },
  { id: 3, title: "Style Drop Room", host: "KicksWave", viewers: "2.2K", category: "Fashion" },
];

export default function LiveFeed() {
  return (
    <section className="bg-[#050507] border-t border-zinc-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300 mb-2">Live Rooms</p>
            <h2 className="text-4xl font-bold tracking-tight text-white">Join creators on air</h2>
          </div>
          <p className="text-zinc-400 max-w-xl">
            Real-time broadcasts, interactive chat, and exclusive drops from creators who are live right now.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {liveRooms.map((room) => (
            <div key={room.id} className="rounded-[2rem] border border-zinc-800 bg-black/70 p-6 shadow-xl shadow-cyan-500/10 transition hover:border-cyan-400/50">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Live</p>
                  <h3 className="text-2xl font-semibold text-white">{room.title}</h3>
                </div>
                <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300">
                  {room.viewers}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl bg-zinc-950/70 p-4">
                  <p className="text-sm text-zinc-400">Host</p>
                  <p className="text-lg font-semibold text-white">{room.host}</p>
                </div>
                <div className="rounded-3xl bg-zinc-950/70 p-4">
                  <p className="text-sm text-zinc-400">Category</p>
                  <p className="text-lg font-semibold text-white">{room.category}</p>
                </div>
              </div>

              <button className="mt-6 w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-400">
                Join Room
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
