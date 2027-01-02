import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { runSecurityScan } from '@/lib/security-system'
export const dynamic='force-dynamic'
export const maxDuration=60
const reply=(data:object,status:number)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}})
export async function GET(request:Request){
 const secret=process.env.CRON_SECRET
 if(!secret||secret.length<32||process.env.VERCEL_ENV==='preview'||process.env.NEXT_PUBLIC_BOOTH_PREVIEW==='true'||new URL(request.url).hostname==='alpha.boothmarketing.co.uk')return reply({error:'Disabled'},503)
 const expected=Buffer.from('Bearer '+secret),actual=Buffer.from(request.headers.get('authorization')||'')
 if(actual.length!==expected.length||!timingSafeEqual(expected,actual))return reply({error:'Unauthorised'},401)
 try{const result=await runSecurityScan();return reply(result,result.state==='failed'?500:200)}catch{return reply({error:'Scan unavailable'},503)}
}
