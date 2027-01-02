import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { csvCell, needsAttention, ukToday, validDueDate } from '../lib/crm.ts'
import { validSession } from '../lib/admin-auth.ts'
assert.equal(csvCell('=HYPERLINK("x")'),'"\'=HYPERLINK(""x"")"')
assert.equal(csvCell('   +1'),'"\'   +1"')
assert.equal(csvCell('Hello, world'),'"Hello, world"')
assert.equal(validDueDate('2028-02-29'),true)
assert.equal(validDueDate('2027-02-29'),false)
assert.equal(ukToday(new Date('2027-07-01T23:30:00Z')),'2027-07-02')
assert.equal(needsAttention({status:'NEW'},'2027-01-02'),true)
assert.equal(needsAttention({status:'PROSPECT',nextActionDue:'2027-01-01'},'2027-01-02'),true)
assert.equal(needsAttention({status:'PROSPECT'},'2027-01-02'),false)
assert.equal(needsAttention({status:'CLOSED_WON',nextActionDue:'2027-01-01'},'2027-01-02'),false)
assert.equal(needsAttention({status:'NEW',doNotContact:true},'2027-01-02'),false)
const secret='synthetic-test-secret',expires=Math.floor(Date.now()/1000)+60
const encode=new TextEncoder()
const key=await crypto.subtle.importKey('raw',encode.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign'])
const payload='authenticated.'+expires
const sig=Buffer.from(await crypto.subtle.sign('HMAC',key,encode.encode(payload))).toString('hex')
const token=payload+'.'+sig
assert.equal(await validSession(token,secret),true)
assert.equal(await validSession(token,'different'),false)
assert.equal(await validSession(token+'.extra',secret),false)
assert.equal(await validSession(payload+'.'+'ff'.repeat(32),secret),false)
assert.equal(await validSession('authenticated.1.'+sig,secret),false)
assert.equal(await validSession(token,undefined),false)
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
assert.match(read('middleware.ts'),/adminApi.*pathname.*\/api\/admin/)
assert.match(read('app/api/admin/leads/export/route.ts'),/if\(!await isAdminSession\(\)\)/)
assert.match(read('app/admin/leads/[id]/page.tsx'),/await requireAdminSession\(\)/)
assert.match(read('app/admin/leads/new/page.tsx'),/await requireAdminSession\(\)/)
assert.match(read('app/admin/leads/new/page.tsx'),/source:'OUTBOUND_PROSPECT',status:'PROSPECT'/)
assert.match(read('app/admin/leads/new/page.tsx'),/consent:false/)
assert.doesNotMatch(read('app/admin/leads/[id]/page.tsx'),/deleteLead|Delete this test lead/)
console.log('CRM checks passed: date validation, UK day boundary, follow-up rules, spreadsheet injection, session signing, route/action protection and prospect distinction.')

import {normalizePopeRow,parsePopeCSV} from '../lib/pope-drops.ts'
const old=normalizePopeRow({companyName:'Example',email:'TEST@example.test',website:'example.test',status:'COLD_LEAD',optedOut:true,notes:'Legacy note'})
assert.equal(old.email,'test@example.test')
assert.equal(old.status,'PROSPECT')
assert.equal(old.doNotContact,true)
assert.equal(old.website,'https://example.test/')
assert.equal(normalizePopeRow({company:'A',email:'bad'}),null)
assert.equal(normalizePopeRow({company:'A',website:'javascript:alert(1)'}),null)
assert.deepEqual(parsePopeCSV('Company Name,Email Address,Description\r\n"Example, Ltd",test@example.test,"Line one\nline two"'),[{'Company Name':'Example, Ltd','Email Address':'test@example.test',Description:'Line one\nline two'}])
assert.throws(()=>parsePopeCSV('Company Name,Email\n"unterminated'))
console.log('PASS Pope Drops CSV validation, source status and opt-out mapping')
