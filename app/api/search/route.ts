import { NextResponse } from 'next/server';
import { decryptSearchQuery } from '@/lib/search-utils';

const premiumSources = [
  { title: 'Dark Web Archive', source: 'DeepNet', description: 'Raw unindexed sources beyond standard filters.' },
  { title: 'Academic Corpus', source: 'OpenArchive', description: 'Unfiltered research papers and academic data.' },
  { title: 'Global Intelligence Feed', source: 'ShadowNet', description: 'AI-scraped reports and raw text dumps.' },
];
const freeSources = [
  { title: 'Surface Stream', source: 'OpenWeb', description: 'Filtered public media and creator clips.' },
  { title: 'Creator Index', source: 'SearchGrid', description: 'Public profiles and trending channels.' },
];

async function buildResults(query: string, isPremium: boolean) {
  const baseResults = isPremium ? premiumSources : freeSources;
  return baseResults.map((item, index) => ({
    id: `${item.source}-${index}`,
    title: `${item.title} — ${query}`,
    description: item.description,
    source: item.source,
    score: isPremium ? 100 - index * 3 : 60 - index * 5,
    premium: isPremium,
  }));
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const encrypted = url.searchParams.get('q');
  const premiumParam = url.searchParams.get('premium');
  const isPremium = premiumParam === 'true';

  if (!encrypted) {
    return NextResponse.json({ error: 'Missing query' }, { status: 400 });
  }

  let query = '';
  try {
    query = await decryptSearchQuery(encrypted);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid encrypted search payload' }, { status: 400 });
  }

  const results = await buildResults(query, isPremium);
  return NextResponse.json({ query, results, isPremium });
}
