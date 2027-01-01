// Run in an environment with Playwright and Chromium installed.
// QA_BASE_URL must point to a local or Vercel design preview, never production.
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { chromium } from 'playwright'
const base = process.env.QA_BASE_URL
if (!base) throw new Error('Set QA_BASE_URL to a design preview.')
const host=new URL(base).hostname
assert(['localhost','127.0.0.1'].includes(host)||host.endsWith('.vercel.app'),'Only a local or Vercel preview may be tested')
await fs.mkdir('qa-artifacts',{recursive:true})
const routes = ['/', '/websites', '/what-we-automate', '/work', '/work/graft-haus-gym', '/work/northstead-commercial-risk', '/work/purple-door-leeds', '/how-it-works', '/faq', '/automation-audit', '/book', '/agent-info', '/guides/what-to-automate-first', '/guides/website-not-generating-enquiries', '/privacy', '/terms']
const sizes = [[320,720],[360,800],[390,844],[430,932],[768,1024],[959,900],[960,900],[1023,900],[1024,900],[1440,900],[1920,1080]]
const browser = await chromium.launch({ headless:true })
try {
  for (const [width,height] of sizes) {
    const page = await browser.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600})
    const errors=[]
    page.on('pageerror', e=>errors.push(e.message))
    for (const route of routes) {
      const response=await page.goto(new URL(route,base).href,{waitUntil:'domcontentloaded'})
      assert(response?.ok(),`${width} ${route}: HTTP ${response?.status()}`)
      assert.match(response.headers()['x-robots-tag']??'',/noindex/i,'Must test isolated preview')
      await page.getByRole('heading',{level:1}).first().waitFor()
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width} ${route}: overflow`)
      const footer=page.getByRole('navigation',{name:'Footer navigation'})
      for(const name of ['Websites','AI automation','Our work','How it works','Company & service information','FAQs','Free growth audit','Privacy','Terms']) {
        assert.equal(await footer.getByRole('link',{name,exact:true}).count(),1,`${width} ${route}: missing or duplicated footer link ${name}`)
      }
      const mobile=page.getByRole('button',{name:'Open navigation'})
      const desktop=page.getByRole('navigation',{name:'Primary navigation'})
      assert.equal(await mobile.isVisible(),width<960,`${width}: menu toggle`)
      assert.equal(await desktop.isVisible(),width>=960,`${width}: desktop navigation`)
    }
    await page.goto(base)
    if(width===390||width===1440){
      await page.locator("img").evaluateAll(images=>images.forEach(img=>img.loading="eager"))
      await page.waitForFunction(()=>Array.from(document.images).every(img=>img.complete&&img.naturalWidth>0))
      await page.screenshot({path:"qa-artifacts/home-"+width+".png",fullPage:true})
    }
    if(width<960){
      await page.getByRole('button',{name:'Open navigation'}).click()
      const menu=page.getByRole('navigation',{name:'Mobile navigation'})
      await menu.waitFor()
      for (const link of ['Websites','AI automation','Our work','How it works','FAQs','Request a free growth audit']) await menu.getByRole('link',{name:link}).waitFor()
      await menu.getByRole('link',{name:'Websites'}).click()
      await page.waitForURL('**/websites')
      assert.equal(await menu.isVisible(),false)
    }
    assert.deepEqual(errors,[],`${width}: client runtime errors`)
    await page.close()
    console.log(`PASS ${width}x${height}: routes, layout and navigation`)
  }
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  await page.goto(base)
  await page.waitForFunction(()=>document.querySelector('.studio-menu-toggle')?.disabled===false)
  await page.getByText('Staff repeat the same admin',{exact:true}).click()
  await page.locator('.growth-diagnostic-result a').click()
  await page.waitForURL('**/automation-audit?focus=admin')
  await page.waitForFunction(()=>document.querySelector('select[name=focus]')?.value==='admin')
  for(const [name,value] of Object.entries({name:'Sample User',company:'Sample Business',email:'sample@example.com',challenge:'Preview only'}))await page.locator(`[name=${name}]`).fill(value)
  await page.locator('[name=consent]').check()
  const posts=[]
  page.on('request',req=>{if(req.method()==='POST')posts.push(req.url())})
  await page.getByRole('button',{name:'Test audit form'}).click()
  await page.getByText('Preview complete. No information was transmitted or stored.').waitFor()
  assert.deepEqual(posts,[],'No outbound submissions in preview')
  assert.equal((await page.request.get(new URL('/admin',base).href)).status(),403)
  assert.equal((await page.request.post(new URL('/api/leads',base).href,{data:{}})).status(),403)
  console.log('PASS safe diagnostic and audit journey')
  await page.goto(base)
  await page.waitForFunction(()=>document.querySelector('.studio-menu-toggle')?.disabled===false)
  const slider=page.getByRole('slider',{name:/Employees involved in the process/})
  await slider.waitFor()
  await slider.fill('20')
  await page.getByText('1,560',{exact:true}).waitFor()
  await page.getByText('£39,000',{exact:true}).waitFor()
  await page.goto(new URL('/websites',base).href)
  await page.getByRole('link',{name:'Read our guide to diagnosing low website enquiries.'}).click()
  await page.waitForURL('**/guides/website-not-generating-enquiries')
  await page.getByRole('link',{name:'Request a free growth audit',exact:true}).last().click()
  await page.waitForURL('**/automation-audit?focus=website')
  await page.waitForFunction(()=>document.querySelector('select[name=focus]')?.value==='website')
  console.log('PASS website guide to preselected audit journey')
  await page.goto(new URL('/book',base).href)
  const firstDate=page.getByRole('button',{name:/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun),? \d/}).first()
  await firstDate.waitFor()
  const weekday=!(await firstDate.innerText()).match(/^(Sat|Sun)/)
  await firstDate.click()
  await page.getByRole('button',{name:weekday?'15:30':'09:00',exact:true}).click()
  assert.equal(await page.getByRole('button',{name:'20:00',exact:true}).count(),0)
  for(const [name,value] of Object.entries({name:'Sample User',company:'Sample Business',email:'sample@example.com'}))await page.locator(`[name=${name}]`).fill(value)
  await page.getByRole('button',{name:'Test booking'}).click()
  await page.getByText('Preview complete. No booking was created and no information was sent.').waitFor()
  await page.screenshot({path:'qa-artifacts/booking-preview.png',fullPage:true})
  // The deliberate blocked API request above is made through page.request, not the browser.
  assert.deepEqual(posts,[],'No browser POST for audit or booking preview')
  console.log('PASS calculator and native booking preview')

} finally { await browser.close() }
