import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import config from '../next.config.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const stat=p=>statSync(new URL('../'+p,import.meta.url)).size
const names=['northstead','graft-haus','purple-door']
let png=0, small=0, large=0
for(const name of names){
 png+=stat('public/work/'+name+'.png')
 for(const width of [720,1440]){
  const path='public/work/'+name+'-'+width+'.webp'
  const data=readFileSync(new URL('../'+path,import.meta.url))
  assert.equal(data.subarray(0,4).toString(),'RIFF')
  assert.equal(data.subarray(8,12).toString(),'WEBP')
  if(width===720)small+=data.length;else large+=data.length
 }
}
assert(small<png*0.1 && large<png*0.15,'Responsive screenshots must remain within asset budget')
for(const file of ['components/StudioSections.tsx','components/ConceptDetail.tsx']){
 const code=read(file)
 assert(code.includes('srcSet=')&&code.includes('-720.webp')&&code.includes('-1440.webp'))
}
const rules=await config.headers()
const csp=rules.find(r=>r.source==='/:path*').headers.find(h=>h.key==='Content-Security-Policy').value
assert(csp.includes("script-src-attr 'none'"))
assert(!/connect-src[^;]*https:/.test(csp))
for(const path of ['/admin/:path*','/api/admin/:path*']){
 const headers=rules.find(r=>r.source===path).headers
 assert(headers.some(h=>h.key==='Cache-Control'&&h.value.includes('no-store')))
 assert(headers.some(h=>h.key==='X-Robots-Tag'&&h.value.includes('noindex')))
}
assert(read('middleware.ts').includes('(720|1440)'))
console.log('PASS portfolio byte budgets, responsive sources, private cache policy and CSP', {png,small,large})
