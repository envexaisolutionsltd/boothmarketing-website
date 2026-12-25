import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { conversionEvents } from '@/lib/conversion-tracking'
import { clientIp, hasAllowedJsonSize, rateLimit, sameOrigin } from '@/lib/security'

export async function POST(request: Request) {
  const headers = { 'Cache-Control': 'no-store' }
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase()
  if (!['boothmarketing.co.uk', 'www.boothmarketing.co.uk'].includes(host)) return new NextResponse(null, { status: 204, headers })
  if (!sameOrigin(request) || !hasAllowedJsonSize(request, 512) || !request.headers.get('content-type')?.includes('application/json')) {
    return new NextResponse(null, { status: 400, headers })
  }
  if (!rateLimit('conversion:' + clientIp(request), 90, 60_000).ok) return new NextResponse(null, { status: 429, headers })
  let event: unknown
  try {
    const body = await request.text()
    if (body.length > 512) return new NextResponse(null, { status: 413, headers })
    event = JSON.parse(body)?.event
  } catch { return new NextResponse(null, { status: 400, headers }) }
  if (typeof event !== 'string' || !(conversionEvents as readonly string[]).includes(event)) {
    return new NextResponse(null, { status: 400, headers })
  }
  try {
    const sql = db()
    await sql`CREATE TABLE IF NOT EXISTS conversion_daily_counts (
      day DATE NOT NULL, event TEXT NOT NULL, count BIGINT NOT NULL DEFAULT 0,
      PRIMARY KEY (day, event)
    )`
    await sql`INSERT INTO conversion_daily_counts (day, event, count)
      VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date, ${event}, 1)
      ON CONFLICT (day, event) DO UPDATE SET count = conversion_daily_counts.count + 1`
    return new NextResponse(null, { status: 204, headers })
  } catch {
    // Analytics must never prevent a visitor from using the site.
    return new NextResponse(null, { status: 503, headers })
  }
}
