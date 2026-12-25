import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ClipboardList, GitBranch, Layers3 } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import SectionHeading from '../components/SectionHeading'

const pains = [
  ['Missed enquiries', 'Your team is busy delivering work. New enquiries wait in the inbox and follow-up slips.'],
  ['Repeated admin', 'The same details move between spreadsheets, email and your CRM by hand.'],
  ['Unclear handovers', 'Nobody can see who owns the next step without asking a colleague.'],
]
const steps = [
  ['Understand', 'Map the process with the people who do the work.'],
  ['Identify', 'Find the bottlenecks and assess where automation could help.'],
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
    <section className="bs-hero">
      <div className="bs-hero-content">
        <p className="bs-label"><span className="bs-dot" /> AI automation for established businesses</p>
        <h1>Give your team time back for the work that matters.</h1>
        <p className="bs-hero-copy">Booth Marketing helps B2B businesses reduce repetitive admin, respond to enquiries and connect the tools their teams already use.</p>
        <div className="bs-actions"><Link className="bs-primary" href="/automation-audit">Request an Automation Audit <ArrowUpRight size={17} /></Link>
          <a className="bs-secondary" href="#how-it-works">See how it works <ArrowRight size={16} /></a></div>
      </div>
    </section>
    <section className="bs-section" id="who-it-is-for"><div className="booth-container">
      <SectionHeading label="Who it’s for" title="Built for the people running the business." copy="If you manage an established service business and your team spends too much time coordinating work, this is for you." />
      <div className="bs-fit-grid">
        <article className="bs-card"><h3><Check size={20} /> A good fit</h3><ul>{pains.map(([title, copy]) => <li key={title}><strong>{title}</strong><p>{copy}</p></li>)}</ul></article>
        <article className="bs-card"><h3>What you want to know</h3><p>Where could automation make a practical difference? What will it cost to maintain? How will people stay in control?</p>
          <Link className="bs-link" href="/who-we-help">Explore the buyer profile <ArrowRight size={16} /></Link></article>
      </div>
    </div></section>
    <section className="bs-section bs-muted" id="services"><div className="booth-container">
      <SectionHeading label="What we build" title="Practical systems for everyday work." />
      <div className="bs-grid">{systems.map(({icon: Icon, title, copy}) => <article className="bs-card" key={title}><Icon className="bs-icon" size={25} /><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <Link className="bs-link" href="/what-we-automate">Explore automation services <ArrowRight size={16} /></Link>
    </div></section>
    <section className="bs-section" id="how-it-works"><div className="booth-container">
      <SectionHeading label="How it works" title="A straightforward process." />
      <div className="bs-steps">{steps.map(([title, copy], i) => <article key={title}><span className="bs-number">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <Link className="bs-link" href="/how-it-works">Read about the process <ArrowRight size={16} /></Link>
    </div></section>
    <section className="bs-section bs-muted"><div className="booth-container bs-audit-callout">
      <SectionHeading label="The audit" title="Find your first automation opportunity." copy="Start with a free review of your current workflows. We’ll discuss what is worth exploring and you decide whether to continue." />
      <Link className="bs-primary" href="/automation-audit">Request an Automation Audit <ArrowUpRight size={17} /></Link>
    </div></section>
    <SiteFooter />
  </main>
}
