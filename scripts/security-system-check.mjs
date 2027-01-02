import assert from 'node:assert/strict'
import { inventory, matchAdvisory, collectAdvisories } from '../lib/security-advisories.ts'
const packages=inventory()
assert(packages.some(p=>p.name==='next'))
assert(packages.every(p=>p.name&&p.version))
const fixture={ghsa_id:'GHSA-2345-6789-cfgh',cve_id:'CVE-2026-12345',severity:'high',summary:'Synthetic fixture',description:'Synthetic testing only',vulnerabilities:[{package:{ecosystem:'npm',name:'next'},vulnerable_version_range:'>= 15.0.0, < 15.5.32',first_patched_version:{identifier:'15.5.32'}}]}
assert.equal(matchAdvisory(fixture,[{name:'next',version:'15.5.31'}]).matches[0],'next@15.5.31')
assert.equal(matchAdvisory(fixture,[{name:'next',version:'15.5.32'}]),null)
assert.equal(matchAdvisory({...fixture,withdrawn_at:'2026-01-01'},packages),null)
assert.equal(matchAdvisory({...fixture,ghsa_id:'<script>'},packages),null)
const mock=async url=>{
 const u=new URL(url)
 if(u.hostname==='api.github.com')return Response.json([{...fixture,vulnerabilities:[{...fixture.vulnerabilities[0],vulnerable_version_range:'='+packages.find(p=>p.name==='next').version}]}])
 if(u.hostname==='www.cisa.gov')return Response.json({vulnerabilities:[{cveID:'CVE-2026-12345'}]})
 if(u.hostname==='services.nvd.nist.gov')return Response.json({vulnerabilities:[{cve:{id:'CVE-2026-12345',metrics:{cvssMetricV31:[{cvssData:{baseScore:8.1}}]}}}]})
 throw Error('Unexpected outbound request')
}
delete process.env.SECURITY_ANTHROPIC_KEY
const result=await collectAdvisories(mock)
assert(result.alerts.length===1)
assert.equal(result.alerts[0].kev,true)
assert.equal(result.alerts[0].nvdScore,8.1)
assert.equal(result.sources.github,'ok')
assert.equal((await collectAdvisories(async()=>{throw Error('Synthetic failure')})).sources.github,'partial: source unavailable')
console.log('PASS security inventory, version match, CVE enrichment, known exploitation, deduplication, source failures')
