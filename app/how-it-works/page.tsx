import { pageMetadata } from '@/lib/page-metadata'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
import { ScanSearch, Braces, Rocket } from 'lucide-react'

export const metadata = pageMetadata("/how-it-works", "How websites and AI automation work for your business", "A free audit, a focused prototype and an agreed implementation. Understand the cost, scope and human controls before committing.")
const steps=[
 {name:'Find the opportunity',icon:ScanSearch,description:'We review the customer journey, current website, people and software involved in your biggest bottleneck. We establish what it costs in time and effort, then compare possible solutions.'},
 {name:'Test before you invest',icon:Braces,description:'If there is a worthwhile opportunity, we agree the scope, build cost, expected running costs and success measures before paid work starts. A focused prototype can demonstrate how the solution would work with sample data.'},
 {name:'Build and hand over',icon:Rocket,description:'We implement the agreed website or workflow, test important paths, document ownership and agree how your team will use it. Ongoing monitoring and support can be scoped separately.'},
] as const
export default function ApproachPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="How it works" title="A practical route from problem to solution." description="You do not need a technical specification. Start with one problem: a website that underperforms, a missed enquiry or a process costing your team time."><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><div className="studio-lean-steps">{steps.map(({name,description,icon:Icon},i)=><article key={name} className="studio-detail-card lean-solution"><div className="studio-icon"><Icon size={22}/></div><p className="studio-eyebrow">0{i+1}</p><h3>{name}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="studio-section studio-light" id="about"><div className="studio-shell"><SectionHeading eyebrow="About Booth Marketing" title="Technology follows the business." description="Founder-led by Jamie Booth, Booth Marketing helps growing UK service businesses improve their websites and everyday operations. We focus on commercial value, human oversight and clear ownership, not technology for its own sake." link={{href:'/faq',label:'Costs, risks & FAQs'}}/></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Let's look at what is holding your business back.</h2><div><p>Your first audit is free. Any further work is agreed and priced separately.</p><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
