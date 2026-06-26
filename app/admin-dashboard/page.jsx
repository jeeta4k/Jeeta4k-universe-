import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">ADMIN DASHBOARD</p>
        <h1 className="mt-2 text-3xl font-black text-white">Platform Analytics</h1>
        <p className="mt-1 text-sm text-zinc-400">Jeeta4K Marketplace Revenue Tracking</p>
      </div>

      {/* Platform Revenue */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Total Platform Revenue', value: '$487,420', icon: '💰', change: '+12.5%' },
          { label: 'Monthly Recurring', value: '$48,000', icon: '📈', change: '+8.2%' },
          { label: 'Commission Collected', value: '$98,540', icon: '🏦', change: '+15.3%' },
        ].map((metric) => (
          <div key={metric.label} className="neon-card rounded-xl p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-3xl">{metric.icon}</span>
              <span className="text-xs font-semibold text-green-400">{metric.change}</span>
            </div>
            <p className="text-3xl font-black text-[#c41e3a]">{metric.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.35em] text-zinc-400">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Payment Routes */}
      <Section title="PAYMENT ROUTING CONFIGURATION">
        <div className="space-y-4">
          <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Primary Account: Chase Bank</p>
                <p className="text-sm text-zinc-400">Direct Deposit • Account ending in ****5432</p>
              </div>
              <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-300">✓ Active</span>
            </div>
            <p className="text-xs text-zinc-500">Deposits process every Friday at 2 PM EST</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Secondary Account: PayPal</p>
                <p className="text-sm text-zinc-400">jeeta4k@gmail.com</p>
              </div>
              <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">✓ Verified</span>
            </div>
            <p className="text-xs text-zinc-500">Fallback account • Auto-transfer on Chase delays</p>
          </div>

          <button className="w-full rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
            Manage Payment Methods
          </button>
        </div>
      </Section>

      {/* Revenue Breakdown */}
      <Section title="REVENUE BREAKDOWN (30 DAYS)">
        <div className="space-y-3">
          {[
            { source: 'Commission (8% seller pro)', amount: '$48,200' },
            { source: 'Commission (12% seller free)', amount: '$32,100' },
            { source: 'Commission (5% seller elite)', amount: '$12,450' },
            { source: 'Subscription Fees (Seller Pro)', amount: '$18,500' },
            { source: 'Subscription Fees (Seller Elite)', amount: '$8,200' },
            { source: 'Transaction Fees (2.5%)', amount: '$24,100' },
            { source: 'Premium Account Upgrades', amount: '$15,000' },
            { source: 'Ad Revenue', amount: '$8,870' },
          ].map((item) => (
            <div key={item.source} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
              <span className="text-sm text-zinc-300">{item.source}</span>
              <span className="font-bold text-[#c41e3a]">{item.amount}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-[#c41e3a]/30 bg-[#c41e3a]/10 p-4">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-white">Total Collected (30 days)</p>
            <p className="text-3xl font-black text-[#c41e3a]">$167,420</p>
          </div>
        </div>
      </Section>

      {/* Recent Transactions */}
      <Section title="RECENT DEPOSITS">
        <div className="space-y-2">
          {[
            { date: 'Jun 23, 2026', amount: '$24,500', method: 'Chase Direct Deposit', status: 'Completed' },
            { date: 'Jun 16, 2026', amount: '$22,100', method: 'Chase Direct Deposit', status: 'Completed' },
            { date: 'Jun 9, 2026', amount: '$19,800', method: 'PayPal (jeeta4k@gmail.com)', status: 'Completed' },
            { date: 'Jun 2, 2026', amount: '$21,200', method: 'Chase Direct Deposit', status: 'Completed' },
          ].map((tx, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
              <div>
                <p className="text-sm font-semibold text-white">{tx.date}</p>
                <p className="text-xs text-zinc-400">{tx.method}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-400">{tx.amount}</p>
                <p className="text-xs text-green-300">✓ {tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Seller Stats */}
      <Section title="SELLER ECOSYSTEM">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { label: 'Active Sellers', value: '4,284', trend: '+287 this month' },
            { label: 'Total Products', value: '52,490', trend: '+5,120 this month' },
            { label: 'Avg Order Value', value: '$87.50', trend: '+$3.20 this month' },
            { label: 'Customer Satisfaction', value: '4.7/5.0', trend: '+0.1 this month' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-black text-white">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
              <p className="mt-2 text-xs text-green-400">{stat.trend}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#c41e3a]/10 to-[#7c2ae8]/10 p-8 text-center">
        <h2 className="text-2xl font-black text-white">View Detailed Analytics</h2>
        <p className="mt-2 text-zinc-300">Full tax reports, seller performance, and dispute resolution data</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button label="Download Tax Report" variant="primary" />
          <Button label="View Disputes" variant="outline" />
        </div>
      </div>
    </div>
  );
}
