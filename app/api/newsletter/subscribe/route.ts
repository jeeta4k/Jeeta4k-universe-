import { NextResponse } from 'next/server';

interface NewsletterSubscriber {
  email: string;
  name?: string;
  source: string;
  timestamp: string;
  verified: boolean;
}

// In-memory store (replace with database in production)
const subscribers: NewsletterSubscriber[] = [];

export async function POST(request: Request) {
  try {
    const { email, name, source } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const existing = subscribers.find((s) => s.email === email);
    if (existing) {
      return NextResponse.json({ error: 'Already subscribed' }, { status: 409 });
    }

    const subscriber: NewsletterSubscriber = {
      email,
      name: name || 'Subscriber',
      source: source || 'unknown',
      timestamp: new Date().toISOString(),
      verified: false,
    };

    subscribers.push(subscriber);

    // TODO: Send verification email via SendGrid/Mailgun
    console.log(`[Newsletter] New subscriber: ${email} from ${source}`);

    return NextResponse.json({
      success: true,
      message: 'Subscribed! Check your email to verify.',
      subscriber,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Subscription failed' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    total_subscribers: subscribers.length,
    verified: subscribers.filter((s) => s.verified).length,
    by_source: {
      tiktok: subscribers.filter((s) => s.source === 'tiktok').length,
      instagram: subscribers.filter((s) => s.source === 'instagram').length,
      kick: subscribers.filter((s) => s.source === 'kick').length,
      direct: subscribers.filter((s) => s.source === 'direct').length,
    },
    recent: subscribers.slice(-10),
  });
}
