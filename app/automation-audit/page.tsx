'use client'
import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'

const preview=process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true'
export default function AutomationAuditPage(){
 const[status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle')
 const[error,setError]=useState('')
 async function submit(e:FormEvent<HTMLFormElement>){
   e.preventDefault();setStatus('sending');setError('')
   const form=e.currentTarget
   if(preview){setStatus('success');form.reset();return}
   const f=new FormData(form)
   try{
     const res=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({enquiryType:'AUTOMATION_AUDIT',name:f.get('name'),company:f.get('company'),email:f.get('email'),phone:f.get('phone'),challenge:f.get('challenge'),consent:f.get('consent')==='on',websiteCompany:f.get('websiteCompany')})})
     const data=await res.json().catch(()=>({}))
     if(!res.ok)throw new Error(data.error||'Unable to submit your request.')
     setStatus('success');form.reset()
   }catch(err){setStatus('error');setError(err instanceof Error?err.message:'Unable to submit your request.')}
 }
 return <main className="booth-public min-h-screen"><SiteHeader/>
 <section id="main-content" className="booth-section"><div className="booth-container grid items-start gap-9 lg:grid-cols-[.85fr_1.15fr]">
 <div><p className="booth-kicker">Free automation audit</p><h1 className="booth-display booth-mobile-heading mt-5 max-w-[670px]">What is slowing your team down?</h1><p className="booth-copy mt-6 max-w-[570px] text-[16px] leading-7">Tell us about the work you want to improve. We'll help you decide if automation is worth exploring.</p><ul className="mt-6 space-y-3">{['Identify where time and opportunities are being lost','Find a practical starting point','No payment or commitment'].map(x=><li key={x} className="flex gap-3 text-[14px] text-[#bbb]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d92f3c]"/>{x}</li>)}</ul></div>
 <form onSubmit={submit} className="booth-panel p-5 sm:p-7">
 <input name="websiteCompany" className="hidden" tabIndex={-1} autoComplete="off"/>
 <div className="grid gap-4 sm:grid-cols-2"><Field name="name" label="Full name" required autoComplete="name"/><Field name="company" label="Business name" required autoComplete="organization"/><Field name="email" label="Work email" required type="email" autoComplete="email"/><Field name="phone" label="Phone (optional)" type="tel" autoComplete="tel"/></div>
 <label className="mt-4 block text-[12px] text-[#a2a3a8]">What would you like to improve? *<textarea required name="challenge" maxLength={1500} rows={5} className="mt-2 w-full p-3" placeholder="For example, we miss follow-ups or spend hours entering data. Please avoid sensitive customer information."/></label>
 <label className="mt-4 flex items-start gap-3 text-[11px] leading-5 text-[#aaa]"><input required name="consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0"/><span>I agree that Booth Marketing may use these details to assess my request and contact me. See the <a href="/privacy" className="text-[#ddd] underline underline-offset-2">privacy notice</a>.</span></label>
 {status==='success'&&<div role="status" className="mt-5 rounded-lg border border-emerald-500/20 bg-emerald-500/[.05] p-4 text-[12px] leading-6 text-emerald-200">{preview?'Preview complete. No information was transmitted or stored.':'Your audit request has been received. Booth Marketing can review your details and follow up.'}</div>}
 {status==='error'&&<div role="alert" className="mt-5 rounded-lg border border-[#d92f3c]/25 bg-[#190f11] p-4 text-[12px] leading-6 text-[#e1b4b8]">{error} Please try again.</div>}
 <button disabled={status==='sending'} className="booth-primary mt-5 inline-flex w-full items-center justify-center disabled:cursor-wait disabled:opacity-60">{status==='sending'?'Submitting...':preview?'Test audit form':'Request my free audit'}<ArrowRight className="ml-2 h-4 w-4"/></button>
 {preview&&<p className="mt-4 text-[11px] leading-5 text-[#aaa]">Design preview: sample information only. No data is sent.</p>}
 </form></div></section><SiteFooter/></main>
}
function Field({name,label,required=false,type='text',autoComplete}:{name:string;label:string;required?:boolean;type?:string;autoComplete?:string}){return <label className="text-[12px] text-[#a2a3a8]">{label}{required?' *':''}<input required={required} maxLength={type==='email'?200:type==='tel'?60:name==='name'?120:160} name={name} type={type} autoComplete={autoComplete} className="mt-2 min-h-[48px] w-full px-3"/></label>}
