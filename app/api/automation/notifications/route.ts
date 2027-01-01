import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'
import { claimNotice, settleNotice } from '@/lib/notification-outbox'
export const runtime='nodejs'
export const dynamic='force-dynamic'
const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}})
export async function POST(request:Request){
 const secret=process.env.BOOTH_N8N_TOKEN
 if(process.env.NEXT_PUBLIC_BOOTH_PREVIEW==='true'||process.env.BOOTH_NOTIFICATIONS_ENABLED!=='true'||!secret||secret.length<32)return json({error:'Notification worker disabled'},503)
 const actual=Buffer.from(request.headers.get('authorization')||'')
 const expected=Buffer.from('Bearer '+secret)
 if(actual.length!==expected.length||!timingSafeEqual(actual,expected))return json({error:'Unauthorised'},401)
 try{
  const raw=await request.text()
  if(raw.length>4096)return json({error:'Request too large'},413)
  const body=JSON.parse(raw)
  if(body.action==='claim')return json({job:await claimNotice()})
  if(body.action==='settle'){
   const {id,leaseToken,outcome,providerId,error}=body
   if(typeof id!=='string'||id.length>120||typeof leaseToken!=='string'||!/^[0-9a-f-]{36}$/i.test(leaseToken)||!['sent','retry','review'].includes(outcome)||typeof providerId!=='string'||providerId.length>120||typeof error!=='string'||error.length>160||(outcome==='sent'&&!providerId))return json({error:'Invalid result'},400)
   const state=await settleNotice(id,leaseToken,outcome,providerId,error)
   return state?json({state}):json({error:'Lease no longer current'},409)
  }
  return json({error:'Invalid action'},400)
 }catch{return json({error:'Notification worker failed'},500)}
}
