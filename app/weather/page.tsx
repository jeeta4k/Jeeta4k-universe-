"use client"

import React, { useState } from "react";

const SAMPLE_FORECAST = [
  { day: "Mon", high: "72°F", low: "58°F", desc: "Sunny" },
  { day: "Tue", high: "68°F", low: "55°F", desc: "Partly Cloudy" },
  { day: "Wed", high: "70°F", low: "57°F", desc: "Thunderstorm" },
];

export default function WeatherPage() {
  const [selected, setSelected] = useState(0);
  const [tab, setTab] = useState("forecast");

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 bg-black/70 backdrop-blur-md border-b border-purple-700/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00101a] to-[#1a001f] flex items-center justify-center text-3xl">🌩️</div>
            <div>
              <h1 className="text-2xl font-extrabold">Weather</h1>
              <p className="text-sm text-gray-400">Forecasts • Alerts • AI safety tips</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {[
              { id: "forecast", label: "Forecast" },
              { id: "alerts", label: "Alerts" },
              { id: "ai-tips", label: "AI Tips" },
            ].map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)} className={`px-3 py-2 rounded-md text-sm font-semibold transition-all ${tab === t.id ? "text-[#7A00FF] bg-white/5" : "text-gray-300 hover:bg-white/3"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <section className="mb-8">
          <div className="p-6 rounded-2xl border border-purple-700/30 bg-gradient-to-br from-[#000006] to-black">
            <h2 className="text-xl font-black text-[#7A00FF]">Local Forecast</h2>
            <p className="text-gray-400 mt-2">Hyperlocal forecasts with AI-driven safety recommendations.</p>
          </div>
        </section>

        {tab === "forecast" && (
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SAMPLE_FORECAST.map((f, i) => (
                <div key={f.day} onClick={() => setSelected(i)} className={`p-4 rounded-lg cursor-pointer ${selected === i ? "bg-gradient-to-r from-purple-600 to-pink-500" : "bg-zinc-900/40"} border border-purple-800`}>
                  <div className="font-semibold">{f.day}</div>
                  <div className="text-sm text-gray-200">{f.desc}</div>
                  <div className="mt-2 text-sm text-gray-300">{f.high} / {f.low}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "alerts" && (
          <section>
            <div className="space-y-4">
              {[{ title: 'Severe Thunderstorm Warning', body: 'Heavy rain and wind expected. Seek shelter.' }].map((a, i) => (
                <div key={i} className="p-6 rounded-2xl border border-red-700/30 bg-gradient-to-br from-[#200005] to-black">
                  <h4 className="font-bold text-white mb-2">{a.title}</h4>
                  <p className="text-sm text-gray-300">{a.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "ai-tips" && (
          <section>
            <h3 className="text-lg font-extrabold mb-4 text-[#b11226]">AI Weather Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[{title: 'Commuter Tip', tip: 'Carry waterproof layers.'}, {title: 'Camera Tip', tip: 'Use a rain cover for lenses.'}].map((t) => (
                <div key={t.title} className="p-6 rounded-2xl border border-purple-700/20 bg-gradient-to-br from-[#000003] to-black hover:scale-[1.02] transition-transform">
                  <div className="text-2xl mb-2">🌩️</div>
                  <h4 className="font-bold">{t.title}</h4>
                  <p className="text-sm text-gray-400">{t.tip}</p>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
