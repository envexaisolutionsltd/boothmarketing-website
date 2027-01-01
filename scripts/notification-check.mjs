import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8')
const w=JSON.parse(read('automations/booth-marketing-crm-notifications.json'))
assert.equal(w.active,false)
const nodes=Object.fromEntries(w.nodes.map(n=>[n.name,n]))
for(const n of w.nodes)if(n.type.endsWith('.code'))new Function(n.parameters.jsCode)
for(const [from,outputs] of Object.entries(w.connections)){
 assert(nodes[from]);for(const lane of outputs.main)for(const e of lane)assert(nodes[e.node])
}
const code=(name)=>nodes[name].parameters.jsCode
assert.equal(new Function(code('Sample notification — no send'))()[0].json.mode,'DRY RUN — no network calls, no email')
assert.deepEqual(new Function(code('Configuration — enable only after deployment'))(),[])
assert.deepEqual(new Function('$input',code('Validate claimed job'))({first:()=>({json:{job:null}})}),[])
const run=(response)=>new Function('$input','$',code('Classify delivery result'))({first:()=>({json:response})},()=>({first:()=>({json:{id:'sample',leaseToken:'sample'}})}))[0].json
assert.equal(run({statusCode:200,body:{id:'abc'}}).outcome,'sent')
assert.equal(run({statusCode:429,body:{}}).outcome,'retry')
assert.equal(run({statusCode:500,body:{}}).outcome,'retry')
assert.equal(run({error:'connection lost'}).outcome,'retry')
assert.equal(run({statusCode:400,body:{}}).outcome,'review')
assert.equal(run({statusCode:409,body:{name:'invalid_idempotent_request'}}).outcome,'review')
assert.equal(run({statusCode:409,body:{name:'concurrent_idempotent_requests'}}).outcome,'retry')
assert.equal(nodes['Website wake webhook'].parameters.authentication,'headerAuth')
assert.equal(nodes['Send transactional email — Resend'].parameters.headerParameters.parameters[0].name,'Idempotency-Key')
assert.match(read('app/api/automation/notifications/route.ts'),/timingSafeEqual/)
assert.match(read('lib/notification-outbox.ts'),/FOR UPDATE SKIP LOCKED/)
assert.match(read('lib/notification-outbox.ts'),/INTERVAL '23 hours'/)
assert.match(read('lib/leads.ts'),/await db\(\)\.begin/)
assert.match(read('app/api/bookings/route.ts'),/await db\(\)\.begin/)
console.log('Notification tests passed: graph, inactive workflow, dry run, no-job exit, delivery decisions, auth, bounded leases and transaction contracts.')
