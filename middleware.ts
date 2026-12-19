import { NextRequest, NextResponse } from 'next/server'

// Temporary site-wide maintenance gate. Remove this middleware to restore the
// existing site. It runs before page rendering and API route handlers.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Keep the maintenance document and its existing brand image accessible.
  if (pathname === '/maintenance' || pathname === '/booth-marketing-logo.png' || pathname === '/favicon.ico') {
    const response = NextResponse.next()
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
    response.headers.set('Cache-Control', 'no-store, max-age=0')
    return response
  }

  // Internal Next.js resources must load to render the maintenance page.
  if (pathname.startsWith('/_next/')) return NextResponse.next()

  // Do not route unsafe methods to the holding page; block submissions, admin
  // actions, APIs and other non-GET operations before reaching handlers.
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new NextResponse(null, {
      status: 503,
      headers: {
        'Retry-After': '86400',
        'Cache-Control': 'no-store, max-age=0',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
      },
    })
  }

  // Return the holding screen for every user-facing path, including deep links,
  // /admin and /api, without exposing the old page or API handler.
  const destination = request.nextUrl.clone()
  destination.pathname = '/maintenance'
  destination.search = ''
  const response = NextResponse.rewrite(destination, { status: 503 })
  response.headers.set('Cache-Control', 'no-store, max-age=0')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
  response.headers.set('Retry-After', '86400')
  return response
}

export const config = {
  matcher: '/:path*',
}
