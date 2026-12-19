// Standalone maintenance document. It does not render the app layout,
// hydrate React, advertise WebMCP tools, or load any legacy page assets.
const message = 'Website temporarily unavailable during development.'

export const maintenanceHtml = `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#080808">
  <meta name="description" content="Booth Marketing's website is currently undergoing development.">
  <title>Website Under Development | Booth Marketing</title>
  <link rel="icon" href="/booth-marketing-logo.png" type="image/png">
  <style>
    :root { color-scheme: dark; --canvas:#080808; --surface:#101010; --text:#f3f3f3; --muted:#a6a6a6; --line:#262626; --red:#d92f3c; --accent:#eb5360; }
    * { box-sizing: border-box; }
    html { min-height:100%; background:var(--canvas); }
    body { margin:0; min-height:100vh; min-height:100svh; display:grid; grid-template-rows:auto 1fr auto; color:var(--text); font-family:Inter,Geist,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; -webkit-text-size-adjust:100%; background:radial-gradient(ellipse at 45% 45%,rgba(217,47,60,.065),transparent 57%),var(--canvas); }
    .container { width:100%; max-width:1200px; margin-inline:auto; padding-inline:clamp(20px,4vw,40px); padding-left:max(clamp(20px,4vw,40px),env(safe-area-inset-left)); padding-right:max(clamp(20px,4vw,40px),env(safe-area-inset-right)); }
    header { border-bottom:1px solid var(--line); background:rgba(16,16,16,.72); }
    header .container { min-height:76px; padding-top:env(safe-area-inset-top); display:flex; align-items:center; }
    .brand { position:relative; width:156px; height:64px; overflow:hidden; }
    .brand img { display:block; position:absolute; width:168px; height:168px; left:-14px; top:50%; transform:translateY(-46%); }
    main { display:flex; align-items:center; padding-block:clamp(24px,5vh,64px); }
    .content { max-width:960px; }
    .status { display:flex; align-items:center; gap:10px; margin:0 0 clamp(18px,3vh,28px); color:var(--muted); font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace; font-size:11px; line-height:1.5; letter-spacing:.12em; text-transform:uppercase; }
    .status::before { content:""; width:7px; height:7px; flex:none; border-radius:50%; background:var(--red); box-shadow:0 0 12px rgba(217,47,60,.38); }
    h1 { margin:0; font-size:clamp(2.3rem,6.3vw,5.5rem); font-weight:400; letter-spacing:-.052em; line-height:1.02; }
    h1 span { display:block; color:var(--accent); }
    .copy { margin-top:clamp(22px,4vh,38px); padding-top:clamp(18px,3vh,28px); border-top:1px solid var(--line); max-width:690px; }
    .lead { margin:0; font-size:clamp(1.02rem,2vw,1.3rem); font-weight:400; line-height:1.45; letter-spacing:-.02em; }
    .description { max-width:600px; margin:12px 0 0; color:var(--muted); font-size:clamp(.94rem,1.6vw,1.06rem); line-height:1.65; }
    footer { border-top:1px solid var(--line); }
    footer .container { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 18px; min-height:58px; padding-block:14px; padding-bottom:calc(14px + env(safe-area-inset-bottom)); color:#999; font-size:12px; line-height:1.5; }
    @media(max-width:600px) {
      header .container { min-height:68px; }
      .brand { width:138px; height:56px; }
      .brand img { width:146px; height:146px; left:-12px; }
      .status { font-size:10px; letter-spacing:.10em; }
      main { padding-block:32px; }
      h1 { font-size:clamp(2.25rem,10vw,3.75rem); }
      footer .container { font-size:11px; }
    }
    @media(max-height:540px) {
      header .container { min-height:58px; }
      .brand { height:54px; }
      main { padding-block:22px; }
      h1 { font-size:clamp(2rem,5.5vw,4rem); }
      .status { margin-bottom:14px; }
      .copy { margin-top:18px; padding-top:16px; }
      .description { margin-top:8px; }
      footer .container { min-height:44px; padding-block:10px; padding-bottom:calc(10px + env(safe-area-inset-bottom)); }
    }
    @media(prefers-contrast:more) { :root { --muted:#dedede; --line:#888; --accent:#ff7e88; } }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="brand"><img src="/booth-marketing-logo.png" alt="Booth Marketing" width="500" height="500" fetchpriority="high" decoding="async"></div>
    </div>
  </header>
  <main class="container" aria-labelledby="maintenance-heading">
    <section class="content">
      <p class="status">Website under development</p>
      <h1 id="maintenance-heading">Something better is <span>in the works.</span></h1>
      <div class="copy">
        <p class="lead">Our website is going through development.</p>
        <p class="description">We are refining the Booth Marketing experience. The website is temporarily unavailable while we make improvements. Thank you for your patience.</p>
      </div>
    </section>
  </main>
  <footer>
    <div class="container">
      <span>© ${new Date().getUTCFullYear()} Booth Marketing</span>
      <span>Access temporarily restricted</span>
    </div>
  </footer>
</body>
</html>`

const headers = {
  'Cache-Control': 'no-store, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Vercel-CDN-Cache-Control': 'no-store',
  'Retry-After': '3600',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
}

// Null means the one allowed asset can be served. All other requests stop
// here, before a page, API, server action, or legacy asset can be executed.
export function maintenanceResponse(method: string, pathname: string): Response | null {
  const readable = method === 'GET' || method === 'HEAD'

  if (readable && pathname === '/booth-marketing-logo.png') return null

  const isApi = pathname === '/api' || pathname.startsWith('/api/')
  const isInternal = pathname === '/_next' || pathname.startsWith('/_next/') ||
    pathname === '/.webmcp' || pathname.startsWith('/.webmcp/') ||
    pathname === '/robots.txt' || pathname === '/sitemap.xml' || pathname === '/llms.txt'

  const type = isApi ? 'application/json; charset=utf-8' :
    !readable || isInternal ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8'
  const body = isApi ? JSON.stringify({ error: message }) :
    !readable || isInternal ? message : maintenanceHtml

  return new Response(method === 'HEAD' ? null : body, {
    status: 503,
    headers: { ...headers, 'Content-Type': type },
  })
}
