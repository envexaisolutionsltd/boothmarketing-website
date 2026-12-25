import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import SectionHeading from './SectionHeading'

type Entry = { title: string; description: string; detail?: string }

export default function EditorialPage({ label, title, intro, entries, sectionTitle, sectionLabel }: {
  label: string; title: string; intro: string; entries: Entry[]; sectionTitle: string; sectionLabel: string
}) {
  return <main className="booth-public bs-site"><SiteHeader />
    <section className="bs-page-hero"><div className="booth-container">
      <p className="bs-label">{label}</p><h1>{title}</h1><p className="bs-copy">{intro}</p>
      <Link className="bs-primary" href="/automation-audit">Request an Automation Audit <ArrowUpRight size={17} /></Link>
    </div></section>
    <section className="bs-section"><div className="booth-container">
      <SectionHeading label={sectionLabel} title={sectionTitle} />
      <div className="bs-list">{entries.map((e, i) => <article key={e.title}>
        <span className="bs-number">0{i + 1}</span><div><h3>{e.title}</h3><p>{e.description}</p>{e.detail && <p className="bs-detail">{e.detail}</p>}</div>
      </article>)}</div>
    </div></section>
    <section className="bs-section bs-muted"><div className="booth-container">
      <SectionHeading label="Next step" title="Start with an Automation Audit." copy="We’ll review your process and discuss where automation could make sense." />
      <Link className="bs-primary" href="/automation-audit">Request an audit <ArrowRight size={17} /></Link>
    </div></section><SiteFooter />
  </main>
}
