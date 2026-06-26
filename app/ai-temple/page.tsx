"use client";

import React, { useState } from "react";

export default function AITemple() {
  const [tab, setTab] = useState("tools");

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 bg-black/70 backdrop-blur-md border-b border-purple-700/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0b0015] to-[#22002a] flex items-center justify-center text-3xl">⚡</div>
            <div>
              <h1 className="text-2xl font-extrabold">AI Temple</h1>
              <p className="text-sm text-gray-400">Trend scanner • Auto-editor • Viral predictor</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-2">
              {[
                { id: "tools", label: "Tools" },
                { id: "scanner", label: "Trend Scanner" },
                { id: "editor", label: "Auto-Editor" },
                { id: "predictor", label: "Viral Predictor" },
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
            </nav>

            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#7A00FF] to-[#b11226] hover:shadow-lg transition-all font-semibold">
              Open Console
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <section className="mb-8">
          <div className="p-6 rounded-2xl border border-purple-700/30 bg-gradient-to-br from-[#020005] to-black">
            <h2 className="text-xl font-black text-[#7A00FF]">AI Tools</h2>
            <p className="text-gray-400 mt-2">Enterprise-grade AI tools tailored for creators and studios.</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Trend Scanner", desc: "Real-time trend signals", icon: "📈" },
                { label: "Auto-Editor", desc: "Cut & deliver optimized clips", icon: "✂️" },
                { label: "Viral Predictor", desc: "Predicts virality score", icon: "🔮" },
              ].map((it) => (
                <div key={it.label} className="p-4 rounded-xl border border-purple-700/20 hover:border-[#b11226]/30 transition-all">
                  <div className="text-2xl mb-2">{it.icon}</div>
                  <div className="font-semibold">{it.label}</div>
                  <div className="text-sm text-gray-400">{it.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-extrabold mb-4 text-[#b11226]">Tools Library</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Trend Scanner", icon: "📈", color: "#7A00FF" },
              { name: "Auto Editor", icon: "✂️", color: "#b11226" },
              { name: "Viral Predictor", icon: "🔮", color: "#FFD700" },
              { name: "Hook Generator", icon: "🪝", color: "#8A2BE2" },
              { name: "Caption Master", icon: "✍️", color: "#7A00FF" },
              { name: "Branding Kit", icon: "🎨", color: "#b11226" },
              { name: "Research Assistant", icon: "🔍", color: "#FFD700" },
              { name: "Content Planner", icon: "📅", color: "#8A2BE2" },
            ].map((tool) => (
              <div key={tool.name} className="p-6 rounded-2xl border border-purple-700/20 bg-gradient-to-br from-[#000002] to-black hover:scale-[1.02] transition-transform cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="text-3xl" style={{ color: tool.color }}>{tool.icon}</div>
                  <span className="text-xs text-gray-400">AI</span>
                </div>
                <h4 className="font-bold mt-4 mb-1">{tool.name}</h4>
                <p className="text-sm text-gray-400">{tool.name} — powerful, fast, and configurable.</p>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 p-2 rounded-md border border-purple-700/20 text-sm">Open</button>
                  <button className="p-2 rounded-md bg-[#7A00FF] text-sm">Try</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
