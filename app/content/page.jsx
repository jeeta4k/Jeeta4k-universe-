import FeaturedVideo from "./components/FeaturedVideo";
import Hero from "./components/Hero";
import Filters from "./components/Filters";
import VideoGrid from "./components/VideoGrid";

export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <Hero />
        <div className="mb-12 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-3">Featured Content</h2>
              <p className="text-zinc-400 max-w-2xl">
                Explore curated videos and exclusive original productions from your Jeeta4K library.
              </p>
            </div>
            <FeaturedVideo />
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/60 p-6">
              <h3 className="text-xl font-semibold mb-4">Categories</h3>
              <Filters />
            </div>
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/60 p-6">
              <h3 className="text-xl font-semibold mb-4">What’s New</h3>
              <p className="text-zinc-400">
                Browse the latest updates, creator shows, and viral breakdowns in your feed.
              </p>
            </div>
          </aside>
        </div>

        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-bold">Video Library</h2>
            <p className="text-zinc-400 max-w-2xl mt-2">
              A selection of top clips, tutorials, and original productions.
            </p>
          </div>
          <VideoGrid />
        </section>
      </div>
    </main>
  );
}
