'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
const problems=[
 {key:'website',label:'Visitors rarely enquire',title:'Start with the website',body:'Review the offer, trust signals, mobile experience and the path to an enquiry.'},
 {key:'automation',label:'Enquiries or quotes go unanswered',title:'Start with enquiry handling',body:'Map how enquiries arrive, who owns follow-up and where the next action gets missed.'},
 {key:'admin',label:'Staff repeat the same admin',title:'Start with one repeatable workflow',body:'Identify what staff copy, sort or draft repeatedly and what needs human review.'},
 {key:'both',label:'Several of these are happening',title:'Start with a joined-up audit',body:'Map the entire enquiry journey and prioritise the biggest bottleneck before choosing a solution.'},
] as const
export default function GrowthDiagnostic(){
 const [selected,setSelected]=useState<typeof problems[number]['key']>('website')
 const result=problems.find(p=>p.key===selected)!
 return <div className="growth-diagnostic"><fieldset><legend>Which problem feels most familiar?</legend>{problems.map(p=><label key={p.key} className="growth-choice"><input type="radio" name="diagnostic" checked={selected===p.key} onChange={()=>setSelected(p.key)}/><span>{p.label}</span></label>)}</fieldset><div className="growth-diagnostic-result" aria-live="polite"><p className="studio-eyebrow">Suggested starting point</p><h3>{result.title}</h3><p>{result.body}</p><Link className="studio-button studio-button-primary" href={'/automation-audit?focus='+selected}>Request a free growth audit<ArrowUpRight size={17}/></Link></div></div>
}
