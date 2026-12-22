import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { CapabilityCards, SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
import { ShieldCheck, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata={title:'AI automation solutions | Booth Marketing',description:'Explore AI agents, workflow automation, lead handling and connected business systems.'}
export default function SolutionsPage(){
 return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Solutions" title="Build the systems your business actually needs." description="We connect your processes, people and existing tools around the work that matters. Automation is a means to a better operation, not an end in itself."><StudioButton href="/automation-audit">Find the right solution</StudioButton><StudioButton href="/prototypes" secondary>See workflow examples</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Capabilities" title="Four ways to make work move better." description="Start with one valuable workflow or connect several. Scope and technology depend on the process, permissions and outcome you need."/><CapabilityCards detailed/></div></section>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Where we can help" title="From first enquiry to back-office operations."/><div className="studio-detail-grid">{[
 ['Sales & growth','Qualify incoming leads, prepare follow-ups and keep opportunity records up to date.','Enquiry capture|CRM routing|Follow-up preparation'],
 ['Customer experience','Answer routine requests using approved knowledge and route uncertain cases to the right person.','Support triage|Appointment handling|Customer updates'],
 ['Operations & admin','Reduce re-keying and routine document work, and keep internal handoffs clear.','Document extraction|Data movement|Internal handovers'],
 ['Management & reporting','Make approved operational information easier to retrieve and act on.','Reporting summaries|Defined alerts|Knowledge retrieval'],
 ].map(([title,copy,list])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{copy}</p><ul>{list.split('|').map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
 <div className="studio-control-panel"><div className="studio-control-icon"><ShieldCheck size={25}/></div><div><h3>Automation should remove handling, not judgement.</h3><p>Define when the system can act, when a person must approve and how exceptions are handled.</p></div><Link href="/how-it-works" className="studio-inline-link">Our approach <ArrowUpRight size={16}/></Link></div></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Start here</p><h2>Not sure which system you need?</h2></div><div><p>Describe the friction in your business. We'll help establish what's worth investigating.</p><StudioButton href="/automation-audit">Request an automation audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>
}
