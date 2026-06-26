import { NextRequest, NextResponse } from 'next/server';
import { authenticate } from '@/lib/auth-utils';

export async function GET(req: NextRequest) {
  try {
    const user = await authenticate(req);

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // TODO: Fetch user's videos from database
    // Mock response
    const videos = [
      {
        id: 'video_1',
        title: 'Amazing 4K Content',
        views: 12400,
        likes: 2340,
        comments: 450,
        duration: 420,
        resolution: '4k',
      },
      {
        id: 'video_2',
        title: 'Behind the Scenes',
        views: 5600,
        likes: 1200,
        comments: 180,
        duration: 240,
        resolution: '1080p',
      },
    ];

    return NextResponse.json(videos, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch videos' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await authenticate(req);

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { title, description, videoUrl, resolution } = body;

    if (!title || !videoUrl) {
      return NextResponse.json(
        { error: 'Title and video URL are required' },
        { status: 400 }
      );
    }

    // TODO: Save video to database and storage

    const newVideo = {
      id: 'video_' + Date.now(),
      userId: user.id,
      title,
      description,
      videoUrl,
      resolution: resolution || '1080p',
      views: 0,
      likes: 0,
      comments: 0,
      createdAt: new Date(),
    };

    return NextResponse.json(
      {
        message: 'Video uploaded successfully',
        video: newVideo,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to upload video' },
      { status: 500 }
    );
  }
}
