import type { Metadata } from 'next'
import { CheckCircle2 } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import WorkflowDemo from '../components/WorkflowDemo'
import { StudioButton, SectionHeading } from '../components/StudioSections'
import { ObjectionFAQ, WhyAI } from '../components/BuyerStory'

export const metadata: Metadata = {
 title: 'AI automation for growing UK service businesses | Booth Marketing',
 description: 'Stop losing enquiries, chasing quotes and wasting hours on repetitive admin. Booth Marketing builds AI automations around the work your business needs to get done.',
 alternates:{canonical:'/'},
}
export default function Page(){
 return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
  <section className="studio-hero"><div className="studio-shell studio-hero-grid">
   <div className="studio-hero-copy">
    <p className="studio-eyebrow"><span className="studio-red-dot"/>AI automation for growing businesses</p>
    <h1>Your business has grown.<br/><em>Your systems haven't.</em></h1>
    <p className="studio-lead">Missed enquiries, endless follow-ups and hours spent on admin. We build AI-powered workflows that help your existing team handle more work, without making you the bottleneck.</p>
    <div className="studio-actions"><StudioButton href="/automation-audit">Request a free audit</StudioButton></div>
    <p className="studio-hero-note"><CheckCircle2 size={15}/> No technical knowledge or commitment required.</p>
   </div><div className="studio-demo-anchor" id="workflow-demo"><WorkflowDemo/></div>
  </div></section>
  <WhyAI/>
  <section className="studio-section" id="approach"><div className="studio-shell">
   <SectionHeading eyebrow="How it works" title="Start small. Prove the value." description="We find the work costing your team time, test a solution and agree the costs before you commit to a build." link={{href:'/how-it-works',label:'Our process'}}/>
   <div className="studio-lean-steps">{[
    ['Audit','Identify where time and opportunities are being lost.'],
    ['Test','Compare costs and test a focused workflow with sample data.'],
    ['Build','Connect your tools, keep your team in control and agree support.'],
   ].map(([title,copy],i)=><article key={title} className="studio-detail-card"><p className="studio-eyebrow">0{i+1}</p><h3>{title}</h3><p>{copy}</p></article>)}</div>
  </div></section>
  <section className="studio-section" id="questions"><div className="studio-shell"><SectionHeading eyebrow="Common questions" title="Before you invest in AI." link={{href:'/faq',label:'All FAQs'}}/><ObjectionFAQ compact/></div></section>
  <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Find out where AI fits in your business.</h2><div><p>Tell us which process is slowing your team down. We'll help identify what is worth automating.</p><StudioButton href="/automation-audit">Request a free audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>
}
