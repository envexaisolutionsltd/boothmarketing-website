import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { audiences } from '../lib/audience'
import AutomationROICalculator from '../components/AutomationROICalculator'

const stages = [
  ['01', 'Identify fit', 'Research against agreed criteria'],
  ['02', 'Start a conversation', 'Prepare relevant outreach'],
  ['03', 'Qualify the reply', 'Route interest and exceptions'],
  ['04', 'Book the next step', 'Update the CRM and calendar'],
]

const examples = [
  ['Lead discovery', 'Find and organise relevant prospects around the signals your team already values.'],
  ['Enquiry response', 'Capture incoming requests and route them with the context your team needs.'],
  ['Follow-up and booking', 'Keep agreed follow-ups moving and pass ready conversations to the right person.'],
]

export default function Page() {
  return <main className="booth-public redesign">
    <SiteHeader />
    <section className="rd-hero">
      <div className="booth-container rd-hero-grid">
        <div className="rd-hero-copy">
          <p className="rd-eyebrow"><span /> AI automation for established businesses</p>
          <h1>Turn more interest into <em>qualified conversations.</em></h1>
          <p className="rd-lead">Booth Marketing helps B2B teams connect prospect research, outreach, enquiries and follow-up so fewer opportunities get lost between tools and people.</p>
          <div className="rd-actions">
            <Link className="booth-primary" href="/automation-audit">Request an Automation Audit <ArrowRight size={17} /></Link>
            <Link className="rd-text-link" href="/book">Book a call <ArrowUpRight size={16} /></Link>
          </div>
          <p className="rd-note">Start with your process. No technical preparation needed.</p>
        </div>
        <aside className="rd-flow" aria-label="Illustrative acquisition workflow">
          <div className="rd-flow-head"><span>Workflow / 001</span><span className="rd-live"><i /> Illustrative</span></div>
          <h2>From first signal to booked call</h2>
          <div className="rd-flow-stages">
            {stages.map(([n, title, copy]) => <div className="rd-stage" key={n}><span>{n}</span><div><strong>{title}</strong><p>{copy}</p></div><Check size={16} /></div>)}
          </div>
          <p className="rd-flow-foot">Human review at agreed decision points</p>
        </aside>
      </div>
    </section>
    <section className="rd-section">
      <div className="booth-container">
        <p className="rd-kicker">01 / Where we help</p>
        <div className="rd-section-heading"><h2>Start where opportunities stall.</h2><p>Choose a workflow to explore, from finding the right businesses to handling the next step.</p></div>
        <div className="rd-cards">
          {examples.map(([title, copy], i) => <article className="rd-card" key={title}><span className="rd-index">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <Link className="rd-text-link mt-6" href="/what-we-automate">Explore what we automate <ArrowRight size={16} /></Link>
      </div>
    </section>
    <section className="rd-section rd-alt">
      <div className="booth-container">
        <p className="rd-kicker">02 / Who we help</p>
        <div className="rd-section-heading"><h2>Built around your role.</h2><p>Different teams feel the friction in different places. Find the situation closest to yours.</p></div>
        <div className="rd-cards">
          {audiences.map((a, i) => <article className="rd-card" key={a.id}><span className="rd-index">0{i + 1} / {a.role}</span><h3>{a.title}</h3><p>{a.concern}</p><Link className="rd-text-link mt-5" href={'/who-we-help#' + a.id}>Explore this fit <ArrowUpRight size={16} /></Link></article>)}
        </div>
      </div>
    </section>
    <section className="rd-section">
      <div className="booth-container">
        <p className="rd-kicker">03 / How it works</p>
        <div className="rd-section-heading"><h2>Clarity before a build.</h2><p>We review the process, prioritise the opportunity and prototype the workflow before implementation.</p></div>
        <div className="rd-actions"><Link className="rd-text-link" href="/how-it-works">See the process <ArrowRight size={16} /></Link><Link className="rd-text-link" href="/prototypes">View workflow examples <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>
    <section className="rd-section rd-alt">
      <div className="booth-container">
        <p className="rd-kicker">04 / Time spent</p>
        <details className="rd-calculator"><summary>Explore the time spent on repetitive work <ChevronDown size={18} /></summary><p className="rd-note">Illustrative inputs only. Actual outcomes depend on the workflow.</p><AutomationROICalculator /></details>
      </div>
    </section>
    <SiteFooter />
  </main>
}
