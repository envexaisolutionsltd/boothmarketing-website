import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronDown, CircleCheck, Mail, Search, CalendarDays } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { audiences } from '../lib/audience'
import AutomationROICalculator from '../components/AutomationROICalculator'

const challenges = [
  ['Missed enquiries', 'Interest arrives while your team is busy. Slow handovers leave the next step unclear.', 'Capture and route enquiries with the context needed for a timely response.'],
  ['Inconsistent follow-up', 'Prospect research and follow-ups depend on someone remembering the next action.', 'Prepare relevant outreach and track replies against agreed rules.'],
  ['Disconnected tools', 'Information is copied between inboxes, spreadsheets, calendars and the CRM.', 'Connect approved steps and flag exceptions for your team.'],
]

const services = [
  { icon: Search, title: 'Prospect discovery', copy: 'Research relevant businesses against your ideal customer profile and buying signals.' },
  { icon: Mail, title: 'Enquiries and outreach', copy: 'Prepare personalised outreach, qualify incoming requests and route replies for review.' },
  { icon: CalendarDays, title: 'Follow-up and booking', copy: 'Connect follow-up, scheduling and CRM updates around the way your team works.' },
]

const steps = [
  ['01', 'Discover', 'Map your current process and identify the most useful opportunity.'],
  ['02', 'Design', 'Prototype the workflow with clear approval and exception paths.'],
  ['03', 'Deliver', 'Build, test and agree ownership of the connected system.'],
]

export default function Page() {
  return <main className="booth-public redesign bm-editorial">
    <SiteHeader />
    <section className="bm-hero">
      <div className="bm-hero-inner">
        <p className="bm-label"><span /> Booth Marketing / AI automation</p>
        <h1>More qualified conversations.<br /><em>Less manual work.</em></h1>
        <p className="bm-hero-copy">We build practical AI workflows that help established B2B businesses find prospects, handle enquiries and turn interest into booked conversations.</p>
        <div className="bm-actions">
          <Link className="bm-button" href="/book">Book a call <ArrowUpRight size={17} /></Link>
          <a className="bm-outline" href="#services">Explore services <ArrowRight size={16} /></a>
        </div>
      </div>
      <a className="bm-scroll" href="#challenge" aria-label="Explore the page"><ChevronDown size={19} /></a>
    </section>
    <div className="bm-capabilities"><div className="booth-container">
      {['Prospect research', 'Lead qualification', 'Follow-up', 'Connected operations'].map(x => <span key={x}>{x}</span>)}
    </div></div>
    <section className="bm-section" id="challenge"><div className="booth-container">
      <p className="bm-label">01 / The challenge</p>
      <h2>Where does your business lose momentum?</h2>
      <div className="bm-challenges">{challenges.map(([title, problem, solution], i) => <article key={title}>
        <span className="bm-number">0{i + 1}</span><div><h3>{title}</h3><p>{problem}</p></div>
        <div className="bm-solution"><CircleCheck size={19} /><div><strong>How Booth helps</strong><p>{solution}</p></div></div>
      </article>)}</div>
    </div></section>
    <section className="bm-section bm-tinted" id="services"><div className="booth-container">
      <p className="bm-label">02 / Services</p><h2>Systems for the entire enquiry journey.</h2>
      <div className="bm-service-grid">{services.map(({icon: Icon, title, copy}, i) => <article className="bm-service" key={title}>
        <div className="bm-service-top"><Icon size={24} /><span className="bm-number">0{i + 1}</span></div>
        <h3>{title}</h3><p>{copy}</p>
      </article>)}</div>
      <Link className="bm-link" href="/what-we-automate">Explore all services <ArrowRight size={17} /></Link>
    </div></section>
    <section className="bm-section" id="audiences"><div className="booth-container">
      <p className="bm-label">03 / Who we help</p><h2>Built for the people behind growth.</h2>
      <div className="bm-audience-grid">{audiences.map(a => <article key={a.id}>
        <p className="bm-number">{a.role}</p><h3>{a.title}</h3><p>{a.concern}</p>
        <Link className="bm-link" href={'/who-we-help#' + a.id}>Explore this fit <ArrowUpRight size={16} /></Link>
      </article>)}</div>
    </div></section>
    <section className="bm-section bm-tinted" id="process"><div className="booth-container">
      <p className="bm-label">04 / The process</p><h2>From discovery to a working system.</h2>
      <div className="bm-steps">{steps.map(([n,t,c]) => <article key={n}><span className="bm-number">{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div>
      <Link className="bm-link" href="/how-it-works">See how we work <ArrowRight size={17} /></Link>
    </div></section>
    <section className="bm-section"><div className="booth-container">
      <p className="bm-label">05 / Explore</p><h2>See the workflow in practice.</h2>
      <p className="bm-section-copy">Explore illustrative examples with clear human review points, or estimate the time your team spends on repetitive work.</p>
      <Link className="bm-link" href="/prototypes">View workflow examples <ArrowRight size={17} /></Link>
      <details className="rd-calculator bm-calculator"><summary>Open the time calculator <ChevronDown size={18} /></summary><p className="rd-note">Illustrative estimates only. Actual outcomes depend on the workflow.</p><AutomationROICalculator /></details>
    </div></section>
    <SiteFooter />
  </main>
}
