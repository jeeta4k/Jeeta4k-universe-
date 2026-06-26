'use client';

import { useState } from 'react';
import Section from '@/app/components/Section';
import Button from '@/app/components/Button';

const CART_ITEMS = [
  {
    id: 1,
    name: 'Vintage Camera Lens',
    seller: '@CreatorStudio',
    price: 245.0,
    quantity: 1,
    image: '📷',
  },
  {
    id: 2,
    name: 'Premium Microphone Pack',
    seller: '@ProAudio',
    price: 89.99,
    quantity: 2,
    image: '🎤',
  },
];

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [promoCode, setPromoCode] = useState('');

  const subtotal = CART_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const platformFee = subtotal * 0.025; // 2.5% platform fee
  const tax = (subtotal + platformFee) * 0.08; // 8% tax
  const total = subtotal + platformFee + tax;

  return (
    <div className="space-y-8 px-6 py-8">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">CHECKOUT</p>
        <h1 className="mt-2 text-3xl font-black text-white">Secure Payment</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <Section title="ORDER REVIEW">
            <div className="space-y-4">
              {CART_ITEMS.map((item) => (
                <div key={item.id} className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
                  <span className="text-4xl">{item.image}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-zinc-400">{item.seller}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-white">${(item.price * item.quantity).toFixed(2)}</p>
                    <p className="text-xs text-zinc-400">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Promo Code */}
          <Section title="APPLY PROMO CODE">
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter promo code"
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500 focus:outline-none"
              />
              <button className="rounded-lg border border-white/10 bg-white/5 px-6 py-2 font-semibold text-white transition hover:bg-white/10">
                Apply
              </button>
            </div>
          </Section>

          {/* Shipping */}
          <Section title="SHIPPING ADDRESS">
            <div className="space-y-3">
              <input type="text" placeholder="Full Name" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
              <input type="email" placeholder="Email" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
              <input type="text" placeholder="Street Address" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="City" className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
                <input type="text" placeholder="State" className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
              </div>
            </div>
          </Section>

          {/* Payment Method */}
          <Section title="PAYMENT METHOD">
            <div className="space-y-3">
              {[
                { id: 'card', label: 'Credit Card', icon: '💳' },
                { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                { id: 'crypto', label: 'Cryptocurrency', icon: '₿' },
              ].map((method) => (
                <label key={method.id} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 cursor-pointer hover:bg-white/10">
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-[#c41e3a]"
                  />
                  <span className="text-xl">{method.icon}</span>
                  <span className="font-semibold text-white">{method.label}</span>
                </label>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-4 space-y-3">
                <input type="text" placeholder="Card Number" className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="MM/YY" className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
                  <input type="text" placeholder="CVC" className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-zinc-500" />
                </div>
              </div>
            )}
          </Section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-zinc-400">Order Summary</p>

            <div className="space-y-3 border-b border-white/10 pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Platform Fee (2.5%)</span>
                <span className="text-white">${platformFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Tax (8%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between text-lg font-black">
              <span className="text-white">Total</span>
              <span className="text-[#c41e3a]">${total.toFixed(2)}</span>
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              By completing your purchase, you agree to our terms. Funds are held securely in escrow until delivery confirmation.
            </p>

            <button className="mt-6 w-full rounded-lg bg-gradient-to-r from-[#c41e3a] to-[#7c2ae8] py-3 font-bold text-white transition hover:shadow-[0_0_30px_rgba(196,30,58,0.4)]">
              Complete Purchase
            </button>

            <button className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 py-3 font-semibold text-white transition hover:bg-white/10">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
