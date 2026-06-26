// Updated Live Nexus world page — AAA-grade UI/UX
"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function LiveNexus() {
  const [tab, setTab] = useState("overview");

  const cta = (
    <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#b11226] to-[#7A00FF] hover:shadow-lg transition-all font-semibold">
      Go Live
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 bg-black/70 backdrop-blur-md border-b border-purple-700/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#001025] to-[#001a2b] flex items-center justify-center text-3xl">📡</div>
            <div>
              <h1 className="text-2xl font-extrabold">Live Nexus</h1>
              <p className="text-sm text-gray-400">Cross-platform streaming • Live chat • Donations</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-2">
              {[
                { id: "overview", label: "Overview" },
                { id: "streams", label: "Streams" },
                { id: "chat", label: "Chat" },
                { id: "donate", label: "Donations" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-all ${
                    tab === t.id ? "text-[#b11226] bg-white/5" : "text-gray-300 hover:bg-white/3"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </nav>
            {cta}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-2 p-6 rounded-2xl border border-purple-700/30 bg-gradient-to-br from-[#050505] to-black">
              <h2 className="text-xl font-black mb-2 text-[#7A00FF]">{tab === "overview" ? "Nexus Overview" : tab.toUpperCase()}</h2>
              <p className="text-gray-400">Fast, reliable multi-platform streaming with built-in chat moderation and monetization.</p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Platforms", value: "YouTube, Twitch, RTMP", icon: "🌐" },
                  { label: "Concurrent Streams", value: "Up to 4", icon: "🔀" },
                  { label: "Monetization", value: "Tips & Subscriptions", icon: "💸" },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-xl border border-purple-700/20 hover:border-[#b11226]/40 transition-all">
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div className="text-sm text-gray-400">{s.label}</div>
                    <div className="font-bold mt-1">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="p-6 rounded-2xl border border-purple-700/20 bg-gradient-to-br from-black to-[#070007]">
              <h3 className="font-bold mb-3 text-[#b11226]">Quick Actions</h3>
              <div className="flex flex-col gap-3">
                <button className="p-3 rounded-lg bg-[#111111] hover:bg-[#161616] transition-all">Start Stream</button>
                <button className="p-3 rounded-lg bg-[#0b0b0b] hover:bg-[#111111] transition-all">Open Studio</button>
                <button className="p-3 rounded-lg bg-[#0b0b0b] hover:bg-[#111111] transition-all">Donation Settings</button>
              </div>
            </aside>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-extrabold mb-4 text-[#b11226]">Tools & Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Multi-Platform Relay", desc: "Stream to multiple endpoints simultaneously", icon: "🔁" },
              { name: "Live Chat Moderation", desc: "Auto-moderation + human review tools", icon: "💬" },
              { name: "Donation Hub", desc: "Custom gifts, tiers & leaderboards", icon: "🎁" },
              { name: "Stream Recording", desc: "Auto-archive full streams", icon: "📼" },
              { name: "Multi-Cam Angles", desc: "Switch and sync multiple feeds", icon: "📷" },
              { name: "Live Analytics", desc: "Viewers, retention & revenue in real-time", icon: "📊" },
            ].map((tool) => (
              <div key={tool.name} className="p-6 rounded-2xl border border-purple-700/20 bg-gradient-to-br from-[#050005] to-black hover:scale-[1.02] transition-transform cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="text-3xl">{tool.icon}</div>
                  <span className="text-xs text-gray-400">New</span>
                </div>
                <h4 className="font-bold mt-4 mb-2">{tool.name}</h4>
                <p className="text-sm text-gray-400">{tool.desc}</p>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 p-2 rounded-md border border-purple-700/20 text-sm">Open</button>
                  <button className="p-2 rounded-md bg-[#b11226] text-sm">Use</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
