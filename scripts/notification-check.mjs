import assert from 'node:assert/strict'
import fs from 'node:fs'
import { classifyDelivery,deliverNotice } from '../lib/notification-delivery.ts'
import { buildEnquiryNotices } from '../lib/enquiry-notices.ts'
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8')
assert.equal(classifyDelivery(200,{id:'abc'}).outcome,'sent')
assert.equal(classifyDelivery(200,{}).outcome,'retry')
assert.equal(classifyDelivery(429,{}).outcome,'retry')
assert.equal(classifyDelivery(500,{}).outcome,'retry')
assert.equal(classifyDelivery(400,{}).outcome,'review')
assert.equal(classifyDelivery(409,{name:'invalid_idempotent_request'}).outcome,'review')
assert.equal(classifyDelivery(409,{name:'concurrent_idempotent_requests'}).outcome,'retry')
const job={id:'enquiry-aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee-customer',message:{from:'Example <hello@example.com>',to:['sample@example.com'],subject:'Hello',text:'Test'}}
let calls=0
const mocked=async(url,init)=>{
 calls++
 assert.equal(url,'https://api.resend.com/emails')
 assert.equal(init.headers.Authorization,'Bearer synthetic-key')
 assert.equal(init.headers['Idempotency-Key'],job.id)
 assert.deepEqual(JSON.parse(init.body),job.message)
 return new Response(JSON.stringify({id:'sample-id'}),{status:200})
}
assert.equal((await deliverNotice(job,'synthetic-key',mocked)).providerId,'sample-id')
assert.equal((await deliverNotice({...job,id:'invalid'},'synthetic-key',mocked)).outcome,'review')
assert.equal(calls,1)
assert.equal((await deliverNotice(job,'synthetic-key',async()=>{throw Error('offline')})).outcome,'retry')
assert.match(read('lib/notification-outbox.ts'),/FOR UPDATE SKIP LOCKED/)
assert.match(read('lib/notification-outbox.ts'),/INTERVAL '23 hours'/)
const lead={id:'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',name:'Sample',email:'sample@example.com',company:'Sample Ltd',consent:true}
const config={enabled:true,isolated:false,from:'Booth <hello@example.com>',internal:'internal@example.com'}
for(const [enquiryType,label] of [['WEBSITE_AUDIT','website audit request'],['AUTOMATION_AUDIT','growth audit request'],['CONTACT','enquiry']]){
 const notices=buildEnquiryNotices({...lead,enquiryType},config)
 assert.equal(notices.length,2)
 assert.equal(notices[0].message.subject,'New Booth Marketing '+label)
 assert.equal(notices[1].message.subject,'We received your Booth Marketing '+label)
 assert.ok(notices[1].message.text.includes('Hi Sample'))
 assert.ok(notices[0].message.text.includes('/admin/leads/'+lead.id))
 assert.ok(!notices[0].message.text.includes(lead.email))
 assert.ok(!notices[1].message.text.includes('/admin/'))
 assert.equal(notices[1].id,'enquiry-'+lead.id+'-customer')
}
assert.equal(buildEnquiryNotices({...lead,source:'OUTBOUND_PROSPECT'},config).length,0)
assert.equal(buildEnquiryNotices(lead,{...config,enabled:false}).length,0)
assert.equal(buildEnquiryNotices(lead,{...config,isolated:true}).length,0)
assert.equal(buildEnquiryNotices({...lead,consent:false},config).length,1)
assert.equal(buildEnquiryNotices({...lead,doNotContact:true},config).length,1)
assert.equal(buildEnquiryNotices(lead,{...config,internal:''}).length,1)
assert.match(read('lib/notification-outbox.ts'),/buildEnquiryNotices\(lead,notificationConfig\(\)\)/)
assert.match(read('app/website-audit/page.tsx'),/consent:form.get\('consent'\)==='on'/)
assert.match(read('app/website-audit/page.tsx'),/name="consent" type="checkbox"/)
assert.match(read('lib/leads.ts'),/await db\(\)\.begin/)
assert.match(read('app/api/bookings/route.ts'),/await db\(\)\.begin/)
assert.match(read('app/api/bookings/route.ts'),/if\(notices.length\)after\(async\(\)=>\{await runNativeNotifications\(\)/)
assert.doesNotMatch(read('app/api/bookings/route.ts'),/api\.resend\.com|RESEND_API_KEY|sendEmail\(/)
assert.match(read('lib/notification-outbox.ts'),/const c=notificationConfig\(\);if\(!c.enabled\|\|c.isolated\)return \[\]/)

for(const p of ['app/api/leads/route.ts','app/api/bookings/route.ts'])assert.match(read(p),/after\(async\(\)=>\{await runNativeNotifications\(\)/)
assert.match(read('app/api/admin/notifications/route.ts'),/isAdminSession/)
assert.match(read('app/api/cron/notifications/route.ts'),/timingSafeEqual/)
assert.match(read('lib/notification-worker.ts'),/c.isolated/)
assert(!fs.existsSync(new URL('../app/api/automation/notifications/route.ts',import.meta.url)))
console.log('Native notification tests passed: mocked send, retry classification, idempotency, route guards and transaction contracts.')
