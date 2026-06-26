"use client";

import React, { useState } from "react";

export default function BettingUniverse() {
  const [tab, setTab] = useState("picks");

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 bg-black/70 backdrop-blur-md border-b border-purple-700/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#100003] to-[#2a0008] flex items-center justify-center text-3xl">🎲</div>
            <div>
              <h1 className="text-2xl font-extrabold">Betting Universe</h1>
              <p className="text-sm text-gray-400">AI-powered picks • parlays • confidence ratings</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {[
              { id: "picks", label: "Picks" },
              { id: "parlays", label: "Parlays" },
              { id: "tracking", label: "Tracking" },
              { id: "market", label: "Market" },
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
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#b11226] to-[#FFD700] hover:shadow-lg transition-all font-semibold">Place Bet</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <section className="mb-8">
          <div className="p-6 rounded-2xl border border-purple-700/30 bg-gradient-to-br from-[#020002] to-black">
            <h2 className="text-xl font-black text-[#b11226]">Top Picks</h2>
            <p className="text-gray-400 mt-2">Curated AI picks with confidence ratings and suggested stake sizes.</p>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{
              team: 'Team A', prediction: 'Win', confidence: 87, odds: '-110'
            },{
              team: 'Team B', prediction: 'Over 45.5', confidence: 82, odds: '-105'
            },{
              team: 'Team C', prediction: 'Spread -3.5', confidence: 78, odds: '-110'
            }].map((pick, i) => (
              <div key={i} className="p-6 rounded-2xl border border-purple-700/20 bg-gradient-to-br from-[#000003] to-black hover:scale-[1.02] transition-transform">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{pick.team}</h3>
                    <p className="text-sm text-gray-400">{pick.prediction}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-[#FFD700]">{pick.confidence}%</div>
                    <div className="text-xs text-gray-400">Confidence</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Odds</p>
                    <p className="font-bold">{pick.odds}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-md border border-purple-700/20">Details</button>
                    <button className="px-4 py-2 rounded-md bg-[#b11226]">Bet</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h3 className="text-lg font-extrabold mb-4 text-[#7A00FF]">Performance Tracking</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{label: 'Total Picks', value: '145'}, {label: 'Win Rate', value: '68.2%'}, {label: 'ROI', value: '+$2,450'}, {label: 'Streak', value: '7W'}].map((s) => (
              <div key={s.label} className="p-6 rounded-xl border border-purple-700/20 bg-gradient-to-br from-[#000003] to-black">
                <p className="text-sm text-gray-400 uppercase">{s.label}</p>
                <p className="text-2xl font-extrabold text-[#FFD700] mt-2">{s.value}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
