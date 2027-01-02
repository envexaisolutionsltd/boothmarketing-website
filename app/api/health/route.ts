import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

const requiredLeadColumns=['id','name','email','company','industry','team_size','challenge','status','enquiry_type','notes','website_url','opportunity_score','first_impression','trust_issues','conversion_issues','ux_issues','technical_issues','ai_search_issues','recommended_changes','outreach_angle','created_at','updated_at']
export async function GET(){
 const adminConfigured=Boolean(process.env.ADMIN_PASSWORD)
 try{
  await db()`SELECT 1`
  const rows=await db()`SELECT column_name FROM information_schema.columns WHERE table_schema='public' AND table_name='leads'`
  const columns=new Set(rows.map((row:any)=>String(row.column_name))),missingColumns=requiredLeadColumns.filter(column=>!columns.has(column)),leadsTableReady=rows.length>0&&missingColumns.length===0,ready=adminConfigured&&leadsTableReady
  return NextResponse.json({ready},{status:ready?200:503,headers:{'Cache-Control':'no-store'}})
 }catch{return NextResponse.json({ready:false},{status:503,headers:{'Cache-Control':'no-store'}})}
}
