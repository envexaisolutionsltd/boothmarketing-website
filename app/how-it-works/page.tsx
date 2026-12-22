import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
import { ScanSearch, Braces, Rocket } from 'lucide-react'

export const metadata:Metadata={title:'How AI automation works for your business | Booth Marketing',description:'A free audit, a focused workflow test and an agreed implementation. Understand the cost, scope and human controls before committing.',alternates:{canonical:'/how-it-works'}}
const steps=[
 {name:'Find the opportunity',icon:ScanSearch,description:'We map the work, people and software involved in your biggest bottleneck. We establish what it costs in time and effort, then compare possible solutions.'},
 {name:'Test before you invest',icon:Braces,description:'If there is a worthwhile opportunity, we agree scope, costs and success measures. A focused prototype can demonstrate how a solution would work with sample data.'},
 {name:'Build and hand over',icon:Rocket,description:'We implement the agreed workflow, test important paths, document ownership and agree how your team will use it. Ongoing monitoring and support can be scoped separately.'},
] as const
export default function ApproachPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="How it works" title="A practical route from problem to solution." description="You don't need an AI strategy or a technical specification. Start with one process that is costing your team time."><StudioButton href="/automation-audit">Request a free audit</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><div className="studio-lean-steps">{steps.map(({name,description,icon:Icon},i)=><article key={name} className="studio-detail-card lean-solution"><div className="studio-icon"><Icon size={22}/></div><p className="studio-eyebrow">0{i+1}</p><h3>{name}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="studio-section studio-light" id="about"><div className="studio-shell"><SectionHeading eyebrow="About Booth Marketing" title="Technology follows the business." description="Founder-led by Jamie Booth, Booth Marketing helps growing UK service businesses put practical automation into everyday operations. We focus on commercial value, human oversight and clear ownership — not AI for the sake of it." link={{href:'/faq',label:'Costs, risks & FAQs'}}/></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Let's look at the work you're doing today.</h2><div><p>Your first audit is free. Any further work is agreed and priced separately.</p><StudioButton href="/automation-audit">Request a free audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
