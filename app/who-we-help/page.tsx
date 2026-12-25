import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import SectionHeading from '../../components/SectionHeading'
import { primaryBuyer as buyer } from '../../lib/audience'

export const metadata = { title: 'Who We Help | Booth Marketing', description: 'Explore the business situations where practical automation can help.', alternates: { canonical: '/who-we-help' } }

export default function WhoWeHelp() {
  return <main className="booth-public bs-site"><SiteHeader />
    <section className="bs-page-hero"><div className="booth-container"><p className="bs-label">Who it’s for</p><h1>For established businesses with busy teams.</h1><p className="bs-copy">Booth works with decision-makers who want to understand where automation can support their existing operation.</p></div></section>
    <section className="bs-section"><div className="booth-container">
      <SectionHeading label="A familiar situation" title="The business owner managing growth." copy={buyer.profile + ' ' + buyer.situation} />
      <div className="bs-fit-grid"><article className="bs-card"><h3>What you want</h3><p>{buyer.goal}</p></article>
      <article className="bs-card"><h3>Questions worth asking</h3><ul>{buyer.concerns.map(c => <li key={c}>{c}</li>)}</ul></article></div>
    </div></section>
    <section className="bs-section bs-muted"><div className="booth-container"><SectionHeading label="Your next step" title="Does this sound familiar?" copy="Your audit will focus on your own team, tools and priorities." />
      <Link className="bs-primary" href="/automation-audit">Request an Automation Audit <ArrowRight size={17} /></Link></div></section>
    <SiteFooter />
  </main>
}
