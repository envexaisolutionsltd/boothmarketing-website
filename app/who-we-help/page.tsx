import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { audiences } from '../../lib/audience'

export const metadata: Metadata = {
  title: 'Who We Help | Booth Marketing',
  description: 'Explore how practical automation can support business owners, sales leads and operations teams.',
  alternates: { canonical: '/who-we-help' },
}

export default function WhoWeHelp() {
  return <main className="booth-public redesign">
    <SiteHeader />
    <section className="rd-section rd-hero">
      <div className="booth-container">
        <p className="rd-kicker">Who we help</p>
        <h1 className="rd-page-title">Find the workflow that fits your team.</h1>
        <p className="rd-lead">These example profiles describe common situations in established B2B businesses. Your audit starts with your own process and priorities.</p>
        <nav className="rd-actions" aria-label="Audience profiles">{audiences.map(a => <a className="rd-text-link" key={a.id} href={'#' + a.id}>{a.role} <span aria-hidden="true">↓</span></a>)}</nav>
      </div>
    </section>
    {audiences.map((a, i) => <section className={'rd-section ' + (i % 2 === 0 ? 'rd-alt' : '')} id={a.id} key={a.id}>
      <div className="booth-container rd-persona">
        <div><p className="rd-kicker">0{i + 1} / {a.role}</p><h2>{a.title}</h2><p className="rd-lead">{a.concern}</p></div>
        <div className="rd-card"><p className="rd-index">Desired outcome</p><h3>{a.outcome}</h3><p className="rd-index mt-6">Illustrative workflow</p><p>{a.example}</p></div>
      </div>
    </section>)}
    <section className="rd-section"><div className="booth-container"><p className="rd-kicker">Next step</p><h2 className="rd-page-title">Tell us where work gets stuck.</h2><Link className="booth-primary mt-6" href="/automation-audit">Request an Automation Audit <ArrowRight size={17} /></Link></div></section>
    <SiteFooter />
  </main>
}
