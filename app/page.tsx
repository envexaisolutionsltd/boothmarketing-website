import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Workflow, Waypoints, ShieldCheck, BarChart3 } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import WorkflowDemo from '../components/WorkflowDemo'
import { StudioButton, SectionHeading, CapabilityCards, ProcessStrip } from '../components/StudioSections'
import { BuyerStory, ObjectionFAQ, WhyAI } from '../components/BuyerStory'

export const metadata: Metadata = {
  title: 'AI automation for growing UK service businesses | Booth Marketing',
  description: 'Spend less time chasing enquiries, copying data and managing routine admin. Booth Marketing designs connected AI workflows for owners of growing UK service businesses.',
  alternates:{canonical:'/'},
}
export default function Page() {
  return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
    <section className="studio-hero"><div className="studio-shell studio-hero-grid">
      <div className="studio-hero-copy">
        <p className="studio-eyebrow"><span className="studio-red-dot"/>AI automation for growing businesses</p>
        <h1>Your business has grown.<br/><em>Your systems haven't.</em></h1>
        <p className="studio-lead">If enquiries pile up, follow-ups slip and your team spends hours on admin, you don't necessarily need more people. You may need a better system. We design AI-powered workflows that give your team more room to do valuable work.</p>
        <div className="studio-actions"><StudioButton href="/automation-audit">Find what to automate</StudioButton><StudioButton href="#buyer-story" secondary>See if this is you</StudioButton></div>
        <p className="studio-hero-note"><CheckCircle2 size={15}/> A free initial audit. No technical knowledge or commitment required.</p>
      </div><WorkflowDemo/>
    </div><div className="studio-shell studio-hero-bottom"><span>For owners who want growth without more avoidable admin</span><div><span><Workflow size={15}/> Handle enquiries</span><span><Waypoints size={15}/> Connect tools</span><span><BarChart3 size={15}/> See the operation</span></div></div></section>
    <BuyerStory/>
    <WhyAI/>
    <section className="studio-section studio-capabilities" id="solutions"><div className="studio-shell">
      <SectionHeading eyebrow="How we help" title="Remove the friction holding your team back." description="Start with a problem you recognise. We identify what can be handled by predictable automation, where AI can help interpret information, and where people stay in control." link={{href:'/what-we-automate',label:'Explore solutions'}}/>
      <CapabilityCards/>
    </div></section>
    <section className="studio-section" id="approach"><div className="studio-shell">
      <SectionHeading eyebrow="Our approach" title="Start with one workflow. Prove it before scaling." description="You do not need to choose AI tools or know what to automate. We help you understand the problem, compare the business case and test the proposed system." link={{href:'/how-it-works',label:'See the process'}}/>
      <ProcessStrip/>
      <div className="studio-control-panel"><div className="studio-control-icon"><ShieldCheck size={26}/></div><div><h3>You stay in control.</h3><p>Scope, permissions, validation and human approvals are agreed around the work. We do not build unrestricted systems and hope they behave.</p></div><Link className="studio-inline-link" href="/prototypes">Try a simulation <ArrowUpRight size={16}/></Link></div>
    </div></section>
    <section className="studio-section" id="questions"><div className="studio-shell"><SectionHeading eyebrow="Common questions" title="If you're sceptical, good." description="A business decision deserves practical answers, not hype." link={{href:'/faq',label:'All FAQs'}}/><ObjectionFAQ compact/></div></section>
    <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Start with your business</p><h2>What would you change if you didn't have to handle everything yourself?</h2></div><div><p>Show us where work is getting stuck. We'll help you decide whether automation could make a worthwhile difference, before you pay for a build.</p><StudioButton href="/automation-audit">Request your free automation audit</StudioButton><p className="studio-footnote">A free initial conversation. No commitment required.</p></div></div></section>
  </main><SiteFooter/></div>
}
