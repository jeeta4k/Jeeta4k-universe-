import { NextResponse } from 'next/server';
import QRCode from 'qrcode';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url') || 'https://jeeta4k.com';
  const size = parseInt(searchParams.get('size') || '300');
  const color = searchParams.get('color') || '#c41e3a';

  try {
    const qrImage = await QRCode.toDataURL(url, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      margin: 2,
      width: size,
      color: {
        dark: color,
        light: '#050712',
      },
    });

    return NextResponse.json({ qr: qrImage, url });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate QR code' }, { status: 500 });
  }
}
