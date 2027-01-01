import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { runNativeNotifications } from '@/lib/notification-worker'
export const dynamic='force-dynamic'
export const maxDuration=60
// Optional host scheduler; no schedule or secret is provisioned by this branch.
export async function GET(request:Request){
 const secret=process.env.CRON_SECRET
 if(!secret||secret.length<32||new URL(request.url).hostname==='alpha.boothmarketing.co.uk')return NextResponse.json({error:'Disabled'},{status:503})
 const expected=Buffer.from('Bearer '+secret),actual=Buffer.from(request.headers.get('authorization')||'')
 if(expected.length!==actual.length||!timingSafeEqual(expected,actual))return NextResponse.json({error:'Unauthorised'},{status:401})
 const summary=await runNativeNotifications()
 return NextResponse.json(summary,{status:summary.disabled?503:summary.failed?500:200,headers:{'Cache-Control':'no-store'}})
}
