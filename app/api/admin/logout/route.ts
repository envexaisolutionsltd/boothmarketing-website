import { NextResponse } from 'next/server'
import { sameOrigin } from '@/lib/security'

export async function POST(request: Request) {
  if(!sameOrigin(request,true))return NextResponse.json({error:'Invalid request'},{status:403})
  const response = NextResponse.redirect(new URL('/admin/login', request.url), 303)
  response.cookies.set('booth_admin_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  })
  response.headers.append('Set-Cookie','booth_admin_session=; Path=/admin; Max-Age=0; HttpOnly; SameSite=Strict'+(process.env.NODE_ENV==='production'?'; Secure':''))
  return response
}
