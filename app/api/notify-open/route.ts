import { notifyDeveloper } from '@/lib/notify-developer';
import { NextResponse } from 'next/server';

/**
 * GET: fire-and-forget "user opened the site" notification to developer via WAHA.
 * Called once per session from the client.
 */
export async function GET() {
  const msg = `Someone access the proposal website — ${new Date().toISOString()}`;
  await notifyDeveloper(msg);
  return new NextResponse(null, { status: 204 });
}
