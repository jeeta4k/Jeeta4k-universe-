'use client';

import Section from '@/app/components/Section';

export default function ConversionAnalyticsPage() {
  const platformData = [
    {
      platform: 'TikTok',
      icon: '🎵',
      clicks: 487250,
      signups: 45800,
      conversions: 12450,
      revenue: '$487500',
      ctr: '9.4%',
      conversionRate: '2.6%',
      avgOrderValue: '$39.12',
    },
    {
      platform: 'Instagram',
      icon: '📷',
      clicks: 324100,
      signups: 28900,
      conversions: 8640,
      revenue: '$312480',
      ctr: '8.9%',
      conversionRate: '2.7%',
      avgOrderValue: '$36.15',
    },
    {
      platform: 'Kick',
      icon: '⚡',
      clicks: 156800,
      signups: 15420,
      conversions: 5280,
      revenue: '$198560',
      ctr: '9.8%',
      conversionRate: '3.4%',
      avgOrderValue: '$37.58',
    },
    {
      platform: 'YouTube',
      icon: '▶️',
      clicks: 98400,
      signups: 9250,
      conversions: 3120,
      revenue: '$127840',
      ctr: '9.4%',
      conversionRate: '3.2%',
      avgOrderValue: '$40.98',
    },
  ];

  const totalMetrics = {
    clicks: platformData.reduce((sum, p) => sum + p.clicks, 0),
    signups: platformData.reduce((sum, p) => sum + p.signups, 0),
    conversions: platformData.reduce((sum, p) => sum + p.conversions, 0),
    revenue: platformData.reduce((sum, p) => sum + parseInt(p.revenue.replace(/[$,]/g, '')), 0),
  };

  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">CONVERSION ANALYTICS</p>
        <h1 className="mt-2 text-3xl font-black text-white">Cross-Platform Performance</h1>
        <p className="mt-1 text-sm text-zinc-400">Track every click, signup, and sale from TikTok, Instagram, Kick, YouTube</p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Clicks', value: (totalMetrics.clicks / 1000).toFixed(0) + 'K', icon: '🔗' },
          { label: 'New Signups', value: (totalMetrics.signups / 1000).toFixed(0) + 'K', icon: '👤' },
          { label: 'Paying Customers', value: totalMetrics.conversions.toLocaleString(), icon: '💳' },
          { label: 'Revenue Generated', value: '$' + (totalMetrics.revenue / 1000000).toFixed(1) + 'M', icon: '💰' },
        ].map((stat) => (
          <div key={stat.label} className="neon-card rounded-xl p-4">
            <span className="text-3xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-black text-[#c41e3a]">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Platform Comparison */}
      <Section title="PLATFORM COMPARISON">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.35em] text-zinc-400">
                <th className="py-3 px-4">Platform</th>
                <th className="py-3 px-4">Clicks</th>
                <th className="py-3 px-4">Signups</th>
                <th className="py-3 px-4">Conversions</th>
                <th className="py-3 px-4">Revenue</th>
                <th className="py-3 px-4">CTR</th>
                <th className="py-3 px-4">Conv. Rate</th>
                <th className="py-3 px-4">AOV</th>
              </tr>
            </thead>
            <tbody>
              {platformData.map((platform) => (
                <tr key={platform.platform} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-4 px-4 font-semibold text-white flex items-center gap-2">
                    <span className="text-2xl">{platform.icon}</span>
                    {platform.platform}
                  </td>
                  <td className="py-4 px-4 text-zinc-300">{(platform.clicks / 1000).toFixed(0)}K</td>
                  <td className="py-4 px-4 text-zinc-300">{(platform.signups / 1000).toFixed(0)}K</td>
                  <td className="py-4 px-4 font-semibold text-white">{platform.conversions.toLocaleString()}</td>
                  <td className="py-4 px-4 font-bold text-[#c41e3a]">{platform.revenue}</td>
                  <td className="py-4 px-4 text-green-400">{platform.ctr}</td>
                  <td className="py-4 px-4 text-green-400">{platform.conversionRate}</td>
                  <td className="py-4 px-4 text-white">{platform.avgOrderValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Performance Charts */}
      <Section title="REVENUE BREAKDOWN BY PLATFORM">
        <div className="space-y-4">
          {platformData.map((platform) => {
            const percentage = (parseInt(platform.revenue.replace(/[$,]/g, '')) / totalMetrics.revenue) * 100;
            return (
              <div key={platform.platform}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{platform.icon}</span>
                    <span className="font-semibold text-white">{platform.platform}</span>
                  </div>
                  <span className="font-bold text-[#c41e3a]">{platform.revenue}</span>
                </div>
                <div className="h-3 rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8]"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-zinc-500">{percentage.toFixed(1)}% of total</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Funnel Analysis */}
      <Section title="CONVERSION FUNNEL">
        <div className="space-y-4">
          {[
            {
              stage: 'Clicks from Ads/Links',
              count: totalMetrics.clicks.toLocaleString(),
              percent: '100%',
              desc: 'Users clicking bio link or QR code',
            },
            {
              stage: 'Landing Page Views',
              count: (totalMetrics.clicks * 0.92).toLocaleString(),
              percent: '92%',
              desc: 'Link-in-bio or product page load',
            },
            {
              stage: 'Account Signups',
              count: totalMetrics.signups.toLocaleString(),
              percent: (((totalMetrics.signups / totalMetrics.clicks) * 100).toFixed(1)) + '%',
              desc: 'Completed sign-up form',
            },
            {
              stage: 'First Purchase',
              count: totalMetrics.conversions.toLocaleString(),
              percent: (((totalMetrics.conversions / totalMetrics.clicks) * 100).toFixed(1)) + '%',
              desc: 'Paid for product or premium',
            },
          ].map((stage, i) => (
            <div key={stage.stage} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    {i + 1}. {stage.stage}
                  </p>
                  <p className="text-xs text-zinc-400">{stage.desc}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#c41e3a]">{stage.count}</p>
                  <p className="text-xs text-zinc-500">{stage.percent}</p>
                </div>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8]"
                  style={{ width: stage.percent }}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Top Referrers */}
      <Section title="TOP CONTENT CREATORS (REFERRAL LEADERS)">
        <div className="space-y-2">
          {[
            { creator: '@ViralCreator', platform: 'TikTok', referrals: 18450, revenue: '$85,200' },
            { creator: '@TechInfluencer', platform: 'YouTube', referrals: 12340, revenue: '$62,850' },
            { creator: '@ContentKing', platform: 'Instagram', referrals: 9870, revenue: '$48,920' },
            { creator: '@GamingPro', platform: 'Kick', referrals: 7650, revenue: '$35,420' },
            { creator: '@CreatorDaily', platform: 'TikTok', referrals: 5420, revenue: '$28,540' },
          ].map((ref) => (
            <div key={ref.creator} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4">
              <div>
                <p className="font-semibold text-white">{ref.creator}</p>
                <p className="text-xs text-zinc-400">{ref.platform}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-white">{ref.referrals.toLocaleString()} referrals</p>
                <p className="text-sm text-[#c41e3a]">{ref.revenue}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Time Series */}
      <Section title="DAILY TRENDS (LAST 30 DAYS)">
        <div className="rounded-lg border border-white/10 bg-white/5 p-6">
          <div className="h-48 w-full rounded-lg bg-black/50 flex items-center justify-center">
            <p className="text-zinc-400">📈 Interactive chart goes here (use Chart.js or Recharts)</p>
          </div>
          <p className="mt-4 text-xs text-zinc-500">Chart showing daily clicks, signups, and revenue trends</p>
        </div>
      </Section>

      {/* Export & Reports */}
      <Section title="REPORTS & EXPORTS">
        <div className="grid gap-3 md:grid-cols-3">
          <button className="rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
            📊 Export CSV
          </button>
          <button className="rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
            📄 Generate PDF
          </button>
          <button className="rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
            📧 Email Report
          </button>
        </div>
      </Section>
    </div>
  );
}
