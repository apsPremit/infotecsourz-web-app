import { NextResponse } from 'next/server';

// Used by Docker healthchecks and the blue/green deploy script.
export const dynamic = 'force-dynamic';

export function GET() {
  return NextResponse.json({ status: 'ok' });
}
