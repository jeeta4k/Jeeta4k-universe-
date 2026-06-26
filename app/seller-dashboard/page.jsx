import Section from '@/app/components/Section';
import Card from '@/app/components/Card';
import Button from '@/app/components/Button';

const SELLER_PRODUCTS = [
  {
    id: 1,
    name: 'Vintage Camera Lens',
    price: '$245.00',
    sales: 342,
    revenue: '$83,790',
    fee: '12%',
    net: '$73,735.20',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Premium Microphone Pack',
    price: '$89.99',
    sales: 1204,
    revenue: '$108,378.96',
    fee: '12%',
    net: '$95,373.08',
    status: 'Active',
  },
];

export default function SellerDashboard() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">SELLER DASHBOARD</p>
          <h1 className="mt-2 text-3xl font-black text-white">@CreatorStudio</h1>
          <p className="mt-1 text-sm text-zinc-400">Professional Seller • Tier: Pro (8% commission)</p>
        </div>
        <Button label="List New Product" variant="primary" />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Revenue', value: '$192,169', icon: '💰' },
          { label: 'Net Earnings', value: '$169,108', icon: '📈' },
          { label: 'Active Products', value: '24', icon: '📦' },
          { label: 'Total Sales', value: '1,546', icon: '✅' },
        ].map((stat) => (
          <div key={stat.label} className="neon-card flex items-center gap-4 rounded-xl p-4">
            <span className="text-3xl">{stat.icon}</span>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Commission Breakdown */}
      <Section title="COMMISSION STRUCTURE">
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-4">
            <div>
              <p className="font-semibold text-white">Current Tier: Pro Seller</p>
              <p className="text-sm text-zinc-400">$19.99/month • 8% platform commission</p>
            </div>
            <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
              Upgrade to Elite
            </button>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="mb-4 font-semibold text-white">How commission is calculated:</p>
            <div className="space-y-2 text-sm text-zinc-300">
              <p>• <strong>Product Sale:</strong> $100.00</p>
              <p>• <strong>Platform Commission (8%):</strong> -$8.00</p>
              <p>• <strong>Processing Fee (2.9% + $0.30):</strong> -$3.20</p>
              <p className="border-t border-white/10 pt-2">• <strong>Your Payout:</strong> $88.50</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Product Performance */}
      <Section title="YOUR PRODUCTS">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.35em] text-zinc-400">
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Sales</th>
                <th className="py-3 px-4">Revenue</th>
                <th className="py-3 px-4">Commission</th>
                <th className="py-3 px-4">Net Earnings</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {SELLER_PRODUCTS.map((product) => (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-4 px-4 font-semibold text-white">{product.name}</td>
                  <td className="py-4 px-4 text-zinc-300">{product.price}</td>
                  <td className="py-4 px-4 text-zinc-300">{product.sales}</td>
                  <td className="py-4 px-4 text-green-400">{product.revenue}</td>
                  <td className="py-4 px-4 text-red-400">{product.fee}</td>
                  <td className="py-4 px-4 font-semibold text-[#c41e3a]">{product.net}</td>
                  <td className="py-4 px-4">
                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-300">{product.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Payout Settings */}
      <Section title="PAYMENT & PAYOUTS">
        <div className="space-y-4">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Pending Payout</p>
                <p className="text-sm text-zinc-400">Next payout: June 30, 2026</p>
              </div>
              <p className="text-2xl font-black text-[#c41e3a]">$12,456.32</p>
            </div>
            <button className="w-full rounded-lg border border-white/10 bg-white/5 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
              Request Early Payout
            </button>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <p className="mb-4 font-semibold text-white">Payout Method</p>
            <div className="space-y-2">
              {[
                { label: 'Stripe Connect', icon: '💳' },
                { label: 'PayPal', icon: '🅿️' },
                { label: 'Direct Bank Transfer', icon: '🏦' },
              ].map((method) => (
                <label key={method.label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 cursor-pointer hover:bg-white/10">
                  <input type="radio" name="payout" className="accent-[#c41e3a]" />
                  <span>{method.icon}</span>
                  <span className="text-white">{method.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Tax & Legal */}
      <Section title="TAX & COMPLIANCE">
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <p className="mb-4 text-sm text-zinc-300">
            Tax documentation and 1099 forms are available in your account settings. Sellers are responsible for reporting income per local tax laws.
          </p>
          <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
            Download Tax Documents
          </button>
        </div>
      </Section>
    </div>
  );
}
