'use client';

import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const AFFILIATES = [
  {
    id: 1,
    name: '@CreatorVibe',
    tier: 'Gold',
    commission: '30%',
    referrals: 2847,
    earnings: '$12,450.60',
    status: 'Active',
    joins: 'Jun 2024',
  },
  {
    id: 2,
    name: '@TechNinja',
    tier: 'Silver',
    commission: '20%',
    referrals: 1204,
    earnings: '$4,567.20',
    status: 'Active',
    joins: 'Apr 2024',
  },
  {
    id: 3,
    name: '@MusicGod',
    tier: 'Bronze',
    commission: '15%',
    referrals: 543,
    earnings: '$1,289.45',
    status: 'Active',
    joins: 'May 2024',
  },
];

export default function AffiliateManagerPage() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">AFFILIATE PROGRAM</p>
        <h1 className="mt-2 text-3xl font-black text-white">Creator Commission Manager</h1>
        <p className="mt-1 text-sm text-zinc-400">Manage affiliates, track earnings, and boost commissions</p>
      </div>

      {/* Program Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Active Affiliates', value: '284', icon: '👥' },
          { label: 'Total Referred', value: '45.2K', icon: '📈' },
          { label: 'Commissions Paid', value: '$287.5K', icon: '💰' },
          { label: 'Avg Payout/Month', value: '$8,420', icon: '📊' },
        ].map((stat) => (
          <div key={stat.label} className="neon-card rounded-xl p-4">
            <span className="text-3xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-black text-[#c41e3a]">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Top Affiliates */}
      <Section title="TOP PERFORMERS">
        <div className="space-y-3">
          {AFFILIATES.map((affiliate) => (
            <div key={affiliate.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#c41e3a] to-[#7c2ae8]">
                    {affiliate.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-white">{affiliate.name}</p>
                    <p className="text-xs text-zinc-400">Joined {affiliate.joins}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    affiliate.tier === 'Gold'
                      ? 'bg-yellow-500/20 text-yellow-300'
                      : affiliate.tier === 'Silver'
                        ? 'bg-gray-500/20 text-gray-300'
                        : 'bg-orange-500/20 text-orange-300'
                  }`}
                >
                  {affiliate.tier} • {affiliate.commission}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-lg border border-white/10 bg-black/30 p-3 text-sm">
                <div>
                  <p className="text-zinc-500">Referrals</p>
                  <p className="font-bold text-white">{affiliate.referrals}</p>
                </div>
                <div>
                  <p className="text-zinc-500">Earnings</p>
                  <p className="font-bold text-[#c41e3a]">{affiliate.earnings}</p>
                </div>
                <div>
                  <p className="text-zinc-500">Status</p>
                  <p className="font-bold text-green-400">{affiliate.status}</p>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                  View Details
                </button>
                <button className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                  Payout
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Tier System */}
      <Section title="AFFILIATE TIER SYSTEM">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              tier: 'Bronze',
              referrals: '0-500',
              commission: '15%',
              benefits: ['Basic tracking', 'Monthly payouts', 'Email support'],
            },
            {
              tier: 'Silver',
              referrals: '501-2000',
              commission: '20%',
              benefits: ['Advanced analytics', 'Bi-weekly payouts', 'Dedicated manager', 'Marketing assets'],
            },
            {
              tier: 'Gold',
              referrals: '2000+',
              commission: '30%',
              benefits: ['Premium analytics', 'Weekly payouts', 'White-glove service', 'Custom commissions', 'Co-marketing'],
            },
          ].map((tier) => (
            <div key={tier.tier} className={`rounded-2xl border p-6 ${tier.tier === 'Silver' ? 'border-[#c41e3a] bg-[#c41e3a]/10' : 'border-white/10 bg-white/5'}`}>
              <p className="text-xl font-black text-white">{tier.tier}</p>
              <p className="mt-1 text-sm text-zinc-400">{tier.referrals} referrals</p>
              <p className="mt-4 text-3xl font-black text-[#c41e3a]">{tier.commission}</p>
              <p className="text-xs text-zinc-500">commission</p>

              <ul className="mt-6 space-y-2">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="text-sm text-zinc-300">
                    ✓ {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Payout History */}
      <Section title="RECENT PAYOUTS">
        <div className="space-y-2">
          {[
            { affiliate: '@CreatorVibe', amount: '$3,120.45', date: 'Jun 23, 2026', method: 'Bank Transfer' },
            { affiliate: '@TechNinja', amount: '$1,845.60', date: 'Jun 23, 2026', method: 'PayPal' },
            { affiliate: '@MusicGod', amount: '$892.30', date: 'Jun 16, 2026', method: 'Bank Transfer' },
            { affiliate: '@SocialBoss', amount: '$2,456.75', date: 'Jun 16, 2026', method: 'Stripe' },
          ].map((payout, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4">
              <div>
                <p className="font-semibold text-white">{payout.affiliate}</p>
                <p className="text-xs text-zinc-400">{payout.date} • {payout.method}</p>
              </div>
              <p className="text-lg font-bold text-green-400">{payout.amount}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Recruitment */}
      <Section title="RECRUIT NEW AFFILIATES">
        <div className="rounded-lg border border-white/10 bg-white/5 p-6">
          <p className="mb-4 text-sm text-zinc-300">Share your unique affiliate code with creators</p>
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-white/10 bg-black/50 p-4">
            <input
              type="text"
              value="affiliate-code-JG2024"
              readOnly
              className="flex-1 bg-transparent text-white"
            />
            <button className="rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] px-4 py-2 font-semibold text-white">
              Copy
            </button>
          </div>
          <p className="text-xs text-zinc-500">Every creator who joins with your code earns 5% bonus commission, and you get 10% referral bonus!</p>

          <div className="mt-6 space-y-2">
            <button className="w-full rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] py-3 font-semibold text-white">
              Download Marketing Assets
            </button>
            <button className="w-full rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
              View Recruitment Guide
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
