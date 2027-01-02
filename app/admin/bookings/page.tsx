import AdminShell from '@/components/admin/AdminShell'
import { redirect } from 'next/navigation'
import { isAdminSession } from '@/lib/admin-session'
import { db } from '@/lib/db'
import { ukToday } from '@/lib/crm'

export const dynamic = 'force-dynamic'
export const revalidate = 0
type Booking = { id: string; date: string; time: string; name: string; email: string; company: string }
const LIMIT = 100

function BookingList({title, rows, empty}: {title: string; rows: Booking[]; empty: string}) {
  return <section className="mt-6" aria-label={title}>
    <h2 className="text-xl font-semibold">{title}</h2>
    <div className="mt-3 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111315]">
      {rows.length ? rows.map(b => <article key={b.id} className="grid gap-3 p-5 sm:grid-cols-[1fr_1.3fr]">
        <div><p className="font-semibold"><time dateTime={b.date}>{b.date}</time> · {b.time}</p><p className="mt-1 text-xs text-[#aaa]">Confirmed booking record</p></div>
        <div className="min-w-0"><p className="break-words font-semibold">{b.company}</p><p className="mt-1 break-all text-sm text-[#aaa]">{b.name} · {b.email}</p></div>
      </article>) : <p className="p-6 text-sm text-[#aaa]">{empty}</p>}
    </div>
    {rows.length === LIMIT && <p className="mt-2 text-xs text-[#aaa]">Showing up to {LIMIT} records.</p>}
  </section>
}

export default async function Bookings() {
  if (!await isAdminSession()) redirect('/admin/login')
  const today = ukToday()
  let current: Booking[] = [], past: Booking[] = []
  let unavailable = false
  try {
    const table = await db()`SELECT to_regclass('public.bookings') AS table_name`
    if (!table[0]?.table_name) unavailable = true
    else {
      current = (await db()`SELECT id,booking_date::text AS date,booking_time AS time,name,email,company FROM bookings WHERE booking_date>=${today}::date ORDER BY booking_date,booking_time LIMIT ${LIMIT}`) as unknown as Booking[]
      past = (await db()`SELECT id,booking_date::text AS date,booking_time AS time,name,email,company FROM bookings WHERE booking_date<${today}::date ORDER BY booking_date DESC,booking_time DESC LIMIT ${LIMIT}`) as unknown as Booking[]
    }
  } catch { unavailable = true }
  return <AdminShell section="Bookings"><section className="mx-auto max-w-5xl">
    <h1 className="text-3xl font-semibold">Upcoming bookings</h1>
    <p className="mt-2 text-sm leading-6 text-[#aaa]">Confirmed native booking records. All dates and times are UK local time. Today's list includes appointments earlier today. This read-only view does not change appointments or lead stages.</p>
    {unavailable ? <p role="alert" className="mt-6 rounded-xl border border-red-800 p-4">Booking data is unavailable. Please try again later.</p> : <>
      <BookingList title="Today" rows={current.filter(b => b.date === today)} empty="No bookings today."/>
      <BookingList title="Future appointments" rows={current.filter(b => b.date > today)} empty="No upcoming bookings."/>
      <BookingList title="Past appointments" rows={past} empty="No past bookings."/>
      {current.length === LIMIT && <p className="mt-3 text-xs text-[#aaa]">Today and future appointments share a {LIMIT}-record limit.</p>}
    </>}
  </section></AdminShell>
}
