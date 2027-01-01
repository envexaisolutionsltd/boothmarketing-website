import { NextResponse } from 'next/server'
import { getLeads } from '@/lib/leads'
import { isAdminSession } from '@/lib/admin-session'
import { csvCell } from '@/lib/crm'
export const dynamic='force-dynamic'
export async function GET(){
 if(!await isAdminSession())return NextResponse.json({error:'Unauthorised'},{status:401,headers:{'Cache-Control':'no-store'}})
 try{
  const leads=await getLeads()
  const header=['Submitted','Updated','Company','Name','Email','Website','Industry','Team size','Enquiry type','Status','Opportunity score','Challenge','Notes','Source','Owner','Next action','Due date','Do not contact','Requested contact consent']
  const rows=leads.map(l=>[l.createdAt,l.updatedAt,l.company,l.name,l.email,l.websiteUrl,l.industry,l.teamSize,l.enquiryType,l.status,l.opportunityScore,l.challenge,l.notes,l.source,l.owner,l.nextAction,l.nextActionDue,l.doNotContact?'Yes':'No',l.consent?'Yes':'No'])
  const body=[header,...rows].map(row=>row.map(csvCell).join(',')).join('\r\n')
  return new NextResponse(body,{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':`attachment; filename="booth-marketing-leads-${new Date().toISOString().slice(0,10)}.csv"`,'Cache-Control':'no-store'}})
 }catch{return NextResponse.json({error:'Unable to export leads.'},{status:500,headers:{'Cache-Control':'no-store'}})}
}
