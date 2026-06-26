'use client';

import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const ORDERS = [
  {
    id: 'ORD-001',
    date: '2 days ago',
    status: 'Delivered',
    total: '$245.00',
    items: ['Vintage Camera Lens'],
    seller: '@CreatorStudio',
    rating: null,
  },
  {
    id: 'ORD-002',
    date: '1 week ago',
    status: 'Delivered',
    total: '$179.98',
    items: ['Premium Microphone Pack (x2)'],
    seller: '@ProAudio',
    rating: 5,
  },
  {
    id: 'ORD-003',
    date: '2 weeks ago',
    status: 'In Transit',
    total: '$124.50',
    items: ['RGB Lighting Kit'],
    seller: '@SetupGear',
    rating: null,
  },
];

const SAVED_ITEMS = [
  { name: 'Vintage Camera Lens', seller: '@CreatorStudio', price: '$245.00', image: '📷' },
  { name: 'Mechanical Keyboard', seller: '@TechCrafted', price: '$199.00', image: '⌨️' },
  { name: 'Studio Headphones', seller: '@ProAudio', price: '$299.99', image: '🎧' },
];

export default function BuyerDashboard() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">BUYER DASHBOARD</p>
        <h1 className="mt-2 text-3xl font-black text-white">@CreativeUser</h1>
        <p className="mt-1 text-sm text-zinc-400">Member since June 2024 • 12 purchases</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Spent', value: '$1,247.50', icon: '💸' },
          { label: 'Active Orders', value: '1', icon: '📦' },
          { label: 'Saved Items', value: '3', icon: '❤️' },
          { label: 'Reviews Left', value: '8', icon: '⭐' },
        ].map((stat) => (
          <div key={stat.label} className="neon-card rounded-lg p-4 text-center">
            <span className="text-3xl">{stat.icon}</span>
            <p className="mt-2 text-2xl font-black text-white">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Active Orders */}
      <Section title="YOUR ORDERS">
        <div className="space-y-3">
          {ORDERS.map((order) => (
            <div key={order.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{order.id}</p>
                  <p className="text-xs text-zinc-400">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#c41e3a]">{order.total}</p>
                  <p
                    className={`text-xs font-semibold ${
                      order.status === 'Delivered' ? 'text-green-400' : order.status === 'In Transit' ? 'text-blue-400' : 'text-yellow-400'
                    }`}
                  >
                    {order.status}
                  </p>
                </div>
              </div>
              <p className="mb-3 text-sm text-zinc-300">{order.items.join(', ')}</p>
              <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
                <span>Sold by {order.seller}</span>
                {order.rating && <span>⭐ Rated {order.rating}</span>}
              </div>
              <div className="flex gap-2">
                <button className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10">
                  Track
                </button>
                {order.status === 'Delivered' && !order.rating && (
                  <button className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10">
                    Leave Review
                  </button>
                )}
                <button className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10">
                  Dispute
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Saved Items */}
      <Section title="SAVED ITEMS">
        <div className="grid gap-4 md:grid-cols-3">
          {SAVED_ITEMS.map((item) => (
            <div key={item.name} className="neon-card rounded-lg p-4">
              <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-white/5 text-4xl">{item.image}</div>
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-xs text-zinc-400">{item.seller}</p>
              <p className="mt-2 font-bold text-[#c41e3a]">{item.price}</p>
              <button className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Account Settings */}
      <Section title="ACCOUNT">
        <div className="space-y-3">
          {[
            { label: 'Address Book', icon: '📍' },
            { label: 'Payment Methods', icon: '💳' },
            { label: 'Notifications', icon: '🔔' },
            { label: 'Privacy Settings', icon: '🔒' },
          ].map((item) => (
            <button key={item.label} className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10">
              <span className="text-xl">{item.icon}</span>
              <span className="ml-3 font-semibold text-white">{item.label}</span>
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}
