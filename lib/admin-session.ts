import { cookies } from 'next/headers'
import { ADMIN_SESSION_KEY,validSession } from './admin-auth'
export async function isAdminSession(){
 if(process.env.NEXT_PUBLIC_BOOTH_PREVIEW==='true'||process.env.VERCEL_ENV==='preview')return false
 const jar=await cookies()
 return validSession(jar.get(ADMIN_SESSION_KEY)?.value,process.env.ADMIN_PASSWORD)
}
export async function requireAdminSession(){
 if(!await isAdminSession())throw new Error('Unauthorised admin request')
}
