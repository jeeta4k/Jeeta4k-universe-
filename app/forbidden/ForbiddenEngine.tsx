'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SearchBar from '../components/SearchBar';
import { encryptSearchQuery } from '@/lib/search-utils';

interface WorldCard {
  id: string;
  name: string;
  icon: string;
  description: string;
  path: string;
  gradient: string;
}

const worlds: WorldCard[] = [
  {
    id: '4k-studios',
    name: '4K Studios',
    icon: '🎬',
    description: 'Creator hub with advanced analytics, monetization, and subscriber management.',
    path: '/4k-studios',
    gradient: 'from-blue-600/20 to-cyan-600/20',
  },
  {
    id: 'streetlace',
    name: 'Streetlace',
    icon: '🎵',
    description: 'AI-powered music creation suite. Produce beats, collaborate, and release.',
    path: '/streetlace',
    gradient: 'from-pink-600/20 to-rose-600/20',
  },
  {
    id: 'premium',
    name: 'Premium',
    icon: '👑',
    description: 'Unlock exclusive features, ad-free streaming, and premium creator tools.',
    path: '/premium',
    gradient: 'from-amber-600/20 to-yellow-600/20',
  },
  {
    id: 'live-nexus',
    name: 'Live Nexus',
    icon: '📡',
    description: 'Stream live to millions. Multi-platform broadcasting, chat, monetization.',
    path: '/live-nexus',
    gradient: 'from-emerald-600/20 to-teal-600/20',
  },
  {
    id: 'ai-temple',
    name: 'AI Temple',
    icon: '⚡',
    description: 'AI tools: auto-editors, trend scanners, viral predictors, and generators.',
    path: '/ai-temple',
    gradient: 'from-violet-600/20 to-indigo-600/20',
  },
  {
    id: 'sports',
    name: 'Sports Universe',
    icon: '⚽',
    description: 'Highlights, scores, AI analysis, fantasy leagues, and live commentary.',
    path: '/sports',
    gradient: 'from-orange-600/20 to-red-600/20',
  },
  {
    id: 'betting',
    name: 'Betting Universe',
    icon: '🎲',
    description: 'Smart picks, parlays, confidence ratings, and AI-powered predictions.',
    path: '/betting',
    gradient: 'from-green-600/20 to-lime-600/20',
  },
  {
    id: 'vault',
    name: 'Premium Vault',
    icon: '🔱',
    description: 'Forbidden knowledge. Restricted documents, exclusive research, deep dives.',
    path: '/vault',
    gradient: 'from-slate-600/20 to-gray-600/20',
  },
  {
    id: 'weather',
    name: 'Weather Nexus',
    icon: '🌩️',
    description: 'Real-time forecasts, alerts, AI tips, and hyper-local predictions.',
    path: '/weather',
    gradient: 'from-sky-600/20 to-blue-600/20',
  },
];

export default function ForbiddenEngine() {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredWorld, setHoveredWorld] = useState<string | null>(null);
  const [isPremiumSearch, setIsPremiumSearch] = useState(false);
  const router = useRouter();

  async function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    const encryptedQuery = await encryptSearchQuery(trimmed);
    const encodedQuery = encodeURIComponent(encryptedQuery);
    router.push(`/search?q=${encodedQuery}&premium=${isPremiumSearch}`);
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 -z-10 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-crimson-500/20" />
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(168, 85, 247)" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-purple-500/20 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-3xl font-black bg-gradient-to-r from-crimson-600 via-purple-600 to-violet-600 bg-clip-text text-transparent">
              🔮
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">FORBIDDEN ENGINE</h1>
              <p className="text-xs text-purple-400">Decode the Unseen</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/about" className="text-sm hover:text-purple-400 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm hover:text-purple-400 transition-colors">
              Contact
            </Link>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-crimson-600 to-purple-600 hover:shadow-lg hover:shadow-crimson-500/50 transition-all text-sm font-semibold">
              Sign In
            </button>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Hero section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6 leading-tight">
              Welcome to the
              <br />
              <span className="bg-gradient-to-r from-crimson-600 via-purple-600 to-violet-600 bg-clip-text text-transparent">
                Jeeta4K Universe
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Where creators stream, make music, connect, and earn. No suppression. No censorship. Your voice. Your platform.
            </p>
          </div>

          {/* Search bar */}
          <form className="max-w-2xl mx-auto mb-4 flex flex-col sm:flex-row gap-3" onSubmit={handleSearchSubmit}>
            <SearchBar
              placeholder="Search the universe... creators, videos, music, knowledge"
              value={searchQuery}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-crimson-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white hover:shadow-lg hover:shadow-crimson-500/50 transition-all"
            >
              Search
            </button>
          </form>
          <div className="max-w-2xl mx-auto flex flex-wrap gap-3 items-center text-sm text-gray-400">
            <button
              type="button"
              onClick={() => setIsPremiumSearch((value) => !value)}
              className={`rounded-full px-4 py-2 font-semibold transition ${isPremiumSearch ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-white'}`}
            >
              {isPremiumSearch ? 'Premium Search Enabled' : 'Free Search Mode'}
            </button>
            <span className="max-w-xl">
              {isPremiumSearch
                ? 'Premium search sends encrypted queries to our advanced engine and unlocks deeper, less-filtered results.'
                : 'Free search uses encrypted queries but returns filtered results. Upgrade for full uncensored access.'}
            </span>
          </div>
        </section>

        {/* Worlds grid */}
        <section className="mb-20">
          <h3 className="text-2xl font-black mb-8 text-purple-300">EXPLORE 10 WORLDS</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {worlds.map((world) => (
              <Link key={world.id} href={world.path}>
                <div
                  className={`group relative p-6 rounded-2xl border border-purple-500/30 hover:border-crimson-500/50 transition-all duration-300 cursor-pointer overflow-hidden bg-gradient-to-br from-purple-950/30 to-black ${world.gradient}`}
                  onMouseEnter={() => setHoveredWorld(world.id)}
                  onMouseLeave={() => setHoveredWorld(null)}
                >
                  {/* Glow effect on hover */}
                  {hoveredWorld === world.id && (
                    <div className="absolute inset-0 bg-gradient-to-br from-crimson-500/20 to-purple-500/20 rounded-2xl blur-xl -z-10" />
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{world.icon}</div>
                    <div className="text-xs text-purple-400 font-mono">↗</div>
                  </div>

                  <h4 className="text-lg font-bold mb-2 group-hover:text-crimson-400 transition-colors">
                    {world.name}
                  </h4>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {world.description}
                  </p>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA section */}
        <section className="relative py-16 px-8 rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-950/30 via-transparent to-crimson-950/30 overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-20">
            <div className="absolute top-10 right-10 w-40 h-40 bg-crimson-600 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-purple-600 rounded-full blur-3xl" />
          </div>

          <div className="max-w-2xl">
            <h3 className="text-3xl font-black mb-4">Ready to Join the Universe?</h3>
            <p className="text-gray-300 mb-8 text-lg">
              Create an account today and start building your empire. Stream, create, connect, and earn on your terms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-crimson-600 to-purple-600 hover:shadow-lg hover:shadow-crimson-500/50 transition-all text-sm font-semibold">
                Get Started Free
              </button>
              <button className="px-8 py-3 rounded-lg border border-purple-500 hover:bg-purple-500/10 transition-all text-sm font-semibold">
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 mt-20 py-8 text-center text-gray-500 text-sm">
        <p>© 2024 Jeeta4K Universe. Built for creators, by creators.</p>
      </footer>
    </div>
  );
}
