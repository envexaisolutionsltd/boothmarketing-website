import { NextResponse, after } from 'next/server'
import { db, protectPrivateTable } from '@/lib/db'
import { bookingNotices, ensureNotificationSchema, enqueueNotices } from '@/lib/notification-outbox'
import { runNativeNotifications } from '@/lib/notification-worker'
export const maxDuration=60
import { clientIp,readJsonObject,jsonRequestError,rateLimit,safeText,sameOrigin } from '@/lib/security'

import { BOOKING_TIMEZONE, BOOKING_DURATION_MINUTES, bookingDates, isBookableSlot, availableBookingDays } from '@/lib/booking-calendar'

let bookingSchema:Promise<void>|undefined
function ensureTable(){
  if(!bookingSchema)bookingSchema=db().begin(async tx=>{
  await tx`SELECT pg_advisory_xact_lock(70938103)`
  await tx`CREATE TABLE IF NOT EXISTS bookings (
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
  await protectPrivateTable(tx,'bookings')
  }).then(()=>undefined).catch(e=>{bookingSchema=undefined;throw e})
  return bookingSchema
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

export async function POST(request:Request){
  try{
    if(!sameOrigin(request))return NextResponse.json({error:'Invalid request'},{status:403})
    const body=await readJsonObject(request,12_000)
    const gate=await rateLimit(`booking:${clientIp(request)}`,5,10*60*1000)
    if(!gate.ok)return NextResponse.json({error:'Too many attempts. Please try again shortly.'},{status:429})
    if(safeText(body.websiteCompany,100))return NextResponse.json({success:true})
    const name=safeText(body.name,120),email=safeText(body.email,200).toLowerCase(),company=safeText(body.company,160),notes=safeText(body.notes,1000),date=safeText(body.date,10),time=safeText(body.time,5)
    if(!name||!email||!company||!date||!time)return NextResponse.json({error:'Complete all required booking details.'},{status:400})
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:'Enter a valid email address.'},{status:400})
    if(!isBookableSlot(date,time))return NextResponse.json({error:'Choose one of the available dates and times.'},{status:400})
    await ensureTable()
    const id=crypto.randomUUID(),notices=bookingNotices({id,name,email,date,time})
    if(notices.length)await ensureNotificationSchema()
    try{await db().begin(async tx=>{await tx`INSERT INTO bookings(id,booking_date,booking_time,name,email,company,notes) VALUES(${id},${date},${time},${name},${email},${company},${notes})`;await enqueueNotices(tx,notices)})}catch(error){if((error as {code?:string})?.code==='23505')return NextResponse.json({error:'That time has just been booked. Please choose another.'},{status:409});throw error}
    if(notices.length)after(async()=>{await runNativeNotifications()})
    return NextResponse.json({success:true,date,time},{status:201})
  }catch(error){return jsonRequestError(error)??NextResponse.json({error:'Unable to complete the booking.'},{status:500})}
}
