"use client";
import { useEffect, useState } from 'react';
import CreatorPanel from '../components/CreatorPanel';

export default function CreatorHubPage() {
  const [subs, setSubs] = useState([]);
  const [creatorId] = useState('demo-creator');

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/creator/subscribers?creatorId=${encodeURIComponent(creatorId)}`);
        if (!res.ok) return;
        const data = await res.json();
        setSubs(data);
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, [creatorId]);

  return (
    <main className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <CreatorPanel creatorId={creatorId} />

        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <h3 className="text-2xl font-bold mb-3">Subscribers</h3>
          <p className="text-zinc-400 mb-4">People who have subscribed to your Creator Hub (demo data).</p>
          <ul className="space-y-3">
            {subs.length === 0 && <li className="text-zinc-500">No subscribers yet.</li>}
            {subs.map((s) => (
              <li key={s.id} className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{s.subscriberId || 'anonymous'}</div>
                  <div className="text-sm text-zinc-400">{s.status} • {new Date(s.createdAt).toLocaleString()}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
