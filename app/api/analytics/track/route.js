import { logEvent } from '../../../../lib/db-utils';

export async function POST(req) {
  try {
    const body = await req.json();
    logEvent({ event: body.event || 'unknown', payload: body });
    return new Response(JSON.stringify({ ok: true }), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
