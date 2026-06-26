"use client"

import React, { useState } from "react";

const STATS = [
  { label: "Videos", value: "124" },
  { label: "Subscribers", value: "8,420" },
  { label: "Earnings", value: "$12.3k" },
];

export default function FourKStudiosPage() {
  const [tab, setTab] = useState<"overview" | "tools" | "analytics">("overview");

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <header className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-700 via-pink-600 to-crimson-500 border-2 border-purple-500">
            <div className="text-2xl">🎬</div>
          </div>
          <div>
            <h1 className="text-3xl font-semibold">4K Studios</h1>
            <p className="text-sm text-gray-300">Creator hub: manage uploads, view analytics, and collaborate with tools built for pros.</p>
          </div>
        </div>
      </header>

      <nav className="max-w-6xl mx-auto mb-6">
        <div className="flex gap-3 bg-zinc-900/40 p-2 rounded-full border border-purple-800">
          {[
            { id: "overview", label: "Overview" },
            { id: "tools", label: "Tools" },
            { id: "analytics", label: "Analytics" },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id as any)} className={`px-4 py-2 rounded-full ${tab === t.id ? "bg-gradient-to-r from-purple-600 to-pink-500" : "text-gray-300"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="p-4 rounded-lg bg-zinc-900/40 border border-purple-800">
            <div className="text-sm text-gray-400">{s.label}</div>
            <div className="text-2xl font-bold">{s.value}</div>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto">
        {tab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800">
              <h3 className="font-semibold mb-2">Recent Activity</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• Uploaded: "Neon City Timelapse" — 4K HDR</li>
                <li>• Collaboration request from @cass</li>
                <li>• New comment: "Love the grade on Scene 3"</li>
              </ul>
            </div>

            <div className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800">
              <h3 className="font-semibold mb-2">Community Tools</h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-purple-600">Collaboration Rooms</div>
                <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-pink-600">Asset Library</div>
                <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-crimson-600">Sync Projects</div>
              </div>
            </div>
          </div>
        )}

        {tab === "tools" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Editor", desc: "Trim, color grade, and export." },
              { name: "Batch Uploader", desc: "Queue and process multiple files." },
              { name: "Asset Manager", desc: "Organize footage and versions." },
            ].map((tool) => (
              <div key={tool.name} className="p-6 rounded-xl bg-gradient-to-b from-zinc-900/50 to-zinc-900/60 border border-purple-700">
                <h4 className="font-bold mb-1">{tool.name}</h4>
                <p className="text-sm text-gray-300 mb-3">{tool.desc}</p>
                <button className="py-2 px-3 rounded-md bg-purple-600">Open</button>
              </div>
            ))}
          </div>
        )}

        {tab === "analytics" && (
          <div className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800">
            <h3 className="font-semibold mb-3">Engagement</h3>
            <p className="text-sm text-gray-300">View watch-time, audience retention, and revenue breakdowns over custom ranges.</p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 rounded-md bg-zinc-900/20">Watch Time: 1.2M mins</div>
              <div className="p-3 rounded-md bg-zinc-900/20">Avg View Duration: 4:12</div>
              <div className="p-3 rounded-md bg-zinc-900/20">Top Region: US</div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

