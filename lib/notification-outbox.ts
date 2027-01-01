import { db } from './db'
import type { TransactionSql } from 'postgres'

type Message={from:string;to:string[];subject:string;text:string}
type Notice={id:string;message:Message}
export function notificationConfig(){
 const enabled=process.env.BOOTH_NOTIFICATIONS_ENABLED==='true'
 const from=process.env.BOOTH_NOTIFICATION_FROM?.trim()||''
 const internal=process.env.BOOTH_NOTIFICATION_EMAIL?.trim()||''
 const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(internal)
 // Fail closed: partial configuration does not silently replace existing booking emails.
 if(enabled&&(!from||!valid||!process.env.BOOTH_N8N_TOKEN||process.env.BOOTH_N8N_TOKEN.length<32))throw new Error('Notification configuration incomplete')
 return {enabled,from,internal}
}
export function enquiryNotices(lead:{id:string;name:string;email:string;company:string;consent?:boolean;source?:string}):Notice[]{
 if(lead.source==='OUTBOUND_PROSPECT')return []
 const c=notificationConfig()
 if(!c.enabled)return []
 const notices:Notice[]=[{id:'enquiry-'+lead.id+'-internal',message:{from:c.from,to:[c.internal],subject:'New Booth Marketing enquiry',text:`A new website enquiry is waiting for your review.\n\nOpen the private CRM: https://www.boothmarketing.co.uk/admin/leads/${lead.id}\n\nNo automated sales message has been sent.`}}]
 if(lead.consent)notices.push({id:'enquiry-'+lead.id+'-customer',message:{from:c.from,to:[lead.email],subject:'We received your Booth Marketing enquiry',text:`Hi ${lead.name},\n\nThank you for contacting Booth Marketing. We have received your enquiry and will review what you would like to improve.\n\nBooth Marketing`}})
 return notices
}
export function bookingNotices(b:{id:string;name:string;email:string;date:string;time:string}):Notice[]{
 const c=notificationConfig();if(!c.enabled)return []
 const when=b.date+' at '+b.time+' (UK time)'
 return [{id:'booking-'+b.id+'-customer',message:{from:c.from,to:[b.email],subject:'Your Booth Marketing call is booked',text:`Hi ${b.name},\n\nYour call is confirmed for ${when}. We look forward to speaking with you.\n\nBooth Marketing`}},{id:'booking-'+b.id+'-internal',message:{from:c.from,to:[c.internal],subject:'New Booth Marketing booking',text:`A call was booked for ${when}. Review the private calendar: https://www.boothmarketing.co.uk/admin/bookings`}}]
}
let schema:Promise<void>|undefined
export function ensureNotificationSchema(){
 if(!schema)schema=(async()=>{await db()`CREATE TABLE IF NOT EXISTS notification_outbox (
 id TEXT PRIMARY KEY, message JSONB NOT NULL, state TEXT NOT NULL DEFAULT 'pending',
 attempts INTEGER NOT NULL DEFAULT 0, available_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), lease_token TEXT, lease_until TIMESTAMPTZ,
 provider_id TEXT, last_error TEXT, sent_at TIMESTAMPTZ
 )`;await db()`CREATE INDEX IF NOT EXISTS notification_outbox_ready_idx ON notification_outbox(state,available_at)`})().catch(e=>{schema=undefined;throw e})
 return schema
}
export async function enqueueNotices(tx:TransactionSql,notices:Notice[]){
 for(const n of notices)await tx`INSERT INTO notification_outbox(id,message) VALUES(${n.id},${JSON.stringify(n.message)}::jsonb) ON CONFLICT(id) DO NOTHING`
}
export async function wakeNotificationWorker(){
 const url=process.env.BOOTH_N8N_WAKE_URL, secret=process.env.BOOTH_N8N_WAKE_SECRET
 if(!url||!secret)return
 try{const u=new URL(url);if(u.protocol!=='https:')return
 await fetch(u,{method:'POST',headers:{'X-Booth-Wake':secret,'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(1500),redirect:'error',cache:'no-store'})
 }catch{/* Scheduler recovers missed wake-ups. */}
}
export async function claimNotice(){
 await ensureNotificationSchema()
 const sql=db(),token=crypto.randomUUID()
 // Never automatically retry an ambiguous send beyond Resend's 24-hour idempotency window.
 await sql`UPDATE notification_outbox SET state='review',last_error='Retry window or attempt limit exhausted',lease_token=NULL,lease_until=NULL WHERE (state='pending' OR (state='leased' AND lease_until<=NOW())) AND (attempts>=5 OR created_at<=NOW()-INTERVAL '23 hours')`
 const rows=await sql`WITH candidate AS (SELECT id FROM notification_outbox WHERE (state='pending' OR (state='leased' AND lease_until<=NOW())) AND available_at<=NOW() AND attempts<5 AND created_at>NOW()-INTERVAL '23 hours' ORDER BY created_at,id FOR UPDATE SKIP LOCKED LIMIT 1)
 UPDATE notification_outbox o SET state='leased',lease_token=${token},lease_until=NOW()+INTERVAL '5 minutes',attempts=o.attempts+1 FROM candidate WHERE o.id=candidate.id RETURNING o.id,o.message,o.lease_token,o.attempts`
 return rows[0]?{id:rows[0].id,message:rows[0].message,leaseToken:rows[0].lease_token,attempts:rows[0].attempts}:null
}
export async function settleNotice(id:string,leaseToken:string,outcome:'sent'|'retry'|'review',providerId:string,error:string){
 await ensureNotificationSchema()
 const rows=await db()`UPDATE notification_outbox SET state=CASE WHEN ${outcome}='retry' AND attempts<5 AND created_at>NOW()-INTERVAL '23 hours' THEN 'pending' WHEN ${outcome}='sent' THEN 'sent' ELSE 'review' END, available_at=NOW()+INTERVAL '2 minutes',message=CASE WHEN ${outcome}='sent' THEN '{}'::jsonb ELSE message END,provider_id=NULLIF(${providerId},''),last_error=NULLIF(${error},''),sent_at=CASE WHEN ${outcome}='sent' THEN NOW() ELSE sent_at END,lease_token=NULL,lease_until=NULL WHERE id=${id} AND state='leased' AND lease_token=${leaseToken} RETURNING state`
 return rows[0]?.state??null
}
