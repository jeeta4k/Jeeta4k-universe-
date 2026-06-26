import { addTip } from '../../../../lib/db-utils';

export async function POST(req) {
  try {
    const body = await req.json();
    const { creatorId, amount, currency = 'usd' } = body;
    addTip({ creatorId, amount, currency });
    return new Response(JSON.stringify({ ok: true }), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
