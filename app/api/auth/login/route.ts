import { verifyPassword, generateToken } from '@/lib/auth-utils';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // TODO: Fetch user from database by email
    // TODO: Verify password hash

    // Mock login - in production, fetch from database
    const mockUser = {
      id: 'user_123',
      username: 'creator',
      email,
      verified: true,
      isPremium: true,
      walletBalance: 2450.50,
      followers: 4200,
      following: 320,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Generate token
    const token = generateToken(mockUser);

    return NextResponse.json(
      {
        message: 'Login successful',
        user: {
          id: mockUser.id,
          username: mockUser.username,
          email: mockUser.email,
          verified: mockUser.verified,
          isPremium: mockUser.isPremium,
          walletBalance: mockUser.walletBalance,
          followers: mockUser.followers,
          following: mockUser.following,
        },
        token,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Login failed' },
      { status: 500 }
    );
  }
}
