"use client";

import { useEffect } from "react";

export default function Notifications({ notifications, setNotifications }) {
  useEffect(() => {
    if (notifications.length === 0) return;

    const timer = setTimeout(() => {
      setNotifications((prev) => prev.slice(1));
    }, 4000);

    return () => clearTimeout(timer);
  }, [notifications]);

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-4">

      {notifications.map((note, i) => (
        <div
          key={i}
          className={`relative px-6 py-4 rounded-xl shadow-xl backdrop-blur-xl border 
            ${note.type === "error" ? "border-red-500/40 bg-red-500/20" : ""}
            ${note.type === "success" ? "border-green-500/40 bg-green-500/20" : ""}
            ${note.type === "info" ? "border-purple-500/40 bg-purple-500/20" : ""}
            animate-fadeIn
          `}
        >
          {/* Holographic Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none rounded-xl overflow-hidden">
            <svg className="w-full h-full">
              <defs>
                <linearGradient id={`noteHolo${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>

              {[...Array(40)].map((_, j) => (
                <line
                  key={`v-${j}`}
                  x1={`${j * 2.5}%`}
                  y1="0%"
                  x2={`${j * 2.5}%`}
                  y2="100%"
                  stroke={`url(#noteHolo${i})`}
                  strokeWidth="0.4"
                  className="animate-[pulseLine_4s_ease-in-out_infinite]"
                />
              ))}
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 text-white tracking-widest font-semibold">
            {note.message}
          </div>
        </div>
      ))}
    </div>
  );
}
