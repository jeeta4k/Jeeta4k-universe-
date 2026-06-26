"use client"

import React, { useState } from "react";

export default function PremiumPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const tiers = [
    { name: "Premium", price: billing === "monthly" ? "$9.99" : "$99.99", desc: "Essential perks for everyday creators." },
    { name: "Pro", price: billing === "monthly" ? "$24.99" : "$249.99", desc: "Advanced tools, priority support." },
    { name: "Legend", price: billing === "monthly" ? "$99.99" : "$999.99", desc: "All-access pass, VIP treatment." },
  ];

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <header className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-700 via-pink-600 to-crimson-500 border-2 border-purple-500">
            <div className="text-2xl">👑</div>
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Premium Membership</h1>
            <p className="text-sm text-gray-300 max-w-2xl">Unlock exclusive features, faster uploads, priority support and early access to new modules.</p>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto mb-6">
        <div className="flex items-center gap-4 bg-zinc-900/40 p-4 rounded-lg border border-purple-800">
          <div className="flex gap-2 bg-zinc-800/30 rounded-full p-1">
            <button onClick={() => setBilling("monthly")} className={`px-4 py-2 rounded-full ${billing === "monthly" ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white" : "text-gray-300"}`}>
              Monthly
            </button>
            <button onClick={() => setBilling("yearly")} className={`px-4 py-2 rounded-full ${billing === "yearly" ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white" : "text-gray-300"}`}>
              Yearly
            </button>
          </div>
          <p className="text-sm text-gray-400">Save up to 20% with yearly billing.</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {tiers.map((t) => (
          <article key={t.name} className="p-6 rounded-xl bg-gradient-to-b from-zinc-900/50 to-zinc-900/60 border border-purple-700">
            <h2 className="text-xl font-bold mb-2">{t.name}</h2>
            <p className="text-3xl font-extrabold mb-3">{t.price}</p>
            <p className="text-sm text-gray-300 mb-4">{t.desc}</p>
            <ul className="text-sm text-gray-300 space-y-2 mb-4">
              <li>• High-resolution downloads</li>
              <li>• Faster processing & uploads</li>
              <li>• Priority moderation</li>
            </ul>
            <div className="flex gap-2">
              <button className="flex-1 py-2 rounded-md bg-purple-600 hover:bg-purple-500">Choose</button>
              <button className="px-3 py-2 rounded-md border border-crimson-500 text-crimson-400">More</button>
            </div>
          </article>
        ))}
      </section>

      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800">
          <h3 className="font-semibold mb-2">Included Features</h3>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-purple-600">Priority uploads and encoding</div>
            <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-pink-600">Member-only creative assets</div>
            <div className="p-3 rounded-md bg-zinc-900/20 border-l-4 border-crimson-600">Early access to new features</div>
          </div>
        </div>

        <div className="p-6 rounded-lg bg-zinc-900/40 border border-purple-800">
          <h3 className="font-semibold mb-2">Support & Perks</h3>
          <p className="text-sm text-gray-300 mb-3">Members receive dedicated support, discounts on partner tools, and exclusive community channels.</p>
          <div className="flex gap-2">
            <button className="py-2 px-4 rounded-md bg-gradient-to-r from-purple-600 to-pink-500">Contact Sales</button>
            <button className="py-2 px-4 rounded-md border border-purple-700 text-gray-200">View Terms</button>
          </div>
        </div>
      </section>
    </main>
  );
}
