'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { MainLayout } from '@/components/MainLayout';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  source: string;
  score: number;
  premium: boolean;
  type: 'video' | 'creator' | 'music';
  creator?: string;
  views?: string;
  followers?: string;
  verified?: boolean;
  icon: string;
  artist?: string;
  plays?: string;
}

interface SearchResponse {
  query: string;
  results: SearchResult[];
  isPremium: boolean;
}

export default function SearchResultsClient() {
  const searchParams = useSearchParams();
  const encrypted = searchParams.get('q') || '';
  const premiumParam = searchParams.get('premium') || 'false';
  const isPremium = premiumParam === 'true';

  const [results, setResults] = useState<SearchResult[]>([]);
  const [query, setQuery] = useState('Encrypted search');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!encrypted) return;

    setLoading(true);
    setError('');

    fetch(`/api/search?q=${encodeURIComponent(encrypted)}&premium=${isPremium}`)
      .then((res) => res.json())
      .then((data: SearchResponse) => {
        if ('error' in data) {
          setError(data.error as string);
          setResults([]);
          return;
        }

        setResults(data.results);
        setQuery(data.query || 'Encrypted search');
      })
      .catch((err) => {
        setError('Encrypted search service unavailable');
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [encrypted, isPremium]);

  return (
    <MainLayout activeWorld="forbidden-engine">
      <div className="min-h-screen forbidden-bg pt-8 pb-16">
        <div className="px-6 py-12 border-b border-forbidden-purple/30">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-forbidden-crimson to-forbidden-glow mb-4">
              Search Results for &quot;{query}&quot;
            </h1>
            <p className="text-gray-400">
              {loading ? 'Decrypting and rendering secure search...' : `${results.length} results found`}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-12">
          {error ? (
            <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-red-200">
              <p className="font-semibold">Encrypted search error</p>
              <p className="mt-2 text-sm">{error}</p>
            </div>
          ) : loading ? (
            <div className="rounded-3xl border border-purple-500/20 bg-black/70 p-8 text-purple-200">Loading secure search results...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((result) => (
                <div
                  key={result.id}
                  className="p-6 rounded-lg border border-forbidden-purple/30 hover:border-forbidden-crimson transition-all group cursor-pointer bg-black/40"
                >
                  <div className="text-4xl mb-4">{result.icon}</div>
                  <h3 className="font-bold text-white mb-2">{result.title}</h3>
                  <p className="text-sm text-gray-400 mb-4">{result.description}</p>
                  <div className="text-xs uppercase tracking-[0.35em] text-purple-300 mb-2">
                    SOURCE: {result.source}
                  </div>
                  <div className="text-xs text-zinc-500">Rank: {result.score}</div>
                  {result.premium && (
                    <div className="mt-4 inline-block rounded-full bg-amber-500/15 px-3 py-1 text-[11px] uppercase tracking-[0.35em] text-amber-200">
                      Premium Access
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
