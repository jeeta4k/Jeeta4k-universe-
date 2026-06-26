"use client";

import React, { useState } from "react";

export default function SportsUniverse() {
  const [tab, setTab] = useState("highlights");

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 bg-black/70 backdrop-blur-md border-b border-purple-700/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#050003] to-[#22000a] flex items-center justify-center text-3xl">⚽</div>
            <div>
              <h1 className="text-2xl font-extrabold">Sports Universe</h1>
              <p className="text-sm text-gray-400">Highlights, live scores & AI analysis</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {[
              { id: "highlights", label: "Highlights" },
              { id: "scores", label: "Live Scores" },
              { id: "analysis", label: "AI Analysis" },
              { id: "creators", label: "Creators" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-all ${
                  tab === t.id ? "text-[#7A00FF] bg-white/5" : "text-gray-300 hover:bg-white/3"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <section className="mb-8">
          <div className="p-6 rounded-2xl border border-purple-700/30 bg-gradient-to-br from-[#020004] to-black">
            <h2 className="text-xl font-black text-[#FFD700]">{tab === "highlights" ? "Highlights" : tab.toUpperCase()}</h2>
            <p className="text-gray-400 mt-2">Cinematic reels, instant replays and AI-powered insights for every game.</p>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-extrabold mb-4 text-[#b11226]">Featured Tools</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Highlight Cutter", desc: "Auto-extract best moments", icon: "✂️" },
              { name: "Scoreboard Feed", desc: "Live scores aggregated", icon: "🧾" },
              { name: "AI Play Analyzer", desc: "Tactical breakdowns & win-prob", icon: "🤖" },
              { name: "Injury Predictor", desc: "Risk estimates per player", icon: "⚠️" },
              { name: "Clip Enhancer", desc: "Cinematic color + motion", icon: "🎞️" },
              { name: "Fan Pulse", desc: "Sentiment & chat trends", icon: "📡" },
            ].map((tool) => (
              <div key={tool.name} className="p-6 rounded-2xl border border-purple-700/20 bg-gradient-to-br from-[#000003] to-black hover:scale-[1.02] transition-transform">
                <div className="flex items-start justify-between">
                  <div className="text-3xl">{tool.icon}</div>
                  <span className="text-xs text-gray-400">Pro</span>
                </div>
                <h4 className="font-bold mt-4 mb-1">{tool.name}</h4>
                <p className="text-sm text-gray-400">{tool.desc}</p>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 p-2 rounded-md border border-purple-700/20 text-sm">Open</button>
                  <button className="p-2 rounded-md bg-[#FFD700] text-black text-sm">Analyze</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-extrabold mb-4 text-[#7A00FF]">Live Scores</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-6 rounded-xl border border-purple-700/20 hover:border-[#b11226]/30 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold">Team A vs Team B</h4>
                    <p className="text-sm text-gray-400">{i % 2 === 0 ? "Live · 3rd Quarter" : "Final"}</p>
                  </div>
                  <div className="text-2xl font-black text-[#b11226]">{20 + i * 3} - {18 + i * 2}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
