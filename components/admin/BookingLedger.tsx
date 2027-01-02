'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'

export type Booking = { id: string; date: string; time: string; name: string; email: string; company: string; notes: string }
type Period = 'all' | 'today' | 'future' | 'past'
const periods: {value:Period;label:string}[] = [
  {value:'all',label:'All records'}, {value:'today',label:'Today'}, {value:'future',label:'Future'}, {value:'past',label:'Past'}
]

function BookingList({title,rows,empty}: {title:string;rows:Booking[];empty:string}) {
  return <section className="mt-6" aria-label={title}>
    <h2 className="text-xl font-semibold">{title}</h2>
    <div className="mt-3 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111315]">
      {rows.length ? rows.map(b => <article key={b.id} className="p-5">
        <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr]">
          <div><p className="font-semibold"><time dateTime={b.date}>{b.date}</time> · {b.time}</p><p className="mt-1 text-xs text-[#aaa]">Confirmed booking record</p></div>
          <div className="min-w-0"><p className="break-words font-semibold">{b.company}</p><p className="mt-1 break-all text-sm text-[#aaa]">{b.name} · {b.email}</p></div>
        </div>
        <details className="mt-3 rounded-lg border border-white/10">
          <summary className="flex min-h-11 cursor-pointer items-center rounded-lg px-3 text-sm text-[#d8cbb7] focus-visible:outline focus-visible:outline-2" aria-label={`View booking details for ${b.company} on ${b.date} at ${b.time}`}>View booking details</summary>
          <div className="space-y-3 border-t border-white/10 p-3 text-sm">
            <div><p className="text-xs text-[#aaa]">Booking reference</p><p className="mt-1 break-all">{b.id}</p></div>
            <div><p className="text-xs text-[#aaa]">Discussion notes</p><p className="mt-1 whitespace-pre-wrap break-words">{b.notes || 'No notes were provided.'}</p></div>
          </div>
        </details>
      </article>) : <p className="p-6 text-sm text-[#aaa]">{empty}</p>}
    </div>
  </section>
}

export default function BookingLedger({current,past,today,limit}: {current:Booking[];past:Booking[];today:string;limit:number}) {
  const [query,setQuery]=useState('')
  const [period,setPeriod]=useState<Period>('all')
  const term=query.trim().toLowerCase()
  const matches=(booking:Booking)=>!term||[booking.name,booking.email,booking.company,booking.date,booking.time,booking.id].some(v=>v.toLowerCase().includes(term))
  const groups=[
    {period:'today',title:'Today',rows:current.filter(b=>b.date===today&&matches(b)),empty:'No bookings today.'},
    {period:'future',title:'Future appointments',rows:current.filter(b=>b.date>today&&matches(b)),empty:'No upcoming bookings.'},
    {period:'past',title:'Past appointments',rows:past.filter(matches),empty:'No past bookings.'}
  ].filter(g=>period==='all'||period===g.period)
  const count=groups.reduce((sum,g)=>sum+g.rows.length,0)
  return <>
    <div className="mt-6 rounded-2xl border border-white/10 bg-[#111315] p-4">
      <label htmlFor="booking-search" className="text-sm font-medium">Search loaded bookings</label>
      <div className="mt-2 flex items-center gap-2 rounded-lg border border-white/20 px-3 focus-within:border-[#d8cbb7]">
        <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-[#aaa]"/>
        <input type="search" id="booking-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Company, name, email, date or reference" className="min-h-12 min-w-0 flex-1 bg-transparent text-sm outline-none"/>
      </div>
      <fieldset className="mt-4"><legend className="text-sm font-medium">Appointment period</legend>
        <div className="mt-2 flex flex-wrap gap-2">{periods.map(p=><button type="button" key={p.value} aria-pressed={period===p.value} onClick={()=>setPeriod(p.value)} className={`min-h-11 rounded-lg border px-3 text-sm focus-visible:outline focus-visible:outline-2 ${period===p.value?'border-[#d8cbb7] bg-[#d8cbb7] text-black':'border-white/20 text-[#ddd]'}`}>{p.label}</button>)}</div>
      </fieldset>
      <p role="status" className="mt-3 text-xs text-[#aaa]">{count} matching {count===1?'record':'records'} in the loaded list.</p>
    </div>
    {groups.map(g=><BookingList key={g.period} title={g.title} rows={g.rows} empty={term?'No matching bookings.':g.empty}/>)}
    {(current.length===limit||past.length===limit)&&<p className="mt-3 text-xs text-[#aaa]">Search covers the loaded records only: up to {limit} today/future and {limit} past appointments.</p>}
  </>
}
