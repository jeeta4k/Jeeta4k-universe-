import { authenticate } from '@/lib/auth-utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const user = await authenticate(req);

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // TODO: Fetch full user details from database

    // Mock user response
    const userDetails = {
      id: user.id,
      username: user.username,
      email: user.email,
      verified: user.verified,
      isPremium: user.isPremium,
      premiumTier: 'pro',
      walletBalance: 2450.50,
      followers: 4200,
      following: 320,
      profileImage: '/placeholder-avatar.png',
      bio: 'Creator on Jeeta4K Universe',
    };

    return NextResponse.json(userDetails, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch user' },
      { status: 500 }
    );
  }
}
