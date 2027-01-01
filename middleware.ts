import { NextRequest, NextResponse } from 'next/server'
import maintenance from './lib/maintenance-config.json'
import { maintenanceResponse } from './lib/maintenance'

const encoder = new TextEncoder()
const ALPHA_PAGE = '/alpha-preview'

async function validSession(token: string | undefined, secret: string | undefined) {
  if (!token || !secret) return false
  const parts = token.split('.')
  if (parts.length !== 3 || parts[0] !== 'authenticated') return false

  const expiresAt = Number(parts[1])
  if (!Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) return false

  const payload = `${parts[0]}.${parts[1]}`
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  )

  const signature = new Uint8Array(parts[2].match(/.{1,2}/g)?.map((byte) => parseInt(byte, 16)) || [])
  if (signature.length !== 32) return false
  return crypto.subtle.verify('HMAC', key, signature, encoder.encode(payload))
}

export async function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl

  const previewEnabled = process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true'
  const host = hostname.toLowerCase()
  const previewHost = host.endsWith('.vercel.app') || (process.env.NODE_ENV === 'development' && (host === 'localhost' || host === '127.0.0.1'))
  if (previewEnabled && previewHost) {
    const headers = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'no-store' }
    // The design preview must never reach production-backed application APIs or admin routes.
    if (pathname === '/api' || pathname.startsWith('/api/') || pathname === '/admin' || pathname.startsWith('/admin/') || !['GET','HEAD'].includes(request.method)) {
      return NextResponse.json({ error: 'Not available in the design preview. No data was submitted.' }, { status: 403, headers })
    }
    const publicPages = new Set(['/', '/websites', '/what-we-automate', '/prototypes', '/how-it-works', '/about', '/work', '/work/northstead-commercial-risk', '/work/graft-haus-gym', '/work/purple-door-leeds', '/automation-audit', '/book', '/faq', '/privacy', '/terms', '/robots.txt', '/sitemap.xml', '/booth-marketing-logo.png', '/growth-social.png', '/booth-marketing-mark.svg'])
    const publicAsset = pathname.startsWith('/_next/static/') || ['/work/northstead.png','/work/graft-haus.png','/work/purple-door.png'].includes(pathname)
    if (!publicPages.has(pathname) && !publicAsset) return new NextResponse('Not available in the design preview.', { status: 404, headers })
    const response = NextResponse.next()
    Object.entries(headers).forEach(([key,value]) => response.headers.set(key,value))
    return response
  }

  // Gate maintenance requests and keep a design preview closed on non-preview hosts.
  if (maintenance.enabled || previewEnabled) {
    const response = maintenanceResponse(request.method, pathname)
    return response ?? NextResponse.next()
  }

  // Restore the original static resource handling when maintenance ends.
  if (pathname.startsWith('/_next/static/') || pathname.startsWith('/_next/image')) {
    return NextResponse.next()
  }

  const isAlpha = hostname.toLowerCase() === 'alpha.boothmarketing.co.uk'

  if (isAlpha && request.method === 'POST' && (pathname === '/api/leads' || pathname === '/api/bookings')) {
    return NextResponse.json({ error: 'Submissions are disabled on the alpha staging site.' }, { status: 403, headers: { 'X-Robots-Tag': 'noindex, nofollow' } })
  }

  if (!isAlpha && pathname === ALPHA_PAGE) {
    return new NextResponse('Not found', { status: 404 })
  }

  if (!pathname.startsWith('/admin') || pathname.startsWith('/admin/login')) {
    const response = NextResponse.next()
    if (isAlpha) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  const token = request.cookies.get('booth_admin_session')?.value
  const authenticated = await validSession(token, process.env.ADMIN_PASSWORD)

  if (!authenticated) {
    const response = NextResponse.redirect(new URL('/admin/login', request.url))
    response.cookies.delete('booth_admin_session')
    if (isAlpha) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  const response = NextResponse.next()
  if (isAlpha) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

export const config = {
  matcher: '/:path*',
}
