import Link from 'next/link'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import AdminShell from '@/components/admin/AdminShell'
import { getLeads, saveLead } from '@/lib/leads'
import { requireAdminSession } from '@/lib/admin-session'
import { safeText, isValidHttpUrl } from '@/lib/security'
export const dynamic='force-dynamic'
export default async function NewProspect({searchParams}:{searchParams:Promise<{error?:string}>}){
 const p=await searchParams
 async function create(form:FormData){
  'use server'
  await requireAdminSession()
  const company=safeText(form.get('company'),160),name=safeText(form.get('name'),120),email=safeText(form.get('email'),200).toLowerCase(),website=safeText(form.get('website'),500),notes=safeText(form.get('notes'),1500)
  const websiteUrl=website&&!/^https?:\/\//i.test(website)?'https://'+website:website
  if(!company||!email||!/^\S+@\S+\.\S+$/.test(email)||!isValidHttpUrl(websiteUrl))redirect('/admin/leads/new?error=invalid')
  const existing=(await getLeads()).find(l=>l.email.trim().toLowerCase()===email)
  if(existing)redirect('/admin/leads/new?error=duplicate')
  const id=crypto.randomUUID()
  await saveLead({id,company,name,email,websiteUrl,notes,source:'OUTBOUND_PROSPECT',status:'PROSPECT',enquiryType:'CONTACT',consent:false,doNotContact:false,createdAt:new Date().toISOString()})
  revalidatePath('/admin');revalidatePath('/admin/leads');revalidatePath('/admin/pipeline')
  redirect('/admin/leads/'+id)
 }
 const field='mt-2 w-full rounded-xl border border-white/15 bg-[#090a0b] px-3 py-3 text-base text-white'
 return <AdminShell section="Leads"><div className="mx-auto max-w-2xl"><Link href="/admin/leads" className="text-sm text-[#aaa]">← Back to CRM</Link><h1 className="mt-5 text-3xl font-semibold">Add outbound prospect</h1><p className="mt-3 text-sm leading-6 text-[#aaa]">Create a research record, not a lead or permission to contact. No email will be sent. Review suitability and contact rules before any outreach.</p>{p.error&&<p role="alert" className="mt-4 rounded-xl border border-red-700 p-4 text-sm">{p.error==='duplicate'?'A record using that email already exists. Review it in the CRM rather than creating a duplicate.':'Check the company, website and email.'}</p>}<form action={create} className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-[#111315] p-5"><label className="block text-sm">Business name<input name="company" required maxLength={160} className={field}/></label><label className="block text-sm">Contact name (optional)<input name="name" maxLength={120} className={field}/></label><label className="block text-sm">Business email<input name="email" type="email" required maxLength={200} className={field}/></label><label className="block text-sm">Website (optional)<input name="website" maxLength={500} className={field}/></label><label className="block text-sm">Source and research notes<textarea name="notes" rows={4} maxLength={1500} className={field}/></label><button className="min-h-12 w-full rounded-xl bg-[#efe3cf] font-semibold text-[#151515]">Save prospect</button></form></div></AdminShell>
}
