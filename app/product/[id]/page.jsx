'use client';

import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const REVIEWS = [
  {
    id: 1,
    author: '@CreatorLife',
    rating: 5,
    text: 'Excellent lens! Crystal clear images. Shipped fast and well packaged.',
    date: '2 days ago',
    verified: true,
  },
  {
    id: 2,
    author: '@TechReviewer',
    rating: 4,
    text: 'Great quality but took longer to arrive than expected.',
    date: '1 week ago',
    verified: true,
  },
  {
    id: 3,
    author: '@ProductHunter',
    rating: 5,
    text: 'Exactly what I needed. Perfect condition. Highly recommend!',
    date: '2 weeks ago',
    verified: true,
  },
];

export default function ProductPage() {
  return (
    <div className="space-y-8 px-6 py-8">
      {/* Product Hero */}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-12">
          <span className="text-9xl">📷</span>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Electronics • Photography</p>
            <h1 className="mt-2 text-4xl font-black text-white">Vintage Camera Lens</h1>
            <p className="mt-2 text-sm text-zinc-400">Professional Grade • Collector Item</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-5xl font-black text-[#c41e3a]">$245.00</p>
            <p className="mt-2 text-sm text-zinc-400">Free shipping on orders over $50</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐ 4.8</span>
            <span className="text-sm text-zinc-400">(342 reviews)</span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="mb-3 font-semibold text-white">Sold by @CreatorStudio</p>
            <p className="text-sm text-zinc-400">Professional seller • 99.8% positive feedback</p>
            <button className="mt-3 text-sm text-[#c41e3a] hover:underline">Visit Store</button>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <input type="number" min="1" defaultValue="1" className="w-20 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white" />
              <button className="flex-1 rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] py-2 font-bold text-white">
                Add to Cart
              </button>
            </div>
            <button className="w-full rounded-lg border border-white/10 bg-white/5 py-2 font-semibold text-white transition hover:bg-white/10">
              Save for Later
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="mb-3 font-semibold text-white">Protected by Escrow</p>
            <p className="text-xs text-zinc-400">Payment held securely until you confirm receipt. 30-day return guarantee.</p>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <Section title="PRODUCT DETAILS">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { label: 'Condition', value: 'Excellent' },
            { label: 'Year', value: '1985' },
            { label: 'Brand', value: 'Canon' },
            { label: 'Model', value: 'FD 50mm f/1.4' },
            { label: 'Focal Length', value: '50mm' },
            { label: 'Aperture', value: 'f/1.4 - f/22' },
          ].map((detail) => (
            <div key={detail.label} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">{detail.label}</p>
              <p className="mt-2 font-semibold text-white">{detail.value}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Description */}
      <Section title="DESCRIPTION">
        <p className="leading-relaxed text-zinc-300">
          Rare vintage Canon FD mount lens in excellent condition. This professional-grade 50mm f/1.4 lens is perfect for portrait and general photography. Recently serviced and fully functional. Includes original lens caps and protective case. Ideal for collectors or photographers interested in vintage optics.
        </p>
      </Section>

      {/* Reviews */}
      <Section title="CUSTOMER REVIEWS" description={`${REVIEWS.length} verified purchases`}>
        <div className="mb-6 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-3">
              <span className="w-12 text-sm text-white">{star} ⭐</span>
              <div className="flex-1 h-2 rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-[#c41e3a]"></div>
              </div>
              <span className="w-12 text-right text-xs text-zinc-500">75%</span>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {REVIEWS.map((review) => (
            <div key={review.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{review.author}</p>
                  <p className="text-xs text-zinc-400">{review.date}</p>
                </div>
                {review.verified && <span className="text-xs font-semibold text-green-400">✓ Verified Purchase</span>}
              </div>
              <div className="mb-2 flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <p className="text-sm text-zinc-300">{review.text}</p>
            </div>
          ))}
        </div>

        <button className="mt-6 rounded-lg border border-white/10 bg-white/5 px-6 py-2 font-semibold text-white transition hover:bg-white/10">
          Write a Review
        </button>
      </Section>

      {/* Related Products */}
      <Section title="RELATED PRODUCTS">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { name: 'UV Filter Kit', price: '$34.99', image: '🛡️' },
            { name: 'Lens Cleaning Set', price: '$12.50', image: '🧹' },
            { name: 'Camera Strap', price: '$28.00', image: '📸' },
            { name: 'Carrying Case', price: '$67.99', image: '🎒' },
          ].map((product) => (
            <div key={product.name} className="neon-card rounded-lg p-4 cursor-pointer hover:border-white/20">
              <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-white/5 text-4xl">{product.image}</div>
              <p className="font-semibold text-white">{product.name}</p>
              <p className="mt-2 font-bold text-[#c41e3a]">{product.price}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
