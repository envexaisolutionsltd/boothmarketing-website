import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import ConversionFAQ from '../../components/ConversionFAQ'

export const metadata = { title: 'Automation FAQs | Booth Marketing', description: 'Answers about the audit, integration, data handling and human review.', alternates: { canonical: '/faq' } }

export default function FAQ() {
  return <main className="booth-public bs-site"><SiteHeader />
    <section className="bs-page-hero"><div className="booth-container"><p className="bs-label">Frequently asked questions</p><h1>Questions before you start.</h1><p className="bs-copy">Practical answers about the audit and what an automation project involves.</p></div></section>
    <section className="bs-section"><div className="booth-container">
      <ConversionFAQ />
      <Link className="bs-primary" href="/automation-audit">Request an audit <ArrowRight size={17} /></Link>
    </div></section><SiteFooter />
  </main>
}
