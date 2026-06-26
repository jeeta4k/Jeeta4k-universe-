'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type WorldId = 'forbidden-engine' | '4k-studios' | 'streetlace' | 'premium' | 'live-nexus' | 'ai-temple' | 'sports' | 'betting' | 'vault' | 'weather' | 'about';

interface World {
  id: WorldId;
  name: string;
  icon: string;
  description: string;
  href: string;
  color: 'crimson' | 'purple' | 'gold' | 'blue' | 'green' | 'orange' | 'pink';
}

const WORLDS: World[] = [
  {
    id: 'forbidden-engine',
    name: 'Forbidden Engine',
    icon: '🔍',
    description: 'Decode the unseen',
    href: '/',
    color: 'crimson',
  },
  {
    id: '4k-studios',
    name: '4K Studios',
    icon: '🎬',
    description: 'Creator hub & monetization',
    href: '/4k-studios',
    color: 'purple',
  },
  {
    id: 'streetlace',
    name: 'Streetlace',
    icon: '🎵',
    description: 'Music creation universe',
    href: '/streetlace',
    color: 'pink',
  },
  {
    id: 'premium',
    name: 'Premium',
    icon: '⭐',
    description: 'Premium membership',
    href: '/premium',
    color: 'gold',
  },
  {
    id: 'live-nexus',
    name: 'Live Nexus',
    icon: '📡',
    description: 'Live streaming',
    href: '/live-nexus',
    color: 'blue',
  },
  {
    id: 'ai-temple',
    name: 'AI Temple',
    icon: '🤖',
    description: 'AI tools hub',
    href: '/ai-temple',
    color: 'purple',
  },
  {
    id: 'sports',
    name: 'Sports Universe',
    icon: '⚽',
    description: 'Sports & highlights',
    href: '/sports',
    color: 'orange',
  },
  {
    id: 'betting',
    name: 'Betting Universe',
    icon: '🎲',
    description: 'AI-powered picks',
    href: '/betting',
    color: 'crimson',
  },
  {
    id: 'vault',
    name: 'Premium Vault',
    icon: '🔐',
    description: 'Forbidden knowledge',
    href: '/vault',
    color: 'gold',
  },
  {
    id: 'weather',
    name: 'Weather Nexus',
    icon: '🌧️',
    description: 'Weather intelligence',
    href: '/weather',
    color: 'blue',
  },
];

interface SidebarProps {
  activeWorld?: WorldId;
}

export function Sidebar({ activeWorld }: SidebarProps) {
  const [hoveredIcon, setHoveredIcon] = useState<WorldId | null>(null);
  const router = useRouter();

  const handleNavigate = (href: string, id: WorldId) => {
    setHoveredIcon(null);
    router.push(href);
  };

  return (
    <>
      {/* Sidebar Navigation */}
      <nav className="sidebar-nav">
        {WORLDS.map((world) => (
          <div key={world.id} className="relative group">
            <button
              onClick={() => handleNavigate(world.href, world.id)}
              onMouseEnter={() => setHoveredIcon(world.id)}
              onMouseLeave={() => setHoveredIcon(null)}
              className={`nav-icon ${activeWorld === world.id ? 'nav-icon-active' : ''}`}
              title={world.name}
            >
              {world.icon}
            </button>

            {/* Hover Panel */}
            {hoveredIcon === world.id && (
              <div className="sidebar-panel">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-crimson mb-1">{world.name}</h3>
                  <p className="text-sm text-gray-400">{world.description}</p>
                </div>
                <div className="border-t border-forbidden-purple pt-4 space-y-2">
                  <button
                    onClick={() => handleNavigate(world.href, world.id)}
                    className="sidebar-panel-item w-full text-left sidebar-panel-item-active"
                  >
                    Enter {world.name}
                  </button>
                  {world.id !== 'forbidden-engine' && (
                    <button
                      onClick={() => handleNavigate(world.href, world.id)}
                      className="sidebar-panel-item w-full text-left"
                    >
                      Browse
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* About Link */}
        <div className="mt-auto pt-4 border-t border-forbidden-purple">
          <button
            onClick={() => handleNavigate('/about', 'about')}
            className="nav-icon hover:text-crimson-glow"
            title="About Jeeta4K"
          >
            ℹ️
          </button>
        </div>
      </nav>
    </>
  );
}

export function getSidebarOffset() {
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return 60; // Mobile sidebar width
  }
  return 80; // Desktop sidebar width
}
