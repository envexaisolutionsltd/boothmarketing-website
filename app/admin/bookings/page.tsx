import AdminShell from '@/components/admin/AdminShell'
import { db } from '@/lib/db'
import { ukToday } from '@/lib/crm'
export const dynamic='force-dynamic'
export const revalidate=0
type Booking={id:string;date:string;time:string;name:string;email:string;company:string}
export default async function Bookings(){
 let bookings:Booking[]=[];let unavailable=false
 try{
  const table=await db()`SELECT to_regclass('public.bookings') AS table_name`
  if(table[0]?.table_name) bookings=(await db()`SELECT id,booking_date::text AS date,booking_time AS time,name,email,company FROM bookings WHERE booking_date>=${ukToday()}::date ORDER BY booking_date,booking_time LIMIT 100`) as unknown as Booking[]
 }catch{unavailable=true}
 return <AdminShell section="Bookings"><section className="mx-auto max-w-5xl"><h1 className="text-3xl font-semibold">Upcoming bookings</h1><p className="mt-2 text-sm text-[#aaa]">Confirmed native booking records. All times are UK local time. This view does not change appointments or lead stages.</p>{unavailable?<p role="alert" className="mt-6 rounded-xl border border-red-800 p-4">Booking data is unavailable.</p>:<div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111315]">{bookings.length?bookings.map(b=><article key={b.id} className="grid gap-3 p-5 sm:grid-cols-[1fr_1.3fr]"><div><p className="font-semibold">{b.date} · {b.time}</p><p className="mt-1 text-xs text-[#aaa]">Confirmed booking</p></div><div className="min-w-0"><p className="font-semibold">{b.company}</p><p className="mt-1 break-all text-sm text-[#aaa]">{b.name} · {b.email}</p></div></article>):<p className="p-6 text-sm text-[#aaa]">No upcoming bookings.</p>}</div>}</section></AdminShell>
}
