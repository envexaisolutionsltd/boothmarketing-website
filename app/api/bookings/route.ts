import { NextResponse, after } from 'next/server'
import { db } from '@/lib/db'
import { bookingNotices, ensureNotificationSchema, enqueueNotices } from '@/lib/notification-outbox'
import { runNativeNotifications } from '@/lib/notification-worker'
export const maxDuration=60
import { clientIp,hasAllowedJsonSize,rateLimit,safeText,sameOrigin } from '@/lib/security'

import { BOOKING_TIMEZONE, BOOKING_DURATION_MINUTES, bookingDates, isBookableSlot, availableBookingDays } from '@/lib/booking-calendar'

async function ensureTable(){
  await db()`CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    booking_date DATE NOT NULL,
    booking_time TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(booking_date, booking_time)
  )`
}

export async function GET(){
  try{
    await ensureTable()
    const dates=bookingDates()
    const rows=await db()`SELECT booking_date::text AS date, booking_time AS time FROM bookings WHERE booking_date>=${dates[0]}::date AND booking_date<=${dates[dates.length-1]}::date`
    const taken=new Set(rows.map(r=>`${String(r.date)}|${String(r.time)}`))
    return NextResponse.json({timezone:BOOKING_TIMEZONE,durationMinutes:BOOKING_DURATION_MINUTES,dates:availableBookingDays(dates,taken)},{headers:{'Cache-Control':'no-store'}})
  }catch{return NextResponse.json({error:'Booking availability is temporarily unavailable.'},{status:500})}
}

async function sendEmail(to:string,subject:string,html:string){
  if(process.env.NEXT_PUBLIC_BOOTH_PREVIEW==='true'||process.env.VERCEL_ENV==='preview')return
  const key=process.env.RESEND_API_KEY
  const from=process.env.RESEND_FROM_EMAIL||'Booth Marketing <bookings@boothmarketing.co.uk>'
  if(!key)return
  await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],subject,html})})
}

export async function POST(request:Request){
  try{
    if(!sameOrigin(request))return NextResponse.json({error:'Invalid request'},{status:403})
    if(!hasAllowedJsonSize(request,12_000))return NextResponse.json({error:'Request too large'},{status:413})
    const gate=rateLimit(`booking:${clientIp(request)}`,5,10*60*1000)
    if(!gate.ok)return NextResponse.json({error:'Too many attempts. Please try again shortly.'},{status:429})
    const body=await request.json()
    if(safeText(body.websiteCompany,100))return NextResponse.json({success:true})
    const name=safeText(body.name,120),email=safeText(body.email,200).toLowerCase(),company=safeText(body.company,160),notes=safeText(body.notes,1000),date=safeText(body.date,10),time=safeText(body.time,5)
    if(!name||!email||!company||!date||!time)return NextResponse.json({error:'Complete all required booking details.'},{status:400})
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:'Enter a valid email address.'},{status:400})
    if(!isBookableSlot(date,time))return NextResponse.json({error:'Choose one of the available dates and times.'},{status:400})
    await ensureTable()
    const id=crypto.randomUUID(),notices=bookingNotices({id,name,email,date,time})
    if(notices.length)await ensureNotificationSchema()
    try{await db().begin(async tx=>{await tx`INSERT INTO bookings(id,booking_date,booking_time,name,email,company,notes) VALUES(${id},${date},${time},${name},${email},${company},${notes})`;await enqueueNotices(tx,notices)})}catch(error){if((error as {code?:string})?.code==='23505')return NextResponse.json({error:'That time has just been booked. Please choose another.'},{status:409});throw error}
    if(notices.length){after(async()=>{await runNativeNotifications()});return NextResponse.json({success:true,date,time},{status:201})}
    const safe=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c))
    const when=`${date} at ${time} (UK time, ${BOOKING_DURATION_MINUTES} minutes)`
    await Promise.allSettled([
      sendEmail(email,'Your Booth Marketing call is booked',`<p>Hi ${safe(name)},</p><p>Your Booth Marketing call is booked for <strong>${safe(when)}</strong>.</p><p>We look forward to speaking with you.</p>`),
      process.env.BOOKING_NOTIFICATION_EMAIL?sendEmail(process.env.BOOKING_NOTIFICATION_EMAIL,'New Booth Marketing booking',`<p><strong>${safe(name)}</strong> from ${safe(company)} booked ${safe(when)}.</p><p>${safe(email)}</p><p>${safe(notes)}</p>`):Promise.resolve()
    ])
    return NextResponse.json({success:true,date,time},{status:201})
  }catch{return NextResponse.json({error:'Unable to complete the booking.'},{status:500})}
}
