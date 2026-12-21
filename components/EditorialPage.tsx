import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

type Entry = { title: string; description: string; detail?: string }

export default function EditorialPage({ label, title, intro, entries, sectionTitle, sectionLabel }: {
  label: string
  title: string
  intro: string
  entries: Entry[]
  sectionTitle: string
  sectionLabel: string
}) {
  return <main className="booth-public redesign">
    <SiteHeader />
    <section className="rd-section rd-hero">
      <div className="booth-container">
        <p className="rd-eyebrow"><span /> {label}</p>
        <h1 className="rd-page-title max-w-[850px]">{title}</h1>
        <p className="rd-lead">{intro}</p>
        <div className="rd-actions"><Link className="booth-primary" href="/automation-audit">Request an Automation Audit <ArrowRight size={17} /></Link><Link className="rd-text-link" href="/book">Book a call <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>
    <section className="rd-section">
      <div className="booth-container">
        <p className="rd-kicker">{sectionLabel}</p>
        <div className="rd-section-heading"><h2>{sectionTitle}</h2></div>
        <div className="rd-list">{entries.map((entry, i) => <article className="rd-list-row" key={entry.title}>
          <span className="rd-index">{String(i + 1).padStart(2, '0')}</span>
          <h3>{entry.title}</h3><div><p>{entry.description}</p>{entry.detail && <p className="rd-detail">{entry.detail}</p>}</div>
        </article>)}</div>
      </div>
    </section>
    <section className="rd-section rd-alt"><div className="booth-container"><p className="rd-kicker">Next step</p><h2 className="rd-page-title">Find your first opportunity.</h2><div className="rd-actions"><Link className="booth-primary" href="/automation-audit">Request an Automation Audit <ArrowRight size={17} /></Link><Link className="rd-text-link" href="/who-we-help">Who we help <ArrowUpRight size={16} /></Link></div></div></section>
    <SiteFooter />
  </main>
}
