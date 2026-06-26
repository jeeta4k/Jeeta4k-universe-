import { NextResponse } from 'next/server';

interface ReferralTracker {
  source: string;
  ref_code: string;
  timestamp: string;
  ip: string;
  user_agent: string;
}

// In-memory store (replace with database in production)
const referrals: ReferralTracker[] = [];

export async function POST(request: Request) {
  try {
    const { source, ref_code } = await request.json();
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const user_agent = request.headers.get('user-agent') || '';

    const referral: ReferralTracker = {
      source,
      ref_code,
      timestamp: new Date().toISOString(),
      ip,
      user_agent,
    };

    referrals.push(referral);

    return NextResponse.json({
      success: true,
      message: 'Referral tracked',
      referral,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to track referral' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ref_code = searchParams.get('code');

  if (!ref_code) {
    return NextResponse.json(
      {
        total_referrals: referrals.length,
        by_source: {
          tiktok: referrals.filter((r) => r.source === 'tiktok').length,
          instagram: referrals.filter((r) => r.source === 'instagram').length,
          kick: referrals.filter((r) => r.source === 'kick').length,
          youtube: referrals.filter((r) => r.source === 'youtube').length,
          other: referrals.filter((r) => !['tiktok', 'instagram', 'kick', 'youtube'].includes(r.source)).length,
        },
      },
      { status: 200 }
    );
  }

  const filtered = referrals.filter((r) => r.ref_code === ref_code);
  return NextResponse.json({ code: ref_code, count: filtered.length, referrals: filtered });
}
