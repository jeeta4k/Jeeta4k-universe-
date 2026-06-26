'use client';

import { useEffect, useState } from 'react';
import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const PLATFORMS = [
  { name: 'TikTok', icon: '🎵', color: 'from-black to-gray-900', users: '1.2B', tips: 'Use viral trending sounds. Post 3-5x daily. Hook in first 3 seconds.' },
  { name: 'Instagram', icon: '📷', color: 'from-pink-600 to-purple-600', users: '2B', tips: 'High-quality visuals. Use Reels. Engage in first hour.' },
  { name: 'Kick', icon: '⚡', color: 'from-green-600 to-emerald-600', users: '150M', tips: 'Stream gaming/lifestyle. Go live 2x daily. Community building.' },
  { name: 'YouTube', icon: '▶️', color: 'from-red-600 to-red-900', users: '2.7B', tips: 'Long-form content. SEO optimization. Community tabs.' },
];

export default function LinksPage() {
  const [qrCode, setQrCode] = useState('');
  const [referralStats, setReferralStats] = useState(null);
  const [selectedSource, setSelectedSource] = useState('tiktok');

  useEffect(() => {
    // Fetch QR code
    fetch(`/api/qr-code?url=https://jeeta4k.com/?ref=${selectedSource}&size=400`)
      .then((res) => res.json())
      .then((data) => setQrCode(data.qr));

    // Fetch referral stats
    fetch('/api/referrals/track')
      .then((res) => res.json())
      .then((data) => setReferralStats(data));
  }, [selectedSource]);

  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">CROSS-PLATFORM GROWTH</p>
        <h1 className="mt-2 text-3xl font-black text-white">Viral Promotion Kit</h1>
        <p className="mt-1 text-sm text-zinc-400">Drive millions of users from TikTok, Instagram, Kick, YouTube to Jeeta4K</p>
      </div>

      {/* QR Code Generator */}
      <Section title="DYNAMIC QR CODE GENERATOR">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold text-white">Select Platform Source</p>
            <div className="grid gap-2">
              {['tiktok', 'instagram', 'kick', 'youtube'].map((platform) => (
                <button
                  key={platform}
                  onClick={() => setSelectedSource(platform)}
                  className={`rounded-lg border px-4 py-3 font-semibold transition ${
                    selectedSource === platform
                      ? 'border-[#c41e3a] bg-[#c41e3a]/10 text-white'
                      : 'border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Your Link</p>
                <input
                  type="text"
                  value={`https://jeeta4k.com/?ref=${selectedSource}`}
                  readOnly
                  className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                />
              </div>

              <div className="space-y-2">
                <button className="w-full rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] py-2 font-semibold text-white">
                  Copy Link
                </button>
                <button className="w-full rounded-lg border border-white/10 bg-white/5 py-2 font-semibold text-white transition hover:bg-white/10">
                  Download QR Code
                </button>
              </div>
            </div>
          </div>

          {qrCode && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-8">
              <img src={qrCode} alt="QR Code" className="h-64 w-64" />
              <p className="text-center text-sm text-zinc-400">
                Scan this QR code to visit Jeeta4K from {selectedSource}
              </p>
              <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                Print QR Code
              </button>
            </div>
          )}
        </div>
      </Section>

      {/* Platform Strategies */}
      <Section title="PLATFORM-SPECIFIC STRATEGIES">
        <div className="grid gap-4 md:grid-cols-2">
          {PLATFORMS.map((platform) => (
            <div key={platform.name} className={`rounded-2xl bg-gradient-to-br ${platform.color} border border-white/10 p-6`}>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-3xl">{platform.icon}</span>
                <div>
                  <p className="font-black text-white">{platform.name}</p>
                  <p className="text-xs text-white/70">{platform.users} monthly users</p>
                </div>
              </div>

              <div className="rounded-lg bg-black/30 p-3">
                <p className="text-sm text-white/90">{platform.tips}</p>
              </div>

              <div className="mt-4 space-y-2 text-xs text-white/80">
                <p>✓ Use {platform.name} bio link</p>
                <p>✓ Add QR code to posts</p>
                <p>✓ Mention Jeeta4K in captions</p>
                <p>✓ Link in first comment</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Referral Stats */}
      {referralStats && (
        <Section title="REFERRAL TRACKING ANALYTICS">
          <div className="grid gap-4 md:grid-cols-5">
            <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-2xl font-black text-[#c41e3a]">{referralStats.total_referrals}</p>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">Total Referrals</p>
            </div>
            {Object.entries(referralStats.by_source).map(([source, count]) => (
              <div key={source} className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
                <p className="text-2xl font-black text-white">{count}</p>
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{source}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Content Calendar */}
      <Section title="POSTING CALENDAR">
        <div className="space-y-3">
          {[
            { day: 'Monday', platforms: 'TikTok, Instagram', content: 'Trending challenge, behind-the-scenes' },
            { day: 'Tuesday', platforms: 'YouTube', content: 'Long-form tutorial, platform deep-dive' },
            { day: 'Wednesday', platforms: 'All Platforms', content: 'Feature announcement, creator spotlight' },
            { day: 'Thursday', platforms: 'Kick', content: 'Live stream, Q&A with audience' },
            { day: 'Friday', platforms: 'TikTok, Instagram, Kick', content: 'Giveaway teaser, weekend challenge' },
            { day: 'Saturday', platforms: 'All Platforms', content: 'User-generated content showcase' },
            { day: 'Sunday', platforms: 'YouTube', content: 'Weekly recap, community highlights' },
          ].map((slot) => (
            <div key={slot.day} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4">
              <div>
                <p className="font-semibold text-white">{slot.day}</p>
                <p className="text-xs text-zinc-400">{slot.platforms}</p>
              </div>
              <p className="text-sm text-zinc-300">{slot.content}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Best Practices */}
      <Section title="GROWTH HACKS">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: 'Hashtag Strategy',
              tips: 'Mix trending + niche. 10-15 per post. Research weekly.',
            },
            {
              title: 'Engagement Loops',
              tips: 'Respond to ALL comments in first hour. Pin top comments.',
            },
            {
              title: 'Collab with Creators',
              tips: 'Find micro-influencers (10K-100K). Offer commission.',
            },
            {
              title: 'Affiliate Links',
              tips: 'Each creator gets unique ref code. Track earnings real-time.',
            },
            {
              title: 'Email Campaigns',
              tips: 'Weekly digest. Exclusive drops. Creator features.',
            },
            {
              title: 'Community Building',
              tips: 'Discord/Telegram. Exclusive perks. Creator spotlights.',
            },
          ].map((hack) => (
            <div key={hack.title} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-[#c41e3a]">{hack.title}</p>
              <p className="mt-2 text-sm text-zinc-400">{hack.tips}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
