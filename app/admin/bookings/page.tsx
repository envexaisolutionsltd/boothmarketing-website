import AdminShell from '@/components/admin/AdminShell'
import BookingLedger, { type Booking } from '@/components/admin/BookingLedger'
import { redirect } from 'next/navigation'
import { isAdminSession } from '@/lib/admin-session'
import { db } from '@/lib/db'
import { ukToday } from '@/lib/crm'

export const dynamic = 'force-dynamic'
export const revalidate = 0
const LIMIT = 100

export default async function Bookings() {
  if (!await isAdminSession()) redirect('/admin/login')
  const today = ukToday()
  let current: Booking[] = [], past: Booking[] = []
  let unavailable = false
  try {
    const table = await db()`SELECT to_regclass('public.bookings') AS table_name`
    if (!table[0]?.table_name) unavailable = true
    else {
      current = (await db()`SELECT id,booking_date::text AS date,booking_time AS time,name,email,company,notes FROM bookings WHERE booking_date>=${today}::date ORDER BY booking_date,booking_time LIMIT ${LIMIT}`) as unknown as Booking[]
      past = (await db()`SELECT id,booking_date::text AS date,booking_time AS time,name,email,company,notes FROM bookings WHERE booking_date<${today}::date ORDER BY booking_date DESC,booking_time DESC LIMIT ${LIMIT}`) as unknown as Booking[]
    }
  } catch { unavailable = true }
  return <AdminShell section="Bookings"><section className="mx-auto max-w-5xl">
    <h1 className="text-3xl font-semibold">Upcoming bookings</h1>
    <p className="mt-2 text-sm leading-6 text-[#aaa]">Confirmed native booking records. All dates and times are UK local time. Today's list includes appointments earlier today. This read-only view does not change appointments or lead stages.</p>
    {unavailable ? <p role="alert" className="mt-6 rounded-xl border border-red-800 p-4">Booking data is unavailable. Please try again later.</p> : <BookingLedger current={current} past={past} today={today} limit={LIMIT}/> }
  </section></AdminShell>
}
