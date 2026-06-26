"use client";

import { useState } from "react";

export default function SettingsPanel() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Settings Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-purple-700 text-purple-300 hover:bg-black/60 transition"
      >
        ⚙️
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        ></div>
      )}

      {/* Settings Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-black/80 backdrop-blur-xl border-l border-purple-700/40 z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Holographic Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="settingsHolo" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {[...Array(40)].map((_, i) => (
              <line
                key={`v-${i}`}
                x1={`${i * 2.5}%`}
                y1="0%"
                x2={`${i * 2.5}%`}
                y2="100%"
                stroke="url(#settingsHolo)"
                strokeWidth="0.4"
                className="animate-[pulseLine_4s_ease-in-out_infinite]"
              />
            ))}
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 p-6">

          <h2 className="text-purple-300 text-2xl font-bold tracking-widest mb-10">
            SETTINGS
          </h2>

          {/* Section */}
          <div className="mb-8">
            <h3 className="text-purple-400 font-semibold tracking-widest mb-3">
              DISPLAY
            </h3>

            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-300 tracking-widest">Dark Mode</span>
              <span className="text-purple-300">ON</span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-300 tracking-widest">Animations</span>
              <span className="text-purple-300">ENABLED</span>
            </div>
          </div>

          {/* Section */}
          <div className="mb-8">
            <h3 className="text-purple-400 font-semibold tracking-widest mb-3">
              SYSTEM
            </h3>

            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-300 tracking-widest">AI Logs</span>
              <span className="text-purple-300">ACTIVE</span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-300 tracking-widest">Diagnostics</span>
              <span className="text-purple-300">ENABLED</span>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="w-full py-3 bg-purple-600 rounded-md hover:bg-purple-700 tracking-widest font-semibold"
          >
            CLOSE
          </button>
        </div>
      </div>
    </>
  );
}
