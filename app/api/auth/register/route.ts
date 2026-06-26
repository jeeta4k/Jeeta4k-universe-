import { hashPassword, generateToken } from '@/lib/auth-utils';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, email, password, confirmPassword } = body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // TODO: Check if user already exists in database
    // TODO: Create user in database with hashed password

    const hashedPassword = await hashPassword(password);

    // Mock user creation
    const newUser = {
      id: 'user_' + Date.now(),
      username,
      email,
      password: hashedPassword,
      verified: false,
      isPremium: false,
      walletBalance: 0,
      followers: 0,
      following: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Generate token
    const token = generateToken(newUser);

    return NextResponse.json(
      {
        message: 'User registered successfully',
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          verified: newUser.verified,
          isPremium: newUser.isPremium,
        },
        token,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}
