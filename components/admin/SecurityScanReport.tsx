'use client'

import { useEffect, useRef, useState } from 'react'
import type { Advisory, PackageCheck } from '@/lib/security-advisories'

type ReportProps={
 state:string; scannedAt:string; autoOpen:boolean; expectedCount:number|null;
 checks:PackageCheck[]|null; findings:Advisory[]|null; sources:Record<string,string>
}
const statusLabel=(p:PackageCheck)=>p.advisoryIds.length?'Matched advisory':p.coverage==='checked'?'No known match':p.coverage==='partial'?'Partial check':'Not verified'
const color=(p:PackageCheck)=>p.advisoryIds.length?'text-red-300':p.coverage==='checked'?'text-emerald-300':'text-amber-300'

export default function SecurityScanReport({state,scannedAt,autoOpen,expectedCount,checks,findings,sources}:ReportProps){
 const dialog=useRef<HTMLDialogElement>(null)
 const opener=useRef<HTMLButtonElement>(null)
 const [search,setSearch]=useState('')
 const [filter,setFilter]=useState('all')
 const complete=checks?.filter(p=>p.coverage==='checked').length??0
 const flagged=checks?.filter(p=>p.advisoryIds.length>0).length??0
 const limited=(checks?.length??0)-complete
 const reportReady=Array.isArray(checks)&&Array.isArray(findings)
 const clean=reportReady&&checks.length>0&&complete===checks.length&&findings.length===0&&expectedCount===checks.length
 const rows=(checks??[]).filter(p=>(filter==='all'||(filter==='matched'&&p.advisoryIds.length>0)||(filter==='limited'&&p.coverage!=='checked'))&&[p.name,p.version,...p.advisoryIds].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
 useEffect(()=>{if(autoOpen&&!dialog.current?.open)dialog.current?.showModal()},[autoOpen])
 const close=()=>dialog.current?.close()
 return <>
  <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d0f10] p-4 sm:p-5">
   <div className="min-w-0"><h2 className="font-semibold">Latest scan report</h2><p className="mt-1 text-xs text-neutral-400">{reportReady?complete+' fully checked · '+flagged+' matched · '+limited+' limited or unavailable':'Package-level evidence will appear after the next scan.'}</p></div>
   <button ref={opener} type="button" onClick={()=>dialog.current?.showModal()} className="min-h-11 rounded-xl border border-white/15 px-4 text-sm font-semibold hover:bg-white/5">View scan report</button>
  </section>
  <dialog ref={dialog} aria-labelledby="scan-report-title" onClose={()=>opener.current?.focus()} className="fixed inset-0 m-auto max-h-[90dvh] w-[94vw] max-w-[1160px] overflow-y-auto rounded-2xl border border-white/15 bg-[#0d0f10] p-0 text-neutral-100 shadow-2xl backdrop:bg-black/75">
   <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-white/10 bg-[#0d0f10] p-4 sm:p-5">
    <div><h2 id="scan-report-title" className="text-xl font-semibold sm:text-2xl">Dependency scan report</h2><p className="mt-1 text-xs text-neutral-400">{scannedAt} UK time · {state}</p></div>
    <button type="button" onClick={close} className="min-h-11 shrink-0 rounded-lg border border-white/15 px-4 text-sm">Close</button>
   </div>
   <div className="space-y-5 p-4 sm:p-5">
   {!reportReady?<p role="status" className="rounded-xl border border-amber-300/25 bg-amber-950/20 p-4 text-sm text-amber-200">No package-level evidence is available for this run. Older reports recorded counts only; a failed or running scan cannot verify coverage. Run a new scan to generate the detailed report.</p>:<>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[['In lockfile',expectedCount??checks.length],['Fully checked',complete],['With matches',flagged],['Limited / unavailable',limited]].map(([label,n])=><div key={label} className="rounded-xl border border-white/10 p-3"><p className="text-xs text-neutral-400">{label}</p><p className="mt-1 text-xl font-semibold">{n}</p></div>)}</div>
    <div className={`rounded-xl border p-4 ${clean?'border-emerald-900 bg-emerald-950/20':'border-amber-900 bg-amber-950/20'}`}>
     <h3 className="font-semibold">{clean?'No known reviewed npm vulnerability matches':findings.length?'Vulnerabilities matched — review required':'No matches returned; coverage not fully verified'}</h3>
     <p className="mt-2 text-sm leading-relaxed text-neutral-300">{clean?'Every listed exact package version was queried successfully against GitHub’s reviewed npm advisory database. None of the returned affected-version ranges matched these versions. This is not a guarantee of security.':findings.length?'The affected lockfile versions fall inside the advisory ranges shown below. Review the fix guidance and any incomplete checks before releasing.':'Some package queries were incomplete or unavailable, or the recorded coverage does not reconcile. No clean result can be asserted for those packages.'}</p>
     <p className="mt-2 text-xs text-neutral-400">GitHub: {sources.github||'not recorded'} · CISA: {sources.cisa||'not recorded'} · NVD: {sources.nvd||'not recorded'}. CISA and NVD enrich matched CVEs; they are not independent package scans.</p>
    </div>
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
     <section className="min-w-0 rounded-xl border border-white/10 p-3 sm:p-4">
      <h3 className="font-semibold">Packages and versions</h3>
      <div className="mt-3 flex flex-wrap gap-2"><input aria-label="Search packages" placeholder="Search package, version or advisory" value={search} onChange={e=>setSearch(e.target.value)} className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/15 bg-black/25 px-3 text-sm"/><select aria-label="Filter package checks" value={filter} onChange={e=>setFilter(e.target.value)} className="min-h-11 max-w-full rounded-lg border border-white/15 bg-[#171819] px-2 text-sm"><option value="all">All</option><option value="matched">Matched</option><option value="limited">Limited / unavailable</option></select></div>
      <p className="my-2 text-xs text-neutral-400">{rows.length} of {checks.length} exact package versions</p>
      <div className="max-h-[48dvh] overflow-auto"><table className="w-full min-w-[320px] text-left text-xs"><thead className="sticky top-0 bg-[#161819] text-neutral-400"><tr><th scope="col" className="p-2">Package</th><th scope="col" className="p-2">Version</th><th scope="col" className="p-2">Result</th></tr></thead><tbody>{rows.map(p=><tr key={p.name+'@'+p.version} className="border-b border-white/5 align-top"><td className="break-all p-2 font-medium">{p.name}</td><td className="break-all p-2 text-neutral-300">{p.version}</td><td className={'p-2 '+color(p)}>{statusLabel(p)}{p.advisoryIds.length>0&&p.coverage!=='checked'&&<span className="block text-amber-300">Coverage limited</span>}</td></tr>)}</tbody></table>{!rows.length&&<p className="p-3 text-sm text-neutral-400">No packages match this filter.</p>}</div>
     </section>
     <section className="min-w-0 rounded-xl border border-white/10 p-3 sm:p-4">
      <h3 className="font-semibold">Why and how to fix</h3>
      {findings.length===0?<div className="mt-4 space-y-3 text-sm text-neutral-300"><p>{clean?'No affected version ranges matched, so no advisory-specific patch is recommended by this scan.':'No fixes can be inferred from missing advisory results. Retry the scan when the sources are available.'}</p><p>Keep the lockfile current, review dependency updates, test the application and monitor new advisories.</p></div>:<div className="mt-3 max-h-[58dvh] space-y-3 overflow-y-auto">{findings.map(a=><article key={a.id} className="rounded-lg border border-white/10 p-3"><div className="flex flex-wrap gap-2 text-xs"><span className="font-semibold uppercase text-red-300">{a.severity}</span>{a.kev===true&&<span className="text-red-300">Known exploited</span>}<span className="text-neutral-400">{a.id} {a.cve}</span></div><h4 className="mt-2 break-words font-semibold">{a.title}</h4><p className="mt-2 break-words text-xs leading-relaxed text-neutral-300">{a.summary||'Read the linked advisory for technical details.'}</p><div className="mt-3 space-y-2">{a.affected?.map((v,i)=><div key={v.package+v.version+i} className="rounded-md bg-white/5 p-2 text-xs"><p className="break-all font-semibold">{v.package}@{v.version}</p><p className="mt-1 break-words text-neutral-300">Why: version matches <code>{v.range}</code>.</p><p className="mt-1 break-words text-neutral-300">Fix: {v.patched?'Advisory lists '+v.patched+' as the first patched version. Verify a compatible non-vulnerable release.':'No patch version supplied; review vendor mitigation or replace the dependency.'}</p></div>)}</div><p className="mt-3 text-xs leading-relaxed text-neutral-400">For direct dependencies, update the manifest and lockfile on a branch. For transitive dependencies, update the parent package or review a safe override. Run tests, review the resulting lockfile and rescan before merging. No changes are applied automatically.</p><a href={'https://github.com/advisories/'+encodeURIComponent(a.id)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm underline">Read advisory</a></article>)}</div>}
     </section>
    </div>
    <p className="text-xs leading-relaxed text-neutral-400">Scope: distinct npm package versions in the deployed lockfile, including development and optional entries. This does not inspect runtime code, unknown vulnerabilities, unreviewed or malware advisories, operating systems, infrastructure or hosting configuration. A scan is not a penetration test.</p>
   </>}
   </div>
  </dialog>
 </>
}
