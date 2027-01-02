import assert from 'node:assert/strict'
import postgres from 'postgres'
const dbUrl='postgres://booth:booth-ci-only@127.0.0.1:5432/booth_ci'
assert.equal(process.env.CI,'true')
assert.equal(process.env.BOOTH_INTEGRATION_TEST,'true')
assert.equal(process.env.POSTGRES_URL,dbUrl)
assert.equal(process.env.QA_BASE_URL,'http://127.0.0.1:3000')
assert(!process.env.RESEND_API_KEY,'Never use a real provider key in CI')
const base=process.env.QA_BASE_URL
const sql=postgres(dbUrl,{ssl:false,max:1})
const request=(path,init={})=>fetch(base+path,{redirect:'manual',...init,headers:{...init.headers}})
const post=(path,body,headers={})=>request(path,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)})
try{
 await sql`CREATE ROLE anon NOLOGIN`
 await sql`CREATE ROLE authenticated NOLOGIN`
 assert.equal((await request('/api/admin/leads/export')).status,401)
 for(const path of ['/api/bookings','/api/leads','/api/admin/login']){
  assert.equal((await request(path,{method:'POST',headers:{'Content-Type':'text/plain'},body:'{}'})).status,415)
  assert.equal((await request(path,{method:'POST',headers:{'Content-Type':'application/json'},body:'{'})).status,400)
  assert.equal((await post(path,[])).status,400)
  assert.equal((await post(path,{value:'x'.repeat(25000)})).status,413)
  const bytes=new TextEncoder().encode(JSON.stringify({value:'x'.repeat(25000)}))
  assert.equal((await request(path,{method:'POST',headers:{'Content-Type':'application/json'},body:new ReadableStream({start(c){c.enqueue(bytes);c.close()}}),duplex:'half'})).status,413)
  assert.equal((await post(path,{}, {'Sec-Fetch-Site':'cross-site'})).status,403)
 }
 console.log('PASS malformed JSON, oversized fixed and streamed bodies, unsupported types and cross-site rejection')
 const booking=await request('/api/bookings')
 assert.equal(booking.status,200)
 const calendar=await booking.json()
 assert.equal(calendar.timezone,'Europe/London')
 assert.equal(calendar.durationMinutes,30)
 const day=calendar.dates.find(d=>d.times.length)
 const payload={date:day.date,time:day.times[0],name:'Synthetic QA',email:'booking@example.test',company:'Synthetic QA'}
 assert.equal((await post('/api/bookings',{...payload,time:'20:00'})).status,400)
 const booked=await Promise.all([post('/api/bookings',payload),post('/api/bookings',payload)])
 assert.deepEqual(booked.map(r=>r.status).sort(),[201,409])
 const after=(await (await request('/api/bookings')).json()).dates.find(d=>d.date===day.date)
 assert(!after.times.includes(payload.time))
 assert.equal(Number((await sql`SELECT count(*) FROM bookings`)[0].count),1)
 console.log('PASS bookings: valid availability, invalid time, concurrent unique slot and persistence')
 const lead={name:'Synthetic QA',email:'lead@example.test',company:'Synthetic QA',challenge:'Only synthetic CI data',consent:true,enquiryType:'AUTOMATION_AUDIT'}
 assert.equal((await post('/api/leads',{...lead,consent:false})).status,400)
 const submitted=await Promise.all([post('/api/leads',lead),post('/api/leads',lead)])
 assert.deepEqual(submitted.map(r=>r.status).sort(),[200,201])
 assert.equal(Number((await sql`SELECT count(*) FROM leads`)[0].count),1)
 const activity=await sql`SELECT activity_type, jsonb_typeof(metadata) AS metadata_type FROM lead_activity`
 assert.equal(activity.length,1)
 assert.equal(activity[0].activity_type,'CREATED')
 assert.equal(activity[0].metadata_type,'object')
 console.log('PASS lead persistence, consent and concurrent duplicate protection')
 const queued=await sql`SELECT id,state,message,attempts,jsonb_typeof(message) AS message_type FROM notification_outbox ORDER BY id`
 assert.equal(queued.length,4)
 assert(queued.every(q=>q.state==='pending'&&q.attempts===0&&q.message_type==='object'&&q.message.to.every(addr=>addr.endsWith('@example.test'))))
 assert(queued.some(q=>q.message.subject==='We received your Booth Marketing growth audit request'))
 assert(queued.some(q=>q.message.subject==='Your Booth Marketing call is booked'))
 console.log('PASS durable transactional notification queue; no provider key, no email sent')
 const login=await post('/api/admin/login',{password:process.env.ADMIN_PASSWORD})
 assert.equal(login.status,200)
 const cookie=login.headers.getSetCookie().find(v=>/^booth_admin_session=authenticated\./.test(v)).split(';')[0]
 const csv=await request('/api/admin/leads/export',{headers:{Cookie:cookie}})
 assert.equal(csv.status,200)
 assert.match(await csv.text(),/lead@example\.test/)
 const unauthBookings=await request('/admin/bookings')
 assert.equal(unauthBookings.status,307)
 assert(!((await unauthBookings.text()).includes('booking@example.test')))
 // These direct fixtures are confined to the guarded disposable database.
 await sql`INSERT INTO bookings(id,booking_date,booking_time,name,email,company) VALUES
 ('qa-past',(CURRENT_TIMESTAMP AT TIME ZONE 'Europe/London')::date-1,'09:00','Past QA','past@example.test','Past Fixture'),
 ('qa-today',(CURRENT_TIMESTAMP AT TIME ZONE 'Europe/London')::date,'09:00','Today QA','today@example.test','Today Fixture')`
 const bookingPage=await request('/admin/bookings',{headers:{Cookie:cookie}})
 assert.equal(bookingPage.status,200)
 const bookingHtml=await bookingPage.text()
 for(const expected of ['Today','Future appointments','Past appointments','Today Fixture','Past Fixture','booking@example.test'])assert(bookingHtml.includes(expected),expected)
 console.log('PASS private booking overview includes synthetic today, future and past records')
 const privateTables=await sql`SELECT relname,relrowsecurity,has_table_privilege('anon',oid,'SELECT') AS anon_read,has_table_privilege('authenticated',oid,'INSERT') AS auth_write FROM pg_class WHERE relname IN ('bookings','leads','lead_activity','notification_outbox','request_rate_limits')`
 assert.equal(privateTables.length,5)
 assert(privateTables.every(t=>t.relrowsecurity&&!t.anon_read&&!t.auth_write))
 for(let i=0;i<7;i++)assert.equal((await post('/api/admin/login',{password:'synthetic-wrong-password'})).status,401)
 assert.equal((await post('/api/admin/login',{password:process.env.ADMIN_PASSWORD})).status,429)
 console.log('PASS RLS and permission checks, persistent login throttling')
 const logout=await post('/api/admin/logout',{},{Cookie:cookie})
 assert.equal(logout.status,303)
 assert(logout.headers.getSetCookie().some(v=>v.includes('Max-Age=0')))
 console.log('PASS protected CRM export, authenticated bookings and logout')
 const robots=await (await request('/robots.txt')).text()
 assert.match(robots,/Allow: \//)
 const sitemap=await (await request('/sitemap.xml')).text()
 assert.match(sitemap,/https:\/\/www\.boothmarketing\.co\.uk\/guides\/what-to-automate-first/)
 assert.match(sitemap,/https:\/\/www\.boothmarketing\.co\.uk\/guides\/website-not-generating-enquiries/)
 assert(!sitemap.includes('/admin'))
 const llms=await (await request('/llms.txt')).text()
 assert(llms.includes('https://www.boothmarketing.co.uk/guides/website-not-generating-enquiries'))
 const guide=await request('/guides/website-not-generating-enquiries')
 assert.equal(guide.status,200)
 assert.match(await guide.text(),/Why is my website not generating enquiries/)
 console.log('PASS production robots and sitemap')
}finally{await sql.end()}
