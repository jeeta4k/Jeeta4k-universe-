'use client';

import { useState, useRef } from 'react';
import Section from '@/app/components/Section';

const FEED_POSTS = [
  {
    id: 1,
    type: 'short',
    platform: 'tiktok',
    creator: '@DanceVibes',
    avatar: '🎵',
    content: '✨ New choreo just dropped!',
    likes: 487200,
    comments: 12540,
    shares: 8920,
    duration: '0:45',
    trending: true,
  },
  {
    id: 2,
    type: 'reel',
    platform: 'instagram',
    creator: '@FitnessLife',
    avatar: '💪',
    content: 'Morning workout motivation 🔥',
    likes: 234100,
    comments: 5420,
    shares: 3100,
    duration: '1:20',
    trending: false,
  },
  {
    id: 3,
    type: 'live',
    platform: 'kick',
    creator: '@GamingPro',
    avatar: '⚡',
    content: 'LIVE: Competitive FPS Tournament',
    viewers: 42300,
    duration: '2:15',
    trending: true,
  },
  {
    id: 4,
    type: 'video',
    platform: 'youtube',
    creator: '@TechReviews',
    avatar: '📱',
    content: 'Best Tech Gadgets 2026 - Complete Guide',
    likes: 125400,
    comments: 8920,
    views: 487200,
    duration: '12:45',
    trending: false,
  },
  {
    id: 5,
    type: 'short',
    platform: 'tiktok',
    creator: '@ComedyClips',
    avatar: '😂',
    content: 'POV: You forgot to mute during a zoom call',
    likes: 652100,
    comments: 18950,
    shares: 24300,
    duration: '0:32',
    trending: true,
  },
  {
    id: 6,
    type: 'reel',
    platform: 'instagram',
    creator: '@TravelBug',
    avatar: '✈️',
    content: 'Hidden gem beaches you need to visit 🏝️',
    likes: 342000,
    comments: 7210,
    shares: 5840,
    duration: '1:45',
    trending: false,
  },
  {
    id: 7,
    type: 'live',
    platform: 'kick',
    creator: '@MusicProducer',
    avatar: '🎹',
    content: 'LIVE: Beat Making Session & Q&A',
    viewers: 18900,
    duration: '1:30',
    trending: true,
  },
  {
    id: 8,
    type: 'video',
    platform: 'youtube',
    creator: '@CookingChannel',
    avatar: '👨‍🍳',
    content: 'How to Make Restaurant Quality Pasta at Home',
    likes: 89300,
    comments: 5120,
    views: 234500,
    duration: '8:22',
    trending: false,
  },
];

const PLATFORMS = {
  tiktok: { name: 'TikTok', icon: '🎵', color: 'from-black to-gray-900', accent: 'text-white' },
  instagram: { name: 'Instagram', icon: '📷', color: 'from-pink-600 to-purple-600', accent: 'text-white' },
  youtube: { name: 'YouTube', icon: '▶️', color: 'from-red-600 to-red-900', accent: 'text-white' },
  kick: { name: 'Kick', icon: '⚡', color: 'from-green-600 to-emerald-600', accent: 'text-white' },
};

function ShortVideoCard({ post }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 bg-black group">
      {/* Video Placeholder */}
      <div className={`w-full h-full bg-gradient-to-br ${PLATFORMS[post.platform].color} flex items-center justify-center text-6xl`}>
        {post.avatar}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c41e3a] to-[#7c2ae8] flex items-center justify-center text-lg">
              {post.avatar}
            </div>
            <div>
              <p className="text-sm font-bold text-white">{post.creator}</p>
              <p className="text-xs text-zinc-300">{PLATFORMS[post.platform].name}</p>
            </div>
          </div>
          {post.trending && <span className="bg-[#c41e3a] text-white text-xs font-bold px-2 py-1 rounded">🔥 Trending</span>}
        </div>

        {/* Content Text */}
        <div className="mb-12">
          <p className="text-white font-semibold text-sm leading-tight">{post.content}</p>
        </div>

        {/* Bottom Stats */}
        <div className="space-y-3">
          <div className="flex gap-4 text-xs">
            <button className="flex items-center gap-1 text-white hover:text-[#c41e3a] transition">
              ❤️ {(post.likes / 1000).toFixed(0)}K
            </button>
            <button className="flex items-center gap-1 text-white hover:text-[#c41e3a] transition">
              💬 {(post.comments / 1000).toFixed(0)}K
            </button>
            {post.shares && (
              <button className="flex items-center gap-1 text-white hover:text-[#c41e3a] transition">
                🔗 {(post.shares / 1000).toFixed(0)}K
              </button>
            )}
          </div>
          <p className="text-xs text-zinc-400">⏱️ {post.duration}</p>
        </div>
      </div>

      {/* Play Button */}
      <button
        onClick={() => setPlaying(!playing)}
        className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition"
      >
        <span className="text-4xl">{playing ? '⏸️' : '▶️'}</span>
      </button>
    </div>
  );
}

function ReelCard({ post }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black group">
      {/* Video Placeholder */}
      <div className={`aspect-square bg-gradient-to-br ${PLATFORMS[post.platform].color} flex items-center justify-center text-6xl relative`}>
        {post.avatar}

        {/* Badge */}
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur px-2 py-1 rounded-full text-xs font-bold text-white">
          Reel
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c41e3a] to-[#7c2ae8] flex items-center justify-center text-sm">
              {post.avatar}
            </div>
            <div>
              <p className="text-sm font-bold text-white">{post.creator}</p>
            </div>
          </div>
          <button className="text-white hover:text-[#c41e3a]">⋮</button>
        </div>

        <p className="text-sm text-white font-semibold">{post.content}</p>

        <div className="flex gap-4 text-xs">
          <button className="flex items-center gap-1 text-zinc-300 hover:text-[#c41e3a] transition">
            ❤️ {(post.likes / 1000).toFixed(0)}K
          </button>
          <button className="flex items-center gap-1 text-zinc-300 hover:text-[#c41e3a] transition">
            💬 {(post.comments / 1000).toFixed(0)}K
          </button>
          <button className="flex items-center gap-1 text-zinc-300 hover:text-[#c41e3a] transition">
            ↗️ {(post.shares / 1000).toFixed(0)}K
          </button>
        </div>

        <button className="w-full text-white bg-white/10 hover:bg-white/20 transition rounded-lg py-2 text-sm font-semibold">
          Follow
        </button>
      </div>
    </div>
  );
}

function LiveCard({ post }) {
  return (
    <div className={`rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br ${PLATFORMS[post.platform].color}`}>
      <div className="aspect-video relative flex items-center justify-center text-6xl">
        {post.avatar}

        {/* Live Badge */}
        <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          LIVE
        </div>

        {/* Viewers */}
        <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
          👁️ {(post.viewers / 1000).toFixed(1)}K watching
        </div>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c41e3a] to-[#7c2ae8] flex items-center justify-center text-sm">
            {post.avatar}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{post.creator}</p>
            <p className="text-xs text-zinc-300">{PLATFORMS[post.platform].name}</p>
          </div>
        </div>

        <p className="text-sm font-semibold text-white">{post.content}</p>

        <button className="w-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] text-white rounded-lg py-2 text-sm font-bold hover:shadow-lg transition">
          Join Stream
        </button>
      </div>
    </div>
  );
}

function YouTubeCard({ post }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-black group">
      {/* Thumbnail */}
      <div className={`aspect-video bg-gradient-to-br ${PLATFORMS[post.platform].color} flex items-center justify-center text-6xl relative`}>
        {post.avatar}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
            <span className="text-3xl">▶️</span>
          </div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-3 right-3 bg-black text-white px-2 py-1 rounded text-xs font-bold">
          {post.duration}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-bold text-white line-clamp-2 group-hover:text-[#c41e3a] transition">{post.content}</h3>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c41e3a] to-[#7c2ae8] flex items-center justify-center text-sm">
            {post.avatar}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">{post.creator}</p>
          </div>
          <button className="text-white hover:text-[#c41e3a] transition font-bold">Subscribe</button>
        </div>

        <div className="flex gap-3 text-xs text-zinc-400">
          <span>{(post.views / 1000).toFixed(0)}K views</span>
          <span>•</span>
          <span>{(post.likes / 1000).toFixed(0)}K likes</span>
        </div>
      </div>
    </div>
  );
}

export default function LiveFeedPage() {
  const [filter, setFilter] = useState('all');
  const [feedView, setFeedView] = useState('grid');

  const filteredPosts = filter === 'all' ? FEED_POSTS : FEED_POSTS.filter((post) => post.platform === filter);

  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">LIVE CONTENT</p>
        <h1 className="mt-2 text-3xl font-black text-white">Unified Creator Feed</h1>
        <p className="mt-1 text-sm text-zinc-400">TikTok shorts, Instagram Reels, YouTube videos, and Kick streams in one place</p>
      </div>

      {/* Filter & View Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Platform Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['all', 'tiktok', 'instagram', 'youtube', 'kick'].map((platform) => (
            <button
              key={platform}
              onClick={() => setFilter(platform)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold transition ${
                filter === platform
                  ? 'bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] text-white'
                  : 'border border-white/10 text-zinc-300 hover:border-white/30'
              }`}
            >
              {platform === 'all' ? '🌐 All' : `${PLATFORMS[platform].icon} ${PLATFORMS[platform].name}`}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex gap-2 border border-white/10 rounded-full p-1">
          <button
            onClick={() => setFeedView('grid')}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              feedView === 'grid' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            📊 Grid
          </button>
          <button
            onClick={() => setFeedView('vertical')}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              feedView === 'vertical' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            📱 Vertical
          </button>
        </div>
      </div>

      {/* Feed */}
      {feedView === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPosts.map((post) => (
            <div key={post.id}>
              {post.type === 'short' && <ShortVideoCard post={post} />}
              {post.type === 'reel' && <ReelCard post={post} />}
              {post.type === 'live' && <LiveCard post={post} />}
              {post.type === 'video' && <YouTubeCard post={post} />}
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-md mx-auto space-y-4">
          {filteredPosts.map((post) => (
            <div key={post.id} className="h-[600px]">
              {post.type === 'short' && <ShortVideoCard post={post} />}
              {post.type === 'reel' && <ReelCard post={post} />}
              {post.type === 'live' && <LiveCard post={post} />}
              {post.type === 'video' && <YouTubeCard post={post} />}
            </div>
          ))}
        </div>
      )}

      {/* Load More */}
      <div className="flex justify-center">
        <button className="rounded-full border border-white/10 bg-white/5 px-8 py-3 font-bold text-white transition hover:bg-white/10">
          Load More Content
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4 py-8 border-t border-white/10">
        {[
          { label: 'Active Creators', value: '45.2K', icon: '👥' },
          { label: 'Content Posted', value: '2.1M', icon: '📝' },
          { label: 'Daily Active Users', value: '12.5M', icon: '👁️' },
          { label: 'Watch Time', value: '520M hrs', icon: '⏱️' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
            <span className="text-3xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-black text-[#c41e3a]">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
