import { addReport } from '../../../../lib/db-utils';

export async function POST(req) {
  try {
    const body = await req.json();
    addReport({ videoId: body.videoId, reason: body.reason, details: body.details || '' });
    return new Response(JSON.stringify({ ok: true }), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
