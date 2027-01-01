import AdminShell from '@/components/admin/AdminShell'
import { db } from '@/lib/db'
import { requireAdminSession } from '@/lib/admin-session'
import { notificationConfig } from '@/lib/notification-outbox'
import { headers } from 'next/headers'

export const dynamic='force-dynamic'
export const revalidate=0

export default async function Settings({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 await requireAdminSession()
 const params=await searchParams
 const c=notificationConfig()
 const h=await headers()
 const isAlpha=(h.get('host')||'').split(':')[0]==='alpha.boothmarketing.co.uk'
 let database=false,table=false
 let queue:Record<string,number>|null=null
 try{
  await db()`SELECT 1`;database=true
  const r=await db()`SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='leads' LIMIT 1`;table=r.length>0
  const exists=await db()`SELECT to_regclass('public.notification_outbox') AS name`
  if(exists[0]?.name){
   const rows=await db()`SELECT state,COUNT(*)::int AS count FROM notification_outbox GROUP BY state`
   queue=Object.fromEntries(rows.map(r=>[String(r.state),Number(r.count)]))
  }
 }catch{}
 const checks=[['Admin authentication',Boolean(process.env.ADMIN_PASSWORD)],['Database connection',database],['Leads table',table],['Email provider key configured',c.configured],['Internal notification inbox configured',Boolean(c.internal)]]
 const available=c.enabled&&c.configured&&!c.isolated&&!isAlpha&&database
 return <AdminShell section="Settings">
  <div className="mx-auto max-w-[900px]">
   <h1 className="text-[36px] font-semibold tracking-[-.05em]">Settings</h1>
   <p className="mt-2 text-sm text-[#929399]">Manage CRM system health and email notifications.</p>
   <section className="mt-7 overflow-hidden rounded-[18px] border border-white/[.075] bg-[#0d0f10]">
    <div className="border-b border-white/[.07] p-5"><h2 className="text-sm font-semibold">System health</h2></div>
    <div className="divide-y divide-white/[.06]">{checks.map(([name,ok])=><div key={String(name)} className="flex items-center justify-between gap-3 p-5"><span className="text-xs text-[#aaa]">{name}</span><span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] ${ok?'border-emerald-500/15 bg-emerald-500/[.05] text-emerald-300':'border-[#d92f3c]/20 bg-[#190f11] text-[#d1a3a8]'}`}>{ok?'Configured':'Needs attention'}</span></div>)}</div>
   </section>
   <section className="mt-4 rounded-[18px] border border-white/[.075] bg-[#0d0f10] p-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-sm font-semibold">Website email notifications</h2><span className={`rounded-full border px-3 py-1 text-[10px] ${available?'border-emerald-500/20 text-emerald-300':'border-white/10 text-[#aaa]'}`}>{available?'Enabled':'Disabled or unavailable'}</span></div>
    <p className="mt-2 text-sm text-[#aaa]">The website processes enquiries and booking confirmations directly through its email provider. No external workflow is required.</p>
    {queue?<div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{['pending','leased','sent','review'].map(state=><div key={state} className="rounded-xl border border-white/10 p-3"><p className="text-xs text-[#aaa]">{({pending:'Pending',leased:'Processing',sent:'Accepted',review:'Needs review'} as Record<string,string>)[state]}</p><p className="mt-2 text-2xl font-semibold">{queue?.[state]||0}</p></div>)}</div>:<p className="mt-4 text-sm text-[#aaa]">Queue not initialised or unavailable.</p>}
    {params.notificationRun==='complete'&&<p role="status" className="mt-4 text-sm text-emerald-300">Processing finished. Accepted: {Number(params.sent)||0}; waiting to retry: {Number(params.pending)||0}; needs review: {Number(params.review)||0}.</p>}
    {params.notificationRun==='failed'&&<p role="status" className="mt-4 text-sm text-amber-300">Processing encountered a problem. Check the queue and provider history before retrying.</p>}
    {params.notificationRun==='disabled'&&<p role="status" className="mt-4 text-sm text-amber-300">Delivery is not enabled or the provider key is unavailable.</p>}
    <form className="mt-5" method="post" action="/api/admin/notifications"><button disabled={!available} className="min-h-11 rounded-xl border border-white/15 bg-white/[.06] px-4 py-2 text-sm font-medium hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40">Process pending emails</button></form>
    <p className="mt-3 text-xs leading-5 text-[#aaa]">New submissions trigger processing automatically. Pending jobs can be processed here when due. Without a host scheduler, retries wait for a new submission or this button. Accepted means the provider received the request, not that the email reached the inbox. Review jobs are never automatically resent.</p>
    {!c.internal&&<p className="mt-3 text-xs leading-5 text-amber-300">No valid internal inbox is configured. Internal notifications will not be queued; enquiries and bookings remain visible in the CRM.</p>}
   </section>
   <section className="mt-4 rounded-[18px] border border-white/[.075] bg-[#0d0f10] p-5"><h2 className="text-sm font-semibold">Security</h2><p className="mt-2 text-xs leading-5 text-[#aaa]">Admin routes require a signed session. Credentials and database connection strings are never displayed here.</p></section>
  </div>
 </AdminShell>
}
