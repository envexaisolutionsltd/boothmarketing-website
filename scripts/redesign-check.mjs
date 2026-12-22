import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read=(name)=>readFileSync(new URL('../'+name,import.meta.url),'utf8')
const flag=JSON.parse(read('lib/maintenance-config.json'))
assert.equal(typeof flag.enabled,'boolean','Maintenance must be explicitly configured')
const configs=[
 {name:'production',env:'production',branch:'main',expected:'false'},
 {name:'production on candidate branch',env:'production',branch:'redesign/booth-infrastructure',expected:'false'},
 {name:'unrelated preview',env:'preview',branch:'alpha',expected:'false'},
 {name:'design preview',env:'preview',branch:'redesign/booth-infrastructure',expected:'true'},
 {name:'buyer-focused preview',env:'preview',branch:'content/buyer-focused-messaging',expected:'true'},
 {name:'buyer-focused production',env:'production',branch:'content/buyer-focused-messaging',expected:'false'}
]
for(const {name,env,branch,expected} of configs){
 process.env.VERCEL_ENV=env
 process.env.VERCEL_GIT_COMMIT_REF=branch
 const {default:cfg}=await import('../next.config.mjs?mode='+encodeURIComponent(name))
 assert.equal(cfg.env.NEXT_PUBLIC_BOOTH_PREVIEW,expected,name)
 const redirects=await cfg.redirects()
 if(expected==='false' && flag.enabled)assert.deepEqual(redirects,[],name+' must not redirect outside maintenance')
 else {
  assert.ok(redirects.some(rule=>rule.source==='/website-audit' && rule.destination==='/automation-audit'),name+' must preserve the legacy audit redirect')
  assert.ok(!redirects.some(rule=>rule.source==='/work'),name+' concept portfolio must remain reachable')
 }
}
const middleware=read('middleware.ts')
assert.ok(middleware.includes("host.endsWith('.vercel.app')"))
assert.ok(middleware.includes('maintenance.enabled || previewEnabled'),'Preview builds must fail closed on non-preview hosts')
assert.ok(middleware.includes("pathname.startsWith('/api/')"))
assert.ok(middleware.includes("pathname.startsWith('/admin/')"))
assert.ok(middleware.includes("'noindex, nofollow, noarchive'"))
for(const p of ['app/automation-audit/page.tsx','app/book/page.tsx'])assert.ok(read(p).includes('if(preview)'),p+' must simulate submissions')
for(const p of ['app/page.tsx','app/what-we-automate/page.tsx','app/prototypes/page.tsx','app/how-it-works/page.tsx','app/about/page.tsx','app/work/page.tsx','app/faq/page.tsx']){
 const s=read(p);assert.ok(s.includes('SiteHeader')&&s.includes('SiteFooter')&&s.includes('id="main-content"'),p+' must use shared navigation')
}
assert.ok(read('components/WorkflowDemo.tsx').includes('Simulation complete. No data sent.'))
assert.ok(read('components/StudioSections.tsx').includes('independent concept'))
const buyerFacing=['app/page.tsx','app/what-we-automate/page.tsx','app/prototypes/page.tsx','app/how-it-works/page.tsx','app/about/page.tsx','app/work/page.tsx','app/faq/page.tsx','components/BuyerStory.tsx','lib/buyer-messaging.ts','lib/public-company.ts']
for(const path of buyerFacing)assert.ok(!/fictional customer avatar|fictional business owner/i.test(read(path)),path+' must not publish a persona identity')
assert.ok(read('lib/buyer-messaging.ts').includes('How much does this cost?'))
assert.ok(read('lib/buyer-messaging.ts').includes('What happens if the AI gets something wrong?'))
console.log('Redesign checks passed: production gate, preview isolation, shared navigation and demo contracts.')
