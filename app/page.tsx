import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Workflow, Waypoints, ShieldCheck, BarChart3 } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import WorkflowDemo from '../components/WorkflowDemo'
import { StudioButton, SectionHeading, CapabilityCards, ProjectCards, ProcessStrip } from '../components/StudioSections'

export const metadata: Metadata = {
  title: 'Booth Marketing | AI automation & business systems',
  description: 'Booth Marketing builds practical AI agents, connected workflows and business systems around the way your team works.',
}

export default function Page() {
  return <div className="booth-public booth-studio">
    <SiteHeader />
    <main id="main-content">
      <section className="studio-hero">
        <div className="studio-shell studio-hero-grid">
          <div className="studio-hero-copy">
            <p className="studio-eyebrow"><span className="studio-red-dot" />AI automation & business systems</p>
            <h1>Intelligent systems.<br/><em>Exceptional businesses.</em></h1>
            <p className="studio-lead">We design and build AI-powered workflows that connect your tools, reduce manual work and help your team focus on growing the business.</p>
            <div className="studio-actions">
              <StudioButton href="/automation-audit">Book a consultation</StudioButton>
              <StudioButton href="/what-we-automate" secondary>Explore solutions</StudioButton>
            </div>
            <p className="studio-hero-note"><CheckCircle2 size={15} /> Built around your operations. Not the other way round.</p>
          </div>
          <WorkflowDemo />
        </div>
        <div className="studio-shell studio-hero-bottom"><span>From first enquiry to everyday operations</span><div><span><Workflow size={15}/> Automate</span><span><Waypoints size={15}/> Connect</span><span><BarChart3 size={15}/> Understand</span></div></div>
      </section>
      <section className="studio-section studio-capabilities" id="solutions">
        <div className="studio-shell">
          <SectionHeading eyebrow="What we build" title="Give your business room to grow." description="Practical systems that remove unnecessary handling, make information easier to use and keep your people in control." link={{href:'/what-we-automate',label:'All solutions'}} />
          <CapabilityCards />
        </div>
      </section>
      <section className="studio-section studio-light" id="work">
        <div className="studio-shell">
          <SectionHeading eyebrow="From concept to system" title="See the thinking behind the build." description="Explore illustrative workflows and independent design concepts. These are demonstrations of our approach, not claims of client results." link={{href:'/prototypes',label:'Explore workflows'}} />
          <ProjectCards />
        </div>
      </section>
      <section className="studio-section" id="approach">
        <div className="studio-shell">
          <SectionHeading eyebrow="How we work" title="Understand. Build. Improve." description="We start with your actual business, not a predetermined stack. From opportunity audit to implementation, every decision has a reason." link={{href:'/how-it-works',label:'Our approach'}} />
          <ProcessStrip />
          <div className="studio-control-panel"><div className="studio-control-icon"><ShieldCheck size={26}/></div><div><h3>Designed for human oversight.</h3><p>Clear permissions, approval points and exception handling are part of the workflow from day one.</p></div><Link className="studio-inline-link" href="/how-it-works">How we build <ArrowUpRight size={16}/></Link></div>
        </div>
      </section>
      <section className="studio-section studio-final">
        <div className="studio-shell studio-final-grid"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Start with a conversation</p><h2>What could your team do with more time?</h2></div><div><p>Tell us how your business works today. We'll identify where AI and automation may make a practical difference before you commit to a build.</p><StudioButton href="/automation-audit">Request an automation audit</StudioButton><p className="studio-footnote">No technical preparation or commitment needed.</p></div></div>
      </section>
    </main>
    <SiteFooter />
  </div>
}
