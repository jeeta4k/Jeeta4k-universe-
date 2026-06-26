'use client';

import { useState } from 'react';
import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

export default function EmailCampaignManager() {
  const [campaigns, setCampaigns] = useState([
    {
      id: 'camp-1',
      name: 'Weekly Creator Tips',
      subject: 'Your Weekly Jeeta4K Tips + Earnings Report',
      subscribers: 45200,
      sent: 42100,
      opened: 18945,
      clicked: 5420,
      status: 'sent',
      date: 'Jun 23, 2026',
    },
    {
      id: 'camp-2',
      name: 'New Feature Announcement',
      subject: '🚀 Introducing: AI Betting Picks + Live Betting',
      subscribers: 48500,
      sent: 0,
      opened: 0,
      clicked: 0,
      status: 'draft',
      date: 'Jun 25, 2026',
    },
  ]);

  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">EMAIL MARKETING</p>
        <h1 className="mt-2 text-3xl font-black text-white">Mass Communication Hub</h1>
        <p className="mt-1 text-sm text-zinc-400">Create, send, and track email campaigns</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Subscribers', value: '52.3K', icon: '📧' },
          { label: 'Avg Open Rate', value: '42.5%', icon: '👁️' },
          { label: 'Avg Click Rate', value: '12.3%', icon: '🔗' },
          { label: 'This Month Sent', value: '18', icon: '📤' },
        ].map((stat) => (
          <div key={stat.label} className="neon-card rounded-xl p-4">
            <span className="text-3xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-black text-[#c41e3a]">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Create Campaign */}
      <Section title="CREATE NEW CAMPAIGN">
        <div className="space-y-4">
          <input type="text" placeholder="Campaign Name" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
          <input type="text" placeholder="Email Subject Line" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />

          <textarea
            placeholder="Email Body (HTML supported)"
            rows={6}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500"
          />

          <div className="grid gap-2 md:grid-cols-2">
            <select className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white">
              <option>All Subscribers</option>
              <option>Creators Only</option>
              <option>Premium Members</option>
              <option>Recent Signups</option>
            </select>
            <select className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white">
              <option>Send Immediately</option>
              <option>Schedule for Later</option>
              <option>A/B Test</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] py-3 font-bold text-white transition hover:shadow-[0_0_30px_rgba(196,30,58,0.4)]">
              Send Campaign
            </button>
            <button className="flex-1 rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
              Save as Draft
            </button>
          </div>
        </div>
      </Section>

      {/* Recent Campaigns */}
      <Section title="CAMPAIGN HISTORY">
        <div className="space-y-3">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{campaign.name}</p>
                  <p className="text-xs text-zinc-400">{campaign.subject}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    campaign.status === 'sent'
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-yellow-500/20 text-yellow-300'
                  }`}
                >
                  {campaign.status === 'sent' ? '✓ Sent' : '📝 Draft'}
                </span>
              </div>

              {campaign.status === 'sent' && (
                <div className="grid grid-cols-4 gap-3 rounded-lg border border-white/10 bg-black/30 p-3 text-sm">
                  <div>
                    <p className="text-zinc-500">Sent</p>
                    <p className="font-bold text-white">{(campaign.sent / 1000).toFixed(1)}K</p>
                  </div>
                  <div>
                    <p className="text-zinc-500">Opened</p>
                    <p className="font-bold text-white">{((campaign.opened / campaign.sent) * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-zinc-500">Clicked</p>
                    <p className="font-bold text-[#c41e3a]">{((campaign.clicked / campaign.sent) * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-zinc-500">Date</p>
                    <p className="font-bold text-white">{campaign.date}</p>
                  </div>
                </div>
              )}

              <div className="mt-3 flex gap-2">
                <button className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                  View Details
                </button>
                {campaign.status === 'draft' && (
                  <button className="flex-1 rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] px-3 py-2 text-sm font-semibold text-white">
                    Send Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Subscriber Segments */}
      <Section title="SUBSCRIBER SEGMENTS">
        <div className="grid gap-3 md:grid-cols-2">
          {[
            { segment: 'All Subscribers', count: '52.3K', status: 'Active' },
            { segment: 'Creators', count: '18.5K', status: 'Active' },
            { segment: 'Premium Members', count: '12.2K', status: 'Active' },
            { segment: 'Inactive (30+ days)', count: '8.9K', status: 'At Risk' },
            { segment: 'New This Week', count: '2.3K', status: 'Active' },
            { segment: 'Unsubscribed', count: '1.2K', status: 'Inactive' },
          ].map((seg) => (
            <div key={seg.segment} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{seg.segment}</p>
                  <p className="text-sm text-zinc-400">{seg.count}</p>
                </div>
                <span className="text-xs text-zinc-500">{seg.status}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Templates */}
      <Section title="EMAIL TEMPLATES">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { name: 'Weekly Newsletter', icon: '📰' },
            { name: 'Product Update', icon: '🚀' },
            { name: 'Creator Spotlight', icon: '⭐' },
            { name: 'Limited Offer', icon: '⏰' },
            { name: 'Re-engagement', icon: '🔄' },
            { name: 'Premium Upgrade', icon: '👑' },
          ].map((template) => (
            <button
              key={template.name}
              className="rounded-lg border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
            >
              <span className="text-2xl">{template.icon}</span>
              <p className="mt-2 font-semibold text-white">{template.name}</p>
              <p className="text-xs text-zinc-500">Use Template</p>
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}
