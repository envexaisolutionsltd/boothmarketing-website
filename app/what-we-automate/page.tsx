import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { StudioButton, StudioPageHero } from '../../components/StudioSections'
import { Inbox, FileText, MessageSquare, Layers3, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export const metadata:Metadata={title:'AI automation solutions | Booth Marketing',description:'Practical solutions for missed enquiries, delayed follow-ups, repetitive admin and disconnected systems in growing UK service businesses.',alternates:{canonical:'/what-we-automate'}}
const solutions=[
 {id:'sales',icon:Inbox,title:'Enquiries & follow-ups',problem:'New enquiries get lost across inboxes and quotes depend on someone remembering to follow up.',steps:['Capture and classify new enquiries','Prepare CRM records and assign an owner','Flag outstanding quotes and prepare follow-ups'],control:'Your sales team decides who to contact and what to send.'},
 {id:'workflow',icon:FileText,title:'Documents & routine admin',problem:'Your team copies details between spreadsheets, documents and business software.',steps:['Extract defined fields from incoming documents','Validate completeness and flag exceptions','Prepare records for the next approved system'],control:'A person reviews uncertain or sensitive information.'},
 {id:'agent',icon:MessageSquare,title:'Customer & internal questions',problem:'Your staff keep answering the same questions or searching for information.',steps:['Retrieve relevant approved information','Prepare suggested responses','Route unusual or sensitive questions to a person'],control:'Your team owns customer relationships and approves important replies.'},
 {id:'infrastructure',icon:Layers3,title:'Connected tools & approvals',problem:'Updates are scattered across different systems, leaving you chasing progress.',steps:['Connect approved tools and records','Create summaries and alerts','Route defined exceptions for approval'],control:'You decide which information and permissions the workflow needs.'},
] as const
export default function SolutionsPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Solutions" title="What work could your team stop doing by hand?" description="Choose the problem you recognise. These examples show where a practical AI-assisted workflow could help your business."><StudioButton href="/automation-audit?focus=automation">Request a free growth audit</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><div className="studio-detail-grid lean-solution-grid">{solutions.map(({id,icon:Icon,title,problem,steps,control})=><article className="studio-detail-card lean-solution" key={id} id={id}><div className="studio-icon"><Icon size={24}/></div><h2>{title}</h2><p>{problem}</p><ul>{steps.map(step=><li key={step}>{step}</li>)}</ul><p className="lean-human-control"><ShieldCheck size={19}/><span>{control}</span></p></article>)}</div><p className="lean-demo-link">Want to see how this works? <Link href="/#workflow-demo">Try the interactive demo.</Link></p></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Start with the biggest bottleneck.</h2><div><p>Keep the tools that work. We'll help you decide whether AI, simpler automation or a process change makes sense.</p><StudioButton href="/automation-audit?focus=automation">Request a free growth audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
