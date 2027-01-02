import { NextResponse } from 'next/server'
import { isAdminSession } from '@/lib/admin-session'
import { sameOrigin } from '@/lib/security'
import { runNativeNotifications } from '@/lib/notification-worker'
export const maxDuration=60
export async function POST(request:Request){
 if(!await isAdminSession()||!request.headers.get('origin')||!sameOrigin(request,true))return NextResponse.json({error:'Unauthorised'},{status:403})
 if(new URL(request.url).hostname==='alpha.boothmarketing.co.uk')return NextResponse.json({error:'Disabled on alpha'},{status:403})
 const summary=await runNativeNotifications()
 const url=new URL('/admin/settings',request.url)
 url.searchParams.set('notificationRun',summary.disabled?'disabled':summary.failed?'failed':'complete')
 url.searchParams.set('sent',String(summary.sent))
 url.searchParams.set('pending',String(summary.pending))
 url.searchParams.set('review',String(summary.review))
 return NextResponse.redirect(url,303)
}
