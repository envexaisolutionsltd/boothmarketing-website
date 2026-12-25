import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ClipboardList, GitBranch, Layers3 } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import SectionHeading from '../components/SectionHeading'
import AutomationFinder from '../components/AutomationFinder'
import AutomationROICalculator from '../components/AutomationROICalculator'
import ConversionFAQ from '../components/ConversionFAQ'
import AuditLink from '../components/AuditLink'

const steps = [
  ['Understand', 'Map the process with the people who do the work.'],
  ['Identify', 'Find bottlenecks and assess where automation could help.'],
  ['Recommend', 'Explain the options, constraints and next steps in plain English.'],
  ['Implement', 'If you choose to proceed, build and test the agreed workflow.'],
]
const systems = [
  { icon: ClipboardList, title: 'Enquiry handling', copy: 'Capture requests, collect the right details and route them to the right person.' },
  { icon: GitBranch, title: 'Lead follow-up', copy: 'Prepare relevant follow-ups and keep the next action visible in your CRM.' },
  { icon: Layers3, title: 'Connected operations', copy: 'Move approved information between tools and flag exceptions for review.' },
]

export default function Home() {
  return <main className="booth-public bs-site">
    <SiteHeader />
    <section className="bs-hero"><div className="bs-hero-content">
      <p className="bs-label"><span className="bs-dot" /> AI automation for established businesses</p>
      <h1>Give your team time back for the work that matters.</h1>
      <p className="bs-hero-copy">Booth Marketing helps B2B businesses reduce repetitive admin, respond to enquiries and connect the tools their teams already use.</p>
      <div className="bs-actions"><AuditLink className="bs-primary">Request an Automation Audit <ArrowUpRight size={17} /></AuditLink>
        <a className="bs-secondary" href="#workflow-finder">Find an opportunity <ArrowRight size={16} /></a></div>
    </div></section>
    <section className="bs-section" id="workflow-finder"><div className="booth-container">
      <SectionHeading label="Opportunity finder" title="Where could automation help?" copy="Choose a recurring problem to explore an example workflow and the human checks it might need." />
      <AutomationFinder />
    </div></section>
    <section className="bs-section bs-muted" id="services"><div className="booth-container">
      <SectionHeading label="What we build" title="Practical systems for everyday work." />
      <div className="bs-grid">{systems.map(({icon: Icon, title, copy}) => <article className="bs-card" key={title}><Icon className="bs-icon" size={25} /><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <Link className="bs-link" href="/what-we-automate">Explore automation services <ArrowRight size={16} /></Link>
    </div></section>
    <section className="bs-section" id="roi-calculator"><div className="booth-container">
      <SectionHeading label="Capacity calculator" title="Explore the potential value." copy="Adjust the assumptions to estimate time released and first-year value. Use your own figures for a more useful starting point." />
      <AutomationROICalculator />
    </div></section>
    <section className="bs-section bs-muted" id="who-it-is-for"><div className="booth-container">
      <SectionHeading label="Who it’s for" title="Built for the people running the business." copy="A good fit is an established B2B service business with repeatable work, several tools and a team that wants clearer handovers." />
      <div className="bs-fit-grid"><article className="bs-card"><h3><Check size={20} /> Signs of a good fit</h3>
        <ul><li><strong>Missed enquiries</strong><p>New requests wait in the inbox while the team delivers work.</p></li>
          <li><strong>Repeated admin</strong><p>Details move between spreadsheets, email and your CRM by hand.</p></li>
          <li><strong>Unclear handovers</strong><p>Ownership of the next step is hard to see.</p></li></ul></article>
        <article className="bs-card"><h3>What you want to know</h3><p>Where could automation make a practical difference? What will it cost to maintain? How will people stay in control?</p>
          <Link className="bs-link" href="/who-we-help">Explore the buyer profile <ArrowRight size={16} /></Link></article></div>
    </div></section>
    <section className="bs-section" id="how-it-works"><div className="booth-container">
      <SectionHeading label="How it works" title="A straightforward process." />
      <div className="bs-steps">{steps.map(([title, copy], i) => <article key={title}><span className="bs-number">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <Link className="bs-link" href="/how-it-works">Read about the process <ArrowRight size={16} /></Link>
    </div></section>
    <section className="bs-section bs-muted"><div className="booth-container">
      <SectionHeading label="Common questions" title="Before you get started." />
      <ConversionFAQ compact />
      <Link className="bs-link" href="/faq">Read all FAQs <ArrowRight size={16} /></Link>
    </div></section>
    <section className="bs-section"><div className="booth-container bs-audit-callout">
      <SectionHeading label="The audit" title="Find your first automation opportunity." copy="Start with a free review of your current workflows. We’ll discuss what is worth exploring and you decide whether to continue." />
      <div className="bs-actions"><AuditLink className="bs-primary">Request an Automation Audit <ArrowUpRight size={17} /></AuditLink>
        <Link className="bs-secondary" href="/book">Book a conversation <ArrowRight size={16} /></Link></div>
    </div></section>
    <SiteFooter />
  </main>
}
