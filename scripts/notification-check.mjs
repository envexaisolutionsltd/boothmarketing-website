import assert from 'node:assert/strict'
import fs from 'node:fs'
import { classifyDelivery,deliverNotice } from '../lib/notification-delivery.ts'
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
assert.match(read('lib/notification-outbox.ts'),/source==='OUTBOUND_PROSPECT'\)return \[\]/)
assert.match(read('lib/notification-outbox.ts'),/lead.consent&&!lead.doNotContact/)
assert.match(read('lib/leads.ts'),/await db\(\)\.begin/)
assert.match(read('app/api/bookings/route.ts'),/await db\(\)\.begin/)
for(const p of ['app/api/leads/route.ts','app/api/bookings/route.ts'])assert.match(read(p),/after\(async\(\)=>\{await runNativeNotifications\(\)/)
assert.match(read('app/api/admin/notifications/route.ts'),/isAdminSession/)
assert.match(read('app/api/cron/notifications/route.ts'),/timingSafeEqual/)
assert.match(read('lib/notification-worker.ts'),/c.isolated/)
assert(!fs.existsSync(new URL('../app/api/automation/notifications/route.ts',import.meta.url)))
console.log('Native notification tests passed: mocked send, retry classification, idempotency, route guards and transaction contracts.')
