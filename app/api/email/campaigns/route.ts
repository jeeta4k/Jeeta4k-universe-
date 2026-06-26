import { NextResponse } from 'next/server';

interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  body: string;
  sent_to: number;
  created_at: string;
  sent_at?: string;
  status: 'draft' | 'scheduled' | 'sent';
}

// In-memory store
const campaigns: EmailCampaign[] = [];
let campaignCounter = 0;

export async function POST(request: Request) {
  try {
    const { name, subject, body, recipients } = await request.json();

    if (!name || !subject || !body) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const campaign: EmailCampaign = {
      id: `camp-${++campaignCounter}`,
      name,
      subject,
      body,
      sent_to: recipients || 0,
      created_at: new Date().toISOString(),
      status: 'draft',
    };

    campaigns.push(campaign);

    // TODO: Integrate with SendGrid/Mailgun for actual sending
    console.log(`[Campaign] Created: ${name}`);

    return NextResponse.json({
      success: true,
      campaign,
      message: 'Campaign created. Ready to send.',
    });
  } catch (error) {
    return NextResponse.json({ error: 'Campaign creation failed' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    total_campaigns: campaigns.length,
    sent: campaigns.filter((c) => c.status === 'sent').length,
    drafts: campaigns.filter((c) => c.status === 'draft').length,
    campaigns: campaigns.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 20),
  });
}
