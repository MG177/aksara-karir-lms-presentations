import { NextRequest, NextResponse } from 'next/server';

/**
 * Proxies the demo video from R2 to avoid CORS. Supports Range requests for seeking.
 */
export async function GET(request: NextRequest) {
  const videoUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_MP4_URL;
  if (!videoUrl) {
    return NextResponse.json({ error: 'Demo video not configured' }, { status: 404 });
  }

  const range = request.headers.get('range');
  const headers: Record<string, string> = {
    'Accept': 'video/mp4,*/*',
  };
  if (range) headers['Range'] = range;

  const res = await fetch(videoUrl, {
    headers,
    cache: 'no-store',
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: `Upstream error: ${res.status}` },
      { status: res.status }
    );
  }

  const responseHeaders = new Headers();
  responseHeaders.set('Content-Type', 'video/mp4');
  responseHeaders.set('Accept-Ranges', 'bytes');
  if (res.headers.get('Content-Length')) {
    responseHeaders.set('Content-Length', res.headers.get('Content-Length')!);
  }
  if (res.headers.get('Content-Range')) {
    responseHeaders.set('Content-Range', res.headers.get('Content-Range')!);
  }
  // Cache for 1 hour (video doesn't change often)
  responseHeaders.set('Cache-Control', 'public, max-age=3600');

  return new NextResponse(res.body, {
    status: res.status,
    headers: responseHeaders,
  });
}
