import { pageMetadata } from '@/lib/page-metadata'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Globe2, Workflow } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import WorkflowDemo from '../components/WorkflowDemo'
import { StudioButton, SectionHeading, ProjectCards } from '../components/StudioSections'
import { ObjectionFAQ } from '../components/BuyerStory'
import GrowthDiagnostic from '../components/GrowthDiagnostic'
import AutomationROICalculator from '../components/AutomationROICalculator'

export const metadata = {
  ...pageMetadata("/", "Conversion websites & AI automation for UK service businesses", "More enquiries. Less admin. Booth Marketing builds conversion-focused websites and practical connected workflows for growing service businesses."),
  other: { 'business-profile-verification': '3nUik_yzm6XHsW2Cw5sdUQkkbh7jw8zr5hH7jXtH2xg' },
}
export default function Page(){
 return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
  <section className="studio-hero growth-hero"><div className="studio-shell studio-hero-grid">
   <div className="studio-hero-copy">
    <p className="studio-eyebrow"><span className="studio-red-dot"/>Websites & AI automation for service businesses</p>
    <h1>More enquiries.<br/><em>Less admin.</em></h1>
    <p className="studio-lead">We help UK service businesses capture and follow up enquiries through websites and workflows that work together.</p>
    <div className="studio-actions"><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div>
    <p className="studio-hero-note"><CheckCircle2 size={15}/> Keep the systems that work. Start with one problem.</p>
   </div><div className="studio-demo-anchor" id="workflow-demo"><WorkflowDemo/></div>
  </div><div className="studio-shell growth-journey" aria-label="The customer journey"><span>Visit</span><span>Enquire</span><span>Follow up</span><span>Win work</span></div></section>
  <section className="studio-section"><div className="studio-shell">
   <SectionHeading eyebrow="Where growth gets stuck" title="Your marketing and your systems should work together." description="A strong referral can still be lost to an unclear website. A great enquiry can still sit unanswered. We look at the whole journey, not just one tool."/>
   <div className="growth-service-grid">
    <article className="growth-service"><Globe2 size={29} strokeWidth={1.5}/><h3>Turn interest into enquiries.</h3><p>Conversion-focused websites that explain what you do, build trust and make contacting you straightforward.</p><Link href="/websites" className="studio-inline-link">Explore websites <ArrowUpRight size={17}/></Link></article>
    <article className="growth-service"><Workflow size={29} strokeWidth={1.5}/><h3>Turn enquiries into action.</h3><p>Connected workflows that organise requests, prepare follow-ups and reduce repetitive tasks while your people stay in control.</p><Link href="/what-we-automate" className="studio-inline-link">Explore AI automation <ArrowUpRight size={17}/></Link></article>
   </div>
  </div></section>
  <section className="studio-section growth-proof"><div className="studio-shell">
   <SectionHeading eyebrow="Selected work" title="See the thinking in action." description="Independent website concepts, not commissioned client projects or measured results." link={{href:'/work',label:'Explore our work'}}/><ProjectCards/>
  </div></section>
  <section className="studio-section"><div className="studio-shell">
    <SectionHeading eyebrow="Find your starting point" title="Where are you losing opportunities?" description="Answer a few questions to identify a useful area to discuss. Your answers stay in your browser unless you choose to submit the audit form."/>
    <GrowthDiagnostic/>
  </div></section>
  <section className="studio-section growth-proof"><div className="studio-shell">
   <SectionHeading eyebrow="Capacity calculator" title="What could less manual work mean for your team?" description="Adjust the assumptions to explore the potential value of time released. This is an illustration, not a promise of savings."/>
   <AutomationROICalculator/>
  </div></section>
  <section className="studio-section" id="approach"><div className="studio-shell">
   <SectionHeading eyebrow="How it works" title="Start small. Prove the value." description="Understand the problem, see a proposed solution, then decide whether to invest." link={{href:'/how-it-works',label:'Our process'}}/>
   <div className="studio-lean-steps">{[
    ['Audit','Identify where confidence, time or opportunities are being lost.'],
    ['Prototype','See a proposed improvement and agree the scope and costs.'],
    ['Build','Implement, test and hand over the agreed solution.'],
   ].map(([title,copy])=><article key={title} className="studio-detail-card"><h3>{title}</h3><p>{copy}</p></article>)}</div>
  </div></section>
  <section className="studio-section" id="questions"><div className="studio-shell"><SectionHeading eyebrow="Common questions" title="Before you commit." link={{href:'/faq',label:'All FAQs'}}/><ObjectionFAQ compact/></div></section>
  <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Build a business that is easier to buy from.</h2><div><p>Show us where enquiries or follow-ups are getting stuck. We will help identify one improvement worth making first.</p><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>
}
