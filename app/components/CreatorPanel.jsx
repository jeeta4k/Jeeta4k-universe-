"use client";
import { useState } from 'react';

export default function CreatorPanel({ creatorId = 'unknown-creator' }) {
  const [amount, setAmount] = useState('5.00');
  const [status, setStatus] = useState('idle');

  const sendTip = async () => {
    setStatus('sending');
    try {
      const res = await fetch('/api/creator/tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ creatorId, amount: parseFloat(amount), currency: 'usd' }),
      });
      if (!res.ok) throw new Error('tip failed');
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const subscribe = async () => {
    setStatus('subscribing');
    try {
      const priceId = process.env.NEXT_PUBLIC_CREATOR_SUB_PRICE_ID || process.env.STRIPE_PRICE_ID_CREATOR || 'price_creator_placeholder';
      const res = await fetch('/api/payments/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else if (data.sessionId) {
        window.location.href = `/creator-hub?session_id=${data.sessionId}`;
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 max-w-md">
      <h3 className="text-2xl font-bold mb-3">4k Creator Hub</h3>
      <p className="text-zinc-400 mb-4">Support this creator directly or join their subscriber program.</p>

      <div className="mb-4">
        <label className="text-sm text-zinc-300">Tip amount (USD)</label>
        <div className="flex gap-2 mt-2">
          <input value={amount} onChange={(e) => setAmount(e.target.value)} className="flex-1 rounded px-3 py-2 bg-zinc-800 text-white" />
          <button onClick={sendTip} className="rounded bg-purple-600 px-4 py-2 text-white">Tip</button>
        </div>
        <div className="text-sm text-zinc-400 mt-2">Status: {status}</div>
      </div>

      <div className="mt-4">
        <button onClick={subscribe} className="w-full rounded bg-purple-700 px-4 py-3 text-white font-semibold">Subscribe / Join Creator Hub</button>
      </div>
    </div>
  );
}
