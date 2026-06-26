'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

interface World {
  id: string;
  name: string;
  icon: string;
  path: string;
  color: string;
}

const worlds: World[] = [
  { id: 'forbidden', name: 'Forbidden Engine', icon: '🔮', path: '/', color: 'from-red-600 to-purple-600' },
  { id: '4k-studios', name: '4K Studios', icon: '🎬', path: '/4k-studios', color: 'from-blue-600 to-cyan-600' },
  { id: 'streetlace', name: 'Streetlace', icon: '🎵', path: '/streetlace', color: 'from-pink-600 to-rose-600' },
  { id: 'premium', name: 'Premium', icon: '👑', path: '/premium', color: 'from-amber-500 to-yellow-600' },
  { id: 'live-nexus', name: 'Live Nexus', icon: '📡', path: '/live-nexus', color: 'from-emerald-600 to-teal-600' },
  { id: 'ai-temple', name: 'AI Temple', icon: '⚡', path: '/ai-temple', color: 'from-violet-600 to-indigo-600' },
  { id: 'sports', name: 'Sports', icon: '⚽', path: '/sports', color: 'from-orange-600 to-red-600' },
  { id: 'betting', name: 'Betting', icon: '🎲', path: '/betting', color: 'from-green-600 to-lime-600' },
  { id: 'vault', name: 'Vault', icon: '🔱', path: '/vault', color: 'from-slate-600 to-gray-600' },
  { id: 'weather', name: 'Weather', icon: '🌩️', path: '/weather', color: 'from-sky-600 to-blue-600' },
];

export default function WorldSidebar() {
  const [hoveredWorld, setHoveredWorld] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-50 h-screen w-20 bg-black/95 border-r border-purple-500/20 flex flex-col items-center py-8 space-y-6 backdrop-blur-xl">
      {worlds.map((world) => {
        const isActive = pathname === world.path || (pathname === '/' && world.id === 'forbidden');
        return (
          <div key={world.id} className="relative group">
            <Link
              href={world.path}
              className={`relative flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 ${
                isActive
                  ? `bg-gradient-to-br ${world.color} shadow-2xl shadow-purple-500/50`
                  : 'bg-purple-900/30 hover:bg-purple-800/50 shadow-lg shadow-purple-500/20'
              }`}
              onMouseEnter={() => setHoveredWorld(world.id)}
              onMouseLeave={() => setHoveredWorld(null)}
            >
              <span className="text-2xl drop-shadow-lg">{world.icon}</span>
              
              {/* Glyph pattern overlay */}
              <div className="absolute inset-0 rounded-2xl opacity-20 text-xs overflow-hidden font-mono text-purple-300">
                <div className="animate-pulse">◇ ◆</div>
              </div>
            </Link>

            {/* Hover slide-out panel */}
            {hoveredWorld === world.id && (
              <div className="absolute left-20 top-1/2 -translate-y-1/2 ml-2 animate-in fade-in slide-in-from-left-2 duration-300">
                <div className="bg-gradient-to-r from-black via-purple-950 to-black border border-purple-500/50 rounded-xl px-4 py-3 shadow-2xl shadow-purple-500/30 backdrop-blur-xl whitespace-nowrap">
                  <p className="text-sm font-bold text-white">{world.name}</p>
                  <p className={`text-xs bg-gradient-to-r ${world.color} bg-clip-text text-transparent font-semibold`}>
                    {world.icon}
                  </p>
                  <div className="mt-2 text-xs text-gray-400">
                    {world.id === 'forbidden' && 'Decode the unseen'}
                    {world.id === '4k-studios' && 'Creator hub & monetization'}
                    {world.id === 'streetlace' && 'Music creation suite'}
                    {world.id === 'premium' && 'Premium benefits'}
                    {world.id === 'live-nexus' && 'Live streaming universe'}
                    {world.id === 'ai-temple' && 'AI tools & generators'}
                    {world.id === 'sports' && 'Sports & analytics'}
                    {world.id === 'betting' && 'Smart betting picks'}
                    {world.id === 'vault' && 'Forbidden knowledge'}
                    {world.id === 'weather' && 'Weather intelligence'}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}
