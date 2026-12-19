import assert from 'node:assert/strict'
import { maintenanceResponse, maintenanceHtml } from '../lib/maintenance.ts'

const pagePaths = ['/', '/maintenance', '/about', '/book', '/admin', '/admin/login', '/what-we-automate', '/work', '/alpha-preview', '/not-a-real-page']
for (const path of pagePaths) {
  const res = maintenanceResponse('GET', path)
  assert.equal(res.status, 503, path)
  assert.match(res.headers.get('content-type'), /text\/html/)
  assert.equal(res.headers.get('retry-after'), '3600')
  assert.match(res.headers.get('cache-control'), /no-store/)
  assert.equal(await res.text(), maintenanceHtml)
  const head = maintenanceResponse('HEAD', path)
  assert.equal(head.status, 503)
  assert.equal(await head.text(), '')
}
for (const path of ['/api', '/api/bookings', '/api/leads', '/api/admin/login']) {
  for (const method of ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS']) {
    const res = maintenanceResponse(method, path)
    assert.equal(res.status, 503, method + ' ' + path)
    assert.match(res.headers.get('content-type'), /application\/json/)
    assert.equal(typeof (await res.json()).error, 'string')
  }
}
for (const path of ['/_next/static/chunks/example.js', '/_next/data/old/about.json', '/_next/image', '/.webmcp/bridge.js', '/robots.txt', '/sitemap.xml', '/llms.txt', '/work/example.png']) {
  assert.equal(maintenanceResponse('GET', path).status, 503, path)
}
assert.equal(maintenanceResponse('GET', '/booth-marketing-logo.png'), null)
assert.equal(maintenanceResponse('HEAD', '/booth-marketing-logo.png'), null)
assert.equal(maintenanceResponse('POST', '/booth-marketing-logo.png').status, 503)
assert.equal(maintenanceResponse('POST', '/maintenance').status, 503)
assert(!/<script\b/i.test(maintenanceHtml), 'No client scripts')
assert(!/<a\b|<form\b|<button\b/i.test(maintenanceHtml), 'No navigable controls')
assert(maintenanceHtml.includes('src="/booth-marketing-logo.png"'))
assert(maintenanceHtml.includes('width=device-width'))
console.log('Maintenance checks passed: HTML, route restrictions, API methods, HEAD, headers, logo, no client scripts or navigation.')
