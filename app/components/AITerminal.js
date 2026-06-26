"use client";

import { useState, useEffect } from "react";

export default function AITerminal({ isPremium }) {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  const script = isPremium
    ? "Initializing JEETA4K Neural Console...\nLoading encrypted archives...\nSynchronizing Multi‑AI Fusion...\nAccess Level: PREMIUM\nSystem Ready."
    : "Initializing JEETA4K Neural Console...\nERROR: Premium authorization required.\nAccess Level: RESTRICTED";

  useEffect(() => {
    if (index < script.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + script[index]);
        setIndex(index + 1);
      }, 25);

      return () => clearTimeout(timeout);
    }
  }, [index, script]);

  return (
    <div className="relative p-8 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md overflow-hidden mt-20 max-w-3xl mx-auto">

      {/* Holographic Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="terminalHolo" x1="0%" y1="0%" x2="100%" y2="0%">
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
              stroke="url(#terminalHolo)"
              strokeWidth="0.4"
              className="animate-[pulseLine_4s_ease-in-out_infinite]"
            />
          ))}
        </svg>
      </div>

      {/* Terminal Content */}
      <div className="relative z-10 font-mono text-purple-300 whitespace-pre-wrap text-sm leading-relaxed">
        {displayText}
        <span className="animate-pulse">█</span>
      </div>
    </div>
  );
}
