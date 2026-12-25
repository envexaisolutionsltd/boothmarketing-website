import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'

export const metadata = { title: 'Automation FAQs | Booth Marketing', description: 'Answers about the audit, integration, data handling and human review.', alternates: { canonical: '/faq' } }

const questions = [
  ['Do I need to know what to automate?', 'No. Describe the work your team repeats and where handovers slow down. We can explore the opportunity together.'],
  ['What happens in an Automation Audit?', 'We review your current process, the people and tools involved, and the constraints. We then discuss practical opportunities and next steps.'],
  ['Is there a cost or commitment?', 'The initial audit is free and does not commit you to a build. Any further work would be scoped and agreed separately.'],
  ['Will this work with our existing software?', 'We assess the tools and available integrations first. Some connections may require changes or a different approach.'],
  ['Who can access our data?', 'Access and data handling need to be agreed for each workflow. We discuss permissions, retention and review requirements before implementation.'],
  ['Will AI replace our staff?', 'We focus on repeatable handling and keep people responsible for approvals, sensitive decisions and exceptions.'],
  ['How much time or money will we save?', 'That depends on the process, volume and implementation. We can estimate potential value during discovery and agree how to measure it.'],
  ['How long does a build take?', 'Timing depends on the agreed scope, integrations and testing. We discuss a delivery plan after understanding your process.'],
]

export default function FAQ() {
  return <main className="booth-public bs-site"><SiteHeader />
    <section className="bs-page-hero"><div className="booth-container"><p className="bs-label">Frequently asked questions</p><h1>Questions before you start.</h1><p className="bs-copy">Practical answers about the audit and what an automation project involves.</p></div></section>
    <section className="bs-section"><div className="booth-container bs-faq">
      {questions.map(([q, a]) => <details name="booth-faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <Link className="bs-primary" href="/automation-audit">Request an audit <ArrowRight size={17} /></Link>
    </div></section><SiteFooter />
  </main>
}
