"use client"

import React, { useState } from "react";

export default function StreetlacePage() {
  const [active, setActive] = useState<"studio" | "projects" | "releases" | "earnings">("studio");

  const tools = [
    { name: 'Beat Maker', icon: '🎹', desc: 'AI-assisted beat production' },
    { name: 'Vocal Recorder', icon: '🎤', desc: 'Professional recording studio' },
    { name: 'Mixer & Mastering', icon: '🎚️', desc: 'Mixing & mastering suite' },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-purple-500/20 bg-black/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-4xl">🎵</span>
                <h1 className="text-3xl font-black">STREETLACE</h1>
              </div>
              <p className="text-sm text-purple-400">Music creation & distribution. Make beats. Release tracks. Get paid.</p>
            </div>
            <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-pink-600 to-rose-600 hover:shadow-lg hover:shadow-pink-500/50 transition-all font-semibold">
              + New Project
            </button>
          </div>

          <div className="flex space-x-1 border-b border-purple-500/20">
            {['studio', 'projects', 'releases', 'earnings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab as any)}
                className={`px-4 py-3 text-sm font-semibold border-b-2 transition-all capitalize ${
                  active === tab ? 'text-pink-400 border-pink-500' : 'text-gray-400 border-transparent hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {active === 'studio' && (
          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-black mb-6 text-pink-300">PRODUCTION TOOLS</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tools.map((tool, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-pink-500/30 bg-gradient-to-br from-pink-950/30 to-black hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/20 transition-all cursor-pointer group">
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{tool.icon}</div>
                    <h3 className="font-bold text-lg mb-2 group-hover:text-pink-400 transition-colors">{tool.name}</h3>
                    <p className="text-gray-400 text-sm">{tool.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="p-8 rounded-2xl border border-pink-500/20 bg-gradient-to-r from-pink-950/30 via-transparent to-rose-950/30">
              <h2 className="text-xl font-black mb-6">AI MUSIC INTELLIGENCE</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold mb-2">🤖 Trend Scanner</p>
                  <p className="text-gray-400 text-sm">Get insights on trending sounds, samples, and production techniques</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">⚡ Auto-Producer</p>
                  <p className="text-gray-400 text-sm">AI-assisted beat generation based on your style</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {active === 'projects' && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No projects yet. Start creating!</p>
            <button className="mt-6 px-6 py-2 rounded-lg bg-gradient-to-r from-pink-600 to-rose-600 font-semibold">Create Your First Beat</button>
          </div>
        )}

        {active === 'releases' && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No releases published</p>
          </div>
        )}

        {active === 'earnings' && (
          <div className="text-center py-20">
            <p className="text-3xl font-black">$0.00</p>
            <p className="text-gray-400 mt-2">Earnings from music streams & sales</p>
          </div>
        )}
      </main>
    </div>
  );
}
