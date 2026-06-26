"use client";

import { useState, useEffect } from "react";

export default function AIResponseFeed({ isPremium }) {
  const [messages, setMessages] = useState([]);

  // Simulated feed messages
  const premiumFeed = [
    "Initializing Multi‑AI Fusion Stream...",
    "Decrypting forbidden archives...",
    "Running cross‑model inference...",
    "Neural pathways synchronized.",
    "Generating high‑level intelligence output...",
    "System online. Premium feed active."
  ];

  const lockedFeed = [
    "Initializing Multi‑AI Fusion Stream...",
    "ERROR: Premium authorization required.",
    "Access Level: RESTRICTED",
    "Feed terminated."
  ];

  const feed = isPremium ? premiumFeed : lockedFeed;

  useEffect(() => {
    setMessages([]); // reset feed on toggle

    let i = 0;
    const interval = setInterval(() => {
      if (i < feed.length) {
        setMessages((prev) => [...prev, feed[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 900);

    return () => clearInterval(interval);
  }, [isPremium]);

  return (
    <div className="relative p-8 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden mt-20 max-w-3xl mx-auto h-72">

      {/* Holographic Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="feedHolo" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {[...Array(50)].map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${i * 2}%`}
              y1="0%"
              x2={`${i * 2}%`}
              y2="100%"
              stroke="url(#feedHolo)"
              strokeWidth="0.4"
              className="animate-[pulseLine_4s_ease-in-out_infinite]"
            />
          ))}
        </svg>
      </div>

      {/* Feed Content */}
      <div className="relative z-10 font-mono text-purple-300 text-sm h-full overflow-y-auto space-y-2">
        {messages.map((msg, i) => (
          <div key={i} className="animate-fadeIn">
            ➜ {msg}
          </div>
        ))}
      </div>
    </div>
  );
}
