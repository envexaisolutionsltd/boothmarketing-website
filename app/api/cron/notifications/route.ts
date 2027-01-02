import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { runNativeNotifications } from '@/lib/notification-worker'
export const dynamic='force-dynamic'
export const maxDuration=60
const reply=(data:object,status:number)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}})
// Optional host scheduler; no schedule or secret is provisioned by this branch.
export async function GET(request:Request){
 const secret=process.env.CRON_SECRET
 if(!secret||secret.length<32||process.env.VERCEL_ENV==='preview'||process.env.NEXT_PUBLIC_BOOTH_PREVIEW==='true'||new URL(request.url).hostname==='alpha.boothmarketing.co.uk')return reply({error:'Disabled'},503)
 const expected=Buffer.from('Bearer '+secret),actual=Buffer.from(request.headers.get('authorization')||'')
 if(expected.length!==actual.length||!timingSafeEqual(expected,actual))return reply({error:'Unauthorised'},401)
 try{const summary=await runNativeNotifications();return reply(summary,summary.disabled?503:summary.failed?500:200)}catch{return reply({error:'Notifications unavailable'},503)}
}
