import { getSubscribersForCreator } from '../../../../lib/db-utils';

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const creatorId = url.searchParams.get('creatorId');
    if (!creatorId) {
      return new Response(JSON.stringify({ error: 'creatorId required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    const subs = getSubscribersForCreator(creatorId);
    return new Response(JSON.stringify(subs), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
