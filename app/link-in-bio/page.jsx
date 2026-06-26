'use client';

import { useState } from 'react';
import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const FEATURED_LINKS = [
  { icon: '📱', label: 'Download App', href: '#', desc: 'iOS & Android' },
  { icon: '🎬', label: 'Creator Hub', href: '/4k-studios', desc: 'Start streaming' },
  { icon: '🎵', label: 'Music Studio', href: '/music', desc: 'Make & share' },
  { icon: '🎲', label: 'Betting Universe', href: '/betting', desc: 'Win big' },
  { icon: '🛒', label: 'Marketplace', href: '/marketplace', desc: 'Buy & sell' },
  { icon: '👑', label: 'Premium', href: '/premium', desc: 'Upgrade now' },
];

export default function LinkInBioPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  async function handleNewsletterSignup(e) {
    e.preventDefault();
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'link-in-bio' }),
      });
      const data = await res.json();
      if (data.success) {
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
      }
    } catch (error) {
      console.error('Signup error:', error);
    }
  }

  return (
    <div className="min-h-screen space-y-8 px-6 py-8">
      {/* Hero */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#c41e3a]/20 via-transparent to-[#7c2ae8]/20 p-12 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#c41e3a] via-[#7c2ae8] to-[#35165b] shadow-[0_0_40px_rgba(196,30,58,0.5)] mx-auto">
          <span className="text-4xl font-black">J4</span>
        </div>
        <h1 className="text-5xl font-black text-white">Jeeta4K Universe</h1>
        <p className="mt-4 text-xl text-zinc-300">
          The platform where creators earn, compete, and thrive. <br /> No suppression. No censorship. Your voice. Your empire.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button className="rounded-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] px-8 py-4 font-black text-white transition hover:shadow-[0_0_40px_rgba(196,30,58,0.5)]">
            Download App Now
          </button>
          <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
            Explore Web
          </button>
        </div>
      </div>

      {/* Featured Links Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/2 p-6 transition hover:border-[#c41e3a]/50 hover:bg-white/10"
          >
            <div className="mb-3 text-4xl">{link.icon}</div>
            <p className="font-bold text-white group-hover:text-[#c41e3a]">{link.label}</p>
            <p className="text-xs text-zinc-500">{link.desc}</p>
          </a>
        ))}
      </div>

      {/* Stats Bar */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Active Creators', value: '500K+' },
          { label: 'Monthly Viewers', value: '150M+' },
          { label: 'Marketplace Sales', value: '$48M+' },
          { label: 'Total Users', value: '2M+' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-2xl font-black text-[#c41e3a]">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Newsletter */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/2 p-12">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-black text-white">Join 100K+ Creators</h2>
          <p className="mt-2 text-zinc-400">Get exclusive drops, beta features, and creator tips delivered weekly.</p>
        </div>

        <form onSubmit={handleNewsletterSignup} className="mx-auto max-w-md">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="flex-1 rounded-full border border-white/10 bg-black/50 px-6 py-3 text-white placeholder-zinc-500 focus:border-[#c41e3a] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] px-8 py-3 font-bold text-white transition hover:shadow-[0_0_30px_rgba(196,30,58,0.4)]"
            >
              Subscribe
            </button>
          </div>
          {subscribed && <p className="mt-2 text-center text-sm text-green-400">✓ Thanks for subscribing!</p>}
        </form>

        <p className="mt-4 text-center text-xs text-zinc-500">No spam. Unsubscribe anytime.</p>
      </div>

      {/* Features */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-12">
        <h2 className="mb-8 text-center text-3xl font-black text-white">Why Creators Choose Jeeta4K</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: '💰', title: 'Earn More', desc: 'Higher payouts than TikTok, YouTube, Instagram.' },
            { icon: '🔓', title: 'No Censorship', desc: 'Uncensored content. No algorithmic suppression.' },
            { icon: '🎯', title: 'Discovery', desc: 'Get discovered by audiences who want you.' },
            { icon: '🎁', title: 'Monetization', desc: 'Multiple revenue streams. Day 1 earnings.' },
            { icon: '👥', title: 'Community', desc: 'Real fan connections. Direct support.' },
            { icon: '🚀', title: 'Growth Tools', desc: 'AI analytics, trend scanner, viral predictor.' },
          ].map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-white/10 bg-black/50 p-6">
              <span className="text-4xl">{feature.icon}</span>
              <p className="mt-3 font-bold text-white">{feature.title}</p>
              <p className="mt-1 text-sm text-zinc-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
        <p className="mb-4 font-semibold text-white">Follow Us on All Platforms</p>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { platform: 'TikTok', icon: '🎵', link: 'https://tiktok.com/@jeeta4k' },
            { platform: 'Instagram', icon: '📷', link: 'https://instagram.com/jeeta4k' },
            { platform: 'Kick', icon: '⚡', link: 'https://kick.com/jeeta4k' },
            { platform: 'YouTube', icon: '▶️', link: 'https://youtube.com/@jeeta4k' },
            { platform: 'Twitter', icon: '𝕏', link: 'https://x.com/jeeta4k' },
            { platform: 'Discord', icon: '💬', link: 'https://discord.gg/jeeta4k' },
          ].map((social) => (
            <a
              key={social.platform}
              href={social.link}
              className="rounded-full border border-white/10 bg-white/5 px-6 py-3 transition hover:bg-white/10"
            >
              <span className="mr-2">{social.icon}</span>
              {social.platform}
            </a>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="rounded-3xl border border-[#c41e3a]/30 bg-[#c41e3a]/10 p-12 text-center">
        <h2 className="text-3xl font-black text-white">Ready to Build Your Empire?</h2>
        <p className="mt-4 text-lg text-zinc-300">
          Join millions of creators earning real money, reaching real audiences, with zero suppression.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button className="rounded-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] px-8 py-4 font-black text-white transition hover:shadow-[0_0_40px_rgba(196,30,58,0.5)]">
            Get Started Free
          </button>
          <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
            Watch Demo
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">
        <p>© 2026 Jeeta4K Universe. All rights reserved.</p>
        <div className="mt-4 flex justify-center gap-6">
          <a href="/about" className="hover:text-white">
            About
          </a>
          <a href="/privacy" className="hover:text-white">
            Privacy
          </a>
          <a href="/terms" className="hover:text-white">
            Terms
          </a>
          <a href="/contact" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}
