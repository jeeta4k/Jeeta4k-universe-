import Section from '@/app/components/Section';
import Card from '@/app/components/Card';
import Button from '@/app/components/Button';

const MARKETPLACE_TIERS = [
  {
    name: 'Seller Free',
    fee: '12% Commission',
    features: ['List up to 10 products', 'Basic analytics', 'Standard support'],
  },
  {
    name: 'Seller Pro',
    price: '$19.99/mo',
    fee: '8% Commission',
    features: ['Unlimited listings', 'Advanced analytics', 'Priority support', 'Branded storefront', 'Bulk upload'],
  },
  {
    name: 'Seller Elite',
    price: '$49.99/mo',
    fee: '5% Commission',
    features: ['Everything in Pro', 'White-label store', 'API access', 'Dedicated account manager', 'Custom integrations'],
  },
];

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: 'Vintage Camera Lens',
    seller: '@CreatorStudio',
    price: '$245.00',
    image: '📷',
    rating: 4.8,
    reviews: 342,
  },
  {
    id: 2,
    name: 'Premium Microphone Pack',
    seller: '@ProAudio',
    price: '$89.99',
    image: '🎤',
    rating: 4.9,
    reviews: 1204,
  },
  {
    id: 3,
    name: 'RGB Lighting Kit',
    seller: '@SetupGear',
    price: '$124.50',
    image: '💡',
    rating: 4.7,
    reviews: 567,
  },
  {
    id: 4,
    name: 'Custom Keyboard',
    seller: '@TechCrafted',
    price: '$199.00',
    image: '⌨️',
    rating: 4.9,
    reviews: 892,
  },
];

export default function MarketplacePage() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Hero */}
      <Section title="MARKETPLACE" description="Where creators buy, sell, and thrive. Trusted by 500K+ sellers and 2M+ buyers.">
        <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/5 to-white/2 p-12 text-center">
          <h1 className="mb-4 text-4xl font-black text-white">The Forbidden Bazaar</h1>
          <p className="mb-6 text-lg text-zinc-300">Buy and sell without algorithmic suppression. Direct commerce. No fees on your mind.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button label="Start Selling" variant="primary" />
            <Button label="Browse Products" variant="outline" />
          </div>
        </div>
      </Section>

      {/* Search & Filter */}
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Search products, sellers, categories..."
          className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-white placeholder-zinc-500 transition focus:border-white/30 focus:outline-none"
        />
        <div className="flex flex-wrap gap-2">
          {['All', 'Electronics', 'Creator Gear', 'Software', 'Merchandise', 'Services'].map((cat) => (
            <button key={cat} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products Grid */}
      <Section title="TRENDING NOW">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product) => (
            <div key={product.id} className="neon-card group cursor-pointer rounded-2xl p-4 transition hover:border-white/20">
              <div className="mb-3 flex h-32 items-center justify-center rounded-xl bg-white/5 text-5xl">{product.image}</div>
              <p className="text-xs text-zinc-500">{product.seller}</p>
              <h3 className="mt-1 line-clamp-2 font-semibold text-white">{product.name}</h3>
              <div className="mt-2 flex items-center gap-1 text-xs text-yellow-500">
                <span>⭐ {product.rating}</span>
                <span className="text-zinc-500">({product.reviews})</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-white">{product.price}</span>
                <button className="rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] px-3 py-1 text-xs font-semibold text-white transition hover:shadow-[0_0_20px_rgba(196,30,58,0.4)]">
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Seller Tiers */}
      <Section title="SELLER PLANS" description="Choose your selling tier. Lower commissions = more earnings.">
        <div className="grid gap-6 md:grid-cols-3">
          {MARKETPLACE_TIERS.map((tier) => (
            <div key={tier.name} className={`neon-card rounded-2xl p-6 ${tier.name === 'Seller Pro' ? 'border border-[#c41e3a]' : ''}`}>
              <p className="font-semibold text-white">{tier.name}</p>
              {tier.price && <p className="mt-1 text-2xl font-black text-[#c41e3a]">{tier.price}</p>}
              <p className="mt-2 text-sm text-zinc-400">{tier.fee}</p>
              <ul className="mt-6 space-y-2">
                {tier.features.map((f) => (
                  <li key={f} className="text-sm text-zinc-300">
                    ✓ {f}
                  </li>
                ))}
              </ul>
              <button className="mt-6 w-full rounded-lg border border-white/10 bg-white/5 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                Become a Seller
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Sellers', value: '500K+' },
          { label: 'Active Buyers', value: '2M+' },
          { label: 'Products Listed', value: '5.2M' },
          { label: 'Monthly Revenue', value: '$48M' },
        ].map((stat) => (
          <div key={stat.label} className="neon-card rounded-xl p-4 text-center">
            <p className="text-2xl font-black text-[#c41e3a]">{stat.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#c41e3a]/10 to-[#7c2ae8]/10 p-12 text-center">
        <h2 className="mb-4 text-3xl font-black text-white">Ready to build your store?</h2>
        <p className="mb-6 text-zinc-300">Join thousands of creators and businesses selling on Jeeta4K Marketplace.</p>
        <Button label="Create Your Store" variant="primary" />
      </div>
    </div>
  );
}
