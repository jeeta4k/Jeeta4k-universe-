"use client"

import React, { useState } from "react";

const LEVELS = [
  { id: 0, name: "Restricted" },
  { id: 1, name: "Confidential" },
  { id: 2, name: "Forbidden" },
];

const SAMPLE_FILES = [
  { name: "manifest.pdf", level: 0 },
  { name: "blueprints.zip", level: 1 },
  { name: "codex.txt", level: 2 },
];

export default function VaultPage() {
  const [filter, setFilter] = useState<number | null>(null);
  const visible = filter === null ? SAMPLE_FILES : SAMPLE_FILES.filter((f) => f.level === filter);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <header className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-700 via-pink-600 to-crimson-500 border-2 border-purple-500">
            <div className="text-2xl">🔱</div>
          </div>
          <div>
            <h1 className="text-3xl font-semibold">Vault</h1>
            <p className="text-sm text-gray-300">Secure archive: browse levels, preview files, and manage access.</p>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto mb-6">
        <div className="flex gap-3">
          <button onClick={() => setFilter(null)} className={`px-3 py-2 rounded-md ${filter === null ? "bg-gradient-to-r from-purple-600 to-pink-500" : "bg-zinc-900/40"}`}>All</button>
          {LEVELS.map((l) => (
            <button key={l.id} onClick={() => setFilter(l.id)} className={`px-3 py-2 rounded-md ${filter === l.id ? "bg-gradient-to-r from-purple-600 to-pink-500" : "bg-zinc-900/40"}`}>{l.name}</button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800 md:col-span-2">
          <h3 className="font-semibold mb-3">Files</h3>
          <ul className="text-sm text-gray-300 space-y-2">
            {visible.map((f) => (
              <li key={f.name} className="p-3 rounded-md bg-zinc-900/20 flex justify-between items-center">
                <div>
                  <div className="font-medium">{f.name}</div>
                  <div className="text-xs text-gray-400">Level: {LEVELS[f.level].name}</div>
                </div>
                <div className="flex gap-2">
                  <button className="py-1 px-3 rounded-md bg-purple-600">Preview</button>
                  <button className="py-1 px-3 rounded-md border border-purple-700">Download</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800">
          <h3 className="font-semibold mb-3">Vault Levels</h3>
          <div className="text-sm text-gray-300 space-y-2">
            <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-purple-600">Restricted — Basic access controls</div>
            <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-pink-600">Confidential — Two-factor required</div>
            <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-crimson-600">Forbidden — Admin-only</div>
          </div>
        </aside>
      </section>
    </main>
  );
}
