import { useEffect, useState } from 'react';

export default function TrendingFeed() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/recommendations')
      .then((r) => r.json())
      .then((list) => {
        if (mounted) setVideos(list);
      })
      .catch(() => {
        setVideos([]);
      });
    return () => (mounted = false);
  }, []);

  const display = videos.length ? videos : [
    { id: 1, title: 'Street Ball Showdown', creator: 'JRizzle', tag: 'Viral', views: '1.2M', time: '2m ago' },
    { id: 2, title: 'Sneaker Unboxing Live', creator: 'KicksWave', tag: 'Live', views: '420K', time: '5m ago' },
    { id: 3, title: 'Dance Drop Challenge', creator: 'MiloMoves', tag: 'Trending', views: '980K', time: '10m ago' },
    { id: 4, title: 'Behind the Beat', creator: 'NovaBeats', tag: 'Music', views: '650K', time: '18m ago' },
  ];

  return (
    <section className="bg-[#08080f]/95 border-t border-zinc-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-purple-400 mb-2">Trending Feed</p>
            <h2 className="text-4xl font-bold tracking-tight">The videos everyone is watching now</h2>
          </div>
          <p className="text-zinc-400 max-w-xl">
            Scroll through the hottest clips, viral stunts, live drops, and creator highlights that are blowing up across the platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {display.map((video) => (
            <article
              key={video.id}
              className="group overflow-hidden rounded-[2rem] border border-zinc-800 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.16),transparent_40%),#060507] shadow-2xl shadow-purple-500/10 transition hover:border-amber-300/50"
            >
              <div className="relative aspect-video bg-gradient-to-br from-violet-900 via-black to-[#09060d]">
                {video.processedUrl ? (
                  <video src={video.processedUrl} className="w-full h-full object-cover" muted />
                ) : video.url ? (
                  <video src={video.url} className="w-full h-full object-cover" muted />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.3),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.2),_transparent_20%)]" />
                )}
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <span className="self-start rounded-full bg-black/60 px-3 py-1 text-xs uppercase tracking-[0.35em] text-purple-200">
                    {video.tag || 'Live'}
                  </span>
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-200">
                    <span className="rounded-full bg-black/60 px-3 py-1">{video.views || ''}</span>
                    <span className="rounded-full bg-black/60 px-3 py-1">{video.time || ''}</span>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/40 shadow-xl shadow-black/50 transition group-hover:scale-110">
                    <span className="text-2xl text-white">▶</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{video.title}</h3>
                <p className="text-sm text-zinc-400 mb-4">{video.creator}</p>
                <button className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-2 text-sm text-purple-200 transition hover:bg-purple-500/20">
                  <span>Watch Now</span>
                </button>
                <button
                  onClick={async () => {
                    const amount = parseFloat(prompt('Tip amount (USD)', '1')); if (!amount) return;
                    const creatorId = video.creator || 'unknown';
                    await fetch('/api/creator/tip', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ creatorId, amount }) });
                    alert('Thanks — tip recorded (simulated).');
                  }}
                  className="ml-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-500/20"
                >
                  Tip
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
