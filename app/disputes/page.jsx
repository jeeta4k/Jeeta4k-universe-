import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const DISPUTES = [
  {
    id: 'DSP-001',
    order: 'ORD-542',
    buyer: '@JohnCreator',
    seller: '@TechStudio',
    amount: '$245.00',
    status: 'In Progress',
    issue: 'Item arrived damaged',
    date: 'Jun 20, 2026',
  },
  {
    id: 'DSP-002',
    order: 'ORD-531',
    buyer: '@MusicProducer',
    seller: '@SoundGear',
    amount: '$124.50',
    status: 'Resolved',
    issue: 'Item not as described',
    date: 'Jun 18, 2026',
    resolution: 'Full refund issued',
  },
];

export default function DisputeResolutionPage() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Header */}
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">DISPUTE RESOLUTION</p>
        <h1 className="mt-2 text-3xl font-black text-white">Escrow & Protection</h1>
        <p className="mt-1 text-sm text-zinc-400">Secure transactions with buyer and seller protection</p>
      </div>

      {/* How It Works */}
      <Section title="HOW ESCROW WORKS">
        <div className="space-y-4">
          {[
            { step: '1', title: 'Purchase', desc: 'Buyer pays for item. Funds held in escrow.' },
            { step: '2', title: 'Processing', desc: 'Seller ships item. Buyer receives tracking.' },
            { step: '3', title: 'Delivery', desc: 'Item arrives. Buyer has 30 days to inspect.' },
            { step: '4', title: 'Release', desc: 'Funds released to seller. Transaction complete.' },
          ].map((item) => (
            <div key={item.step} className="flex gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8]">
                <span className="font-black text-white">{item.step}</span>
              </div>
              <div>
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Active Disputes */}
      <Section title="DISPUTES IN SYSTEM">
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          {[
            { label: 'Total Held in Escrow', value: '$8,245.60', icon: '🔒' },
            { label: 'Active Disputes', value: '3', icon: '⚖️' },
            { label: 'Avg Resolution Time', value: '4.2 days', icon: '⏱️' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
              <span className="text-3xl">{stat.icon}</span>
              <p className="mt-2 text-2xl font-black text-[#c41e3a]">{stat.value}</p>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {DISPUTES.map((dispute) => (
            <div key={dispute.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{dispute.id}</p>
                  <p className="text-xs text-zinc-400">{dispute.date}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    dispute.status === 'In Progress'
                      ? 'bg-yellow-500/20 text-yellow-300'
                      : 'bg-green-500/20 text-green-300'
                  }`}
                >
                  {dispute.status}
                </span>
              </div>

              <div className="mb-3 grid gap-3 md:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Buyer</p>
                  <p className="text-sm font-semibold text-white">{dispute.buyer}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Seller</p>
                  <p className="text-sm font-semibold text-white">{dispute.seller}</p>
                </div>
              </div>

              <div className="mb-3 rounded-lg border border-white/10 bg-black/50 p-3">
                <p className="text-sm text-zinc-300">
                  <strong>Issue:</strong> {dispute.issue}
                </p>
                {dispute.resolution && (
                  <p className="mt-2 text-sm text-green-300">
                    <strong>Resolution:</strong> {dispute.resolution}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <p className="font-bold text-[#c41e3a]">{dispute.amount} in escrow</p>
                <div className="flex gap-2">
                  <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                    View Details
                  </button>
                  {dispute.status === 'In Progress' && (
                    <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                      Mediate
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* File a Dispute */}
      <Section title="FILE A NEW DISPUTE">
        <div className="space-y-4">
          <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white">
            <option>Select order...</option>
            <option>ORD-542: Camera Lens</option>
            <option>ORD-531: Microphone Pack</option>
          </select>

          <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white">
            <option>What's the issue?</option>
            <option>Item arrived damaged</option>
            <option>Item not as described</option>
            <option>Item never arrived</option>
            <option>Quality issue</option>
            <option>Other</option>
          </select>

          <textarea
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500"
            placeholder="Describe your issue in detail..."
            rows={4}
          />

          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <p className="text-sm font-semibold text-white mb-2">Upload Evidence (images, screenshots)</p>
            <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center">
              <p className="text-zinc-400">Drag files here or click to browse</p>
            </div>
          </div>

          <button className="w-full rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] py-3 font-bold text-white transition hover:shadow-[0_0_30px_rgba(196,30,58,0.4)]">
            Submit Dispute
          </button>
        </div>
      </Section>

      {/* Dispute Guidelines */}
      <Section title="DISPUTE GUIDELINES">
        <div className="space-y-3 text-sm text-zinc-300">
          <p>
            <strong>• Time Limit:</strong> Disputes must be filed within 30 days of delivery or non-delivery.
          </p>
          <p>
            <strong>• Documentation:</strong> Provide clear evidence (photos, messages, tracking).
          </p>
          <p>
            <strong>• Mediation:</strong> Jeeta4K team will contact both parties to reach resolution.
          </p>
          <p>
            <strong>• Appeals:</strong> Both buyer and seller can appeal the decision within 5 days.
          </p>
          <p>
            <strong>• Refunds:</strong> Refunds typically processed within 5-10 business days after resolution.
          </p>
        </div>
      </Section>
    </div>
  );
}
