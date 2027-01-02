import { NextRequest, NextResponse } from 'next/server'
import maintenance from './lib/maintenance-config.json'
import { maintenanceResponse } from './lib/maintenance'

import { validSession } from './lib/admin-auth'

const ALPHA_PAGE = '/alpha-preview'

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
    const publicPages = new Set(['/', '/websites', '/what-we-automate', '/prototypes', '/how-it-works', '/about', '/agent-info', '/guides/what-to-automate-first', '/guides/website-not-generating-enquiries', '/work', '/work/northstead-commercial-risk', '/work/graft-haus-gym', '/work/purple-door-leeds', '/automation-audit', '/book', '/faq', '/privacy', '/terms', '/robots.txt', '/sitemap.xml', '/booth-marketing-logo.png', '/growth-social.png', '/booth-marketing-mark.svg'])
    const publicAsset = pathname.startsWith('/_next/static/') || ['/work/northstead.png','/work/graft-haus.png','/work/purple-door.png'].includes(pathname) || /^\/work\/(northstead|graft-haus|purple-door)-(720|1440)\.webp$/.test(pathname)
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

  if ((isAlpha || process.env.VERCEL_ENV === 'preview') && (pathname === '/api' || pathname.startsWith('/api/') || pathname === '/admin' || pathname.startsWith('/admin/') || !['GET','HEAD'].includes(request.method))) {
    return NextResponse.json({ error: 'Submissions are disabled on the alpha staging site.' }, { status: 403, headers: { 'X-Robots-Tag': 'noindex, nofollow' } })
  }

  if (!isAlpha && pathname === ALPHA_PAGE) {
    return new NextResponse('Not found', { status: 404 })
  }

  const adminApi = pathname === '/api/admin' || pathname.startsWith('/api/admin/')
  const adminPage = pathname === '/admin' || pathname.startsWith('/admin/')
  if ((!adminPage && !adminApi) || pathname === '/admin/login' || pathname === '/api/admin/login') {
    const response = NextResponse.next()
    if (isAlpha) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  const token = request.cookies.get('booth_admin_session')?.value
  const authenticated = await validSession(token, process.env.ADMIN_PASSWORD)

  if (!authenticated) {
    if (adminApi) return NextResponse.json({error:'Unauthorised'},{status:401,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}})
    const response = NextResponse.redirect(new URL('/admin/login', request.url))
    response.headers.set('Cache-Control','private, no-store')
    response.headers.set('X-Robots-Tag','noindex, nofollow')
    response.cookies.delete('booth_admin_session')
    if (isAlpha) response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  const response = NextResponse.next()
  response.headers.set('Cache-Control','no-store')
  response.headers.set('X-Robots-Tag','noindex, nofollow')
  return response
}

export const config = {
  matcher: '/:path*',
}
