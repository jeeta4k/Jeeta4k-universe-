"use client";
import { useEffect, useRef, useState } from 'react';

const sampleVideos = [
  {
    id: 1,
    title: 'Night Pulse Drop',
    creator: 'FluxCreator',
    tag: 'Music',
    views: '1.8M',
    likes: '14.2K',
    comments: '1.4K',
    shares: '320',
    time: '2m ago',
    poster: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/videos/website-intro.mp4',
  },
  {
    id: 2,
    title: 'Skate Park Spin',
    creator: 'StreetLace',
    tag: 'Sports',
    views: '980K',
    likes: '9.8K',
    comments: '800',
    shares: '210',
    time: '7m ago',
    poster: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/videos/website-intro.mp4',
  },
  {
    id: 3,
    title: 'Glow FX Remix',
    creator: 'NovaBeats',
    tag: 'Live',
    views: '1.2M',
    likes: '11.6K',
    comments: '1.1K',
    shares: '270',
    time: '12m ago',
    poster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/videos/website-intro.mp4',
  },
  {
    id: 4,
    title: 'Hype Fashion Drop',
    creator: 'KicksWave',
    tag: 'Trend',
    views: '760K',
    likes: '7.4K',
    comments: '620',
    shares: '150',
    time: '22m ago',
    poster: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/videos/website-intro.mp4',
  },
];

export default function FallingVideoFeed() {
  const [videos, setVideos] = useState([]);
  const containerRef = useRef(null);
  const cardRefs = useRef({});
  const videoRefs = useRef({});

  useEffect(() => {
    let mounted = true;
    fetch('/api/recommendations')
      .then((res) => res.json())
      .then((list) => {
        if (mounted && Array.isArray(list) && list.length) {
          setVideos(list);
        }
      })
      .catch(() => {
        setVideos([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const parent = containerRef.current;
    if (!parent) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.dataset.id;
          const video = videoRefs.current[id];
          if (!video) return;
          if (entry.intersectionRatio > 0.55) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { root: parent, threshold: [0.55] }
    );

    Object.values(cardRefs.current).forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      observer.disconnect();
    };
  }, [videos]);

  const items = videos.length ? videos : sampleVideos;

  return (
    <section className="bg-[#07060d] border-t border-zinc-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300 mb-2">Falling Video Feed</p>
            <h2 className="text-4xl font-bold tracking-tight text-white">Scroll through the premium vertical feed</h2>
          </div>
          <p className="text-zinc-400 max-w-xl">
            Flick up through the hottest Jeeta4k clips in a luxury TikTok-style feed, with immersive fullscreen cards and premium creator moments.
          </p>
        </div>

        <div ref={containerRef} className="h-[82vh] overflow-y-scroll snap-y snap-mandatory rounded-[2rem] border border-zinc-800 bg-zinc-950/80 shadow-2xl shadow-purple-500/10">
          {items.map((video) => (
            <article
              key={video.id}
              data-id={video.id}
              ref={(el) => {
                if (el) cardRefs.current[video.id] = el;
                else delete cardRefs.current[video.id];
              }}
              className="snap-start relative flex h-[80vh] items-end overflow-hidden rounded-[2rem] border-b border-zinc-900 bg-zinc-950/90"
            >
              <video
                ref={(node) => {
                  if (node) videoRefs.current[video.id] = node;
                  else delete videoRefs.current[video.id];
                }}
                className="absolute inset-0 h-full w-full object-cover"
                src={video.processedUrl || video.url || video.videoUrl}
                poster={video.poster}
                muted
                loop
                playsInline
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
              <div className="absolute right-6 top-[50%] z-20 flex -translate-y-1/2 flex-col items-center gap-4">
                <button className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70 text-white shadow-lg shadow-black/40 transition hover:bg-purple-600/90">
                  ♥
                </button>
                <span className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-zinc-300">{video.likes || '12.4K'}</span>
                <button className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70 text-white shadow-lg shadow-black/40 transition hover:bg-emerald-500/90">
                  💬
                </button>
                <span className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-zinc-300">{video.comments || '1.1K'}</span>
                <button className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70 text-white shadow-lg shadow-black/40 transition hover:bg-sky-500/90">
                  ↗
                </button>
                <span className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-zinc-300">{video.shares || '320'}</span>
                <button className="mt-4 rounded-full bg-purple-600/95 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white shadow-lg shadow-black/40 transition hover:bg-purple-500">
                  Subscribe
                </button>
              </div>
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <div className="mb-4 flex items-center justify-between rounded-full bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.35em] text-purple-200 shadow-lg shadow-black/30">
                  <span>{video.tag || 'Featured'}</span>
                  <span>{video.views || '0 views'}</span>
                </div>
                <div className="max-w-2xl space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">{video.creator || 'Creator'}</p>
                    <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{video.title}</h3>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button className="inline-flex items-center gap-2 rounded-full bg-purple-600/90 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500">
                      ▶ Watch
                    </button>
                    <p className="text-sm text-zinc-300">{video.time || 'Just now'}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
