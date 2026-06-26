const videos = [
  { id: 1, title: "Aviation Systems Deep Dive", tag: "Aviation", duration: "8 min" },
  { id: 2, title: "Jeeta Sports Breakdown", tag: "Sports", duration: "12 min" },
  { id: 3, title: "Viral Clip Teaser", tag: "Viral Clips", duration: "3 min" },
  { id: 4, title: "Training & Mindset", tag: "Personal", duration: "10 min" },
];

export default function VideoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video) => (
        <div
          key={video.id}
          className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-black/70 hover:border-yellow-400 transition"
        >
          <div className="relative aspect-video w-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-black to-purple-900 opacity-70 group-hover:opacity-90 transition" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-12 w-12 rounded-full border border-yellow-400 bg-black/70 flex items-center justify-center shadow-lg shadow-yellow-500/40 group-hover:scale-105 transition">
                <span className="ml-1 text-yellow-400 text-xl">▶</span>
              </div>
            </div>
            <div className="absolute bottom-2 left-2 text-xs text-gray-300 bg-black/60 px-2 py-1 rounded-full border border-gray-700">
              {video.tag}
            </div>
            <div className="absolute bottom-2 right-2 text-xs text-gray-300 bg-black/60 px-2 py-1 rounded-full border border-gray-700">
              {video.duration}
            </div>
          </div>

          <div className="p-4">
            <h3 className="text-sm md:text-base font-semibold text-white mb-1 line-clamp-2">
              {video.title}
            </h3>
            <p className="text-xs text-gray-400">Jeeta+ • Motion • {video.tag}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
