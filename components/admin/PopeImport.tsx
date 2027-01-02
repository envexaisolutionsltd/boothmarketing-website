'use client'
import { useState } from 'react'
import { parsePopeCSV, normalizePopeRow } from '@/lib/pope-drops'

type Totals={inserted:number;duplicates:number;invalid:number}
export default function PopeImport(){
 const [rows,setRows]=useState<unknown[]>([]),[filename,setFilename]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false),[totals,setTotals]=useState<Totals>({inserted:0,duplicates:0,invalid:0})
 async function choose(file?:File){
  setRows([]);setFilename('');setError('');setDone(false);setTotals({inserted:0,duplicates:0,invalid:0})
  if(!file)return
  if(file.size>10_000_000){setError('Select an export under 10 MB. Split larger files into smaller exports.');return}
  try{
   const content=await file.text()
   const parsed:unknown=file.name.toLowerCase().endsWith('.json')?JSON.parse(content):parsePopeCSV(content)
   const items=Array.isArray(parsed)?parsed:parsed&&typeof parsed==='object'&&'leads' in parsed&&Array.isArray(parsed.leads)?parsed.leads:null
   if(!items||!items.length||items.length>10000)throw new Error('Select a CSV or JSON export containing 1–10,000 records.')
   setRows(items);setFilename(file.name)
  }catch(e){setError(e instanceof Error?e.message:'Unable to read file.')}
 }
 async function run(){
  if(busy||!rows.length||done)return
  setBusy(true);setError('');setTotals({inserted:0,duplicates:0,invalid:0})
  const result={inserted:0,duplicates:0,invalid:0}
  try{
   for(let i=0;i<rows.length;i+=100){
    const r=await fetch('/api/admin/pope-drops/import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({rows:rows.slice(i,i+100)})})
    const data=await r.json()
    if(!r.ok)throw new Error(data.error||'Import batch failed.')
    for(const k of ['inserted','duplicates','invalid'] as const)result[k]+=Number(data[k])
    setTotals({...result})
   }
   setDone(true)
  }catch(e){setError((e instanceof Error?e.message:'Import failed.')+' Earlier completed batches are retained; retrying skips existing records.')}
  finally{setBusy(false)}
 }
 const valid=rows.filter(normalizePopeRow).length
 return <div className="mt-7 rounded-2xl border border-white/10 bg-[#111315] p-5">
  <label htmlFor="pope-upload" className="block text-sm font-semibold">Legacy prospect export (.csv or .json)</label>
  <input id="pope-upload" type="file" accept=".csv,.json,text/csv,application/json" disabled={busy} onChange={e=>void choose(e.target.files?.[0])} className="mt-3 block w-full rounded-lg border border-white/20 p-3 text-sm file:mr-3 file:rounded file:border-0 file:bg-[#efe3cf] file:px-3 file:py-2 file:text-black"/>
  {filename&&<div className="mt-5 text-sm"><p className="break-all">{filename}</p><p className="mt-2 text-[#aaa]">{rows.length} records · {valid} valid · {rows.length-valid} invalid</p><p className="mt-2 text-[#aaa]">Duplicates are checked against the live CRM on import. Existing records are not overwritten.</p></div>}
  {error&&<p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
  {(busy||done||totals.inserted+totals.duplicates+totals.invalid>0)&&<p role="status" className="mt-5 text-sm">{busy?'Importing…':done?'Import finished.':'Import progress:'} {totals.inserted} added · {totals.duplicates} duplicates skipped · {totals.invalid} invalid skipped.</p>}
  <button type="button" disabled={!valid||busy||done} onClick={()=>void run()} className="mt-5 min-h-12 rounded-xl bg-[#efe3cf] px-5 text-sm font-semibold text-black disabled:opacity-40">{busy?'Importing…':'Import to Pope Drops'}</button>
 </div>
}
