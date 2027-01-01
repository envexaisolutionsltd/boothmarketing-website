import { headers } from 'next/headers'
import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { SectionHeading, StudioButton, StudioPageHero } from '@/components/StudioSections'
import { pageMetadata } from '@/lib/page-metadata'
import { boothMarketingPublic as company } from '@/lib/public-company'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host')?.split(':')[0].toLowerCase()
  const isAlpha = host === 'alpha.boothmarketing.co.uk' || process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true' || process.env.VERCEL_ENV === 'preview'
  return {
    ...pageMetadata('/agent-info', 'About our AI automation and website services', "What Booth Marketing does for UK service businesses, when its services fit, how projects are scoped and where to see examples."),
    robots: { index: !isAlpha, follow: !isAlpha },
  }
}

const serviceLinks = ['/automation-audit', '/#workflow-demo', '/what-we-automate', '/websites'] as const

export default function AgentInfoPage() {
  return <div className="booth-public booth-studio">
    <SiteHeader/>
    <main id="main-content">
      <StudioPageHero eyebrow="Company & service information" title="What Booth Marketing does and who we help." description={company.whatWeDo}>
        <StudioButton href="/automation-audit">Request a free growth audit</StudioButton>
      </StudioPageHero>
      <section className="studio-section"><div className="studio-shell">
        <SectionHeading eyebrow="Services" title="What we can help you improve."/>
        <div className="growth-service-grid">{company.primaryServices.map((service, i) => <article className="growth-service" key={service.name}>
          <h3><Link href={serviceLinks[i]}>{service.name}</Link></h3><p>{service.description}</p>
        </article>)}</div>
      </div></section>
      <section className="studio-section studio-light"><div className="studio-shell">
        <SectionHeading eyebrow="Business fit" title="When a project makes sense." description={company.idealCustomer}/>
        <div className="growth-service-grid">
          <article className="growth-service"><h3>Good starting points</h3><p>A service business already receives enquiries but struggles to capture, assign or follow them up; its website makes the offer difficult to understand; or staff repeatedly move information between systems.</p></article>
          <article className="growth-service"><h3>When a simpler solution is better</h3><p>If the process is unclear, there is not enough repeat work to justify automation, or the existing software already solves the problem, a process change or targeted website improvement may be a better first step.</p></article>
          <article className="growth-service"><h3>How we assess value</h3><p>We compare the time and cost of the current process with the proposed improvement, the implementation effort and running costs. We agree what success should look like before paid work begins.</p></article>
          <article className="growth-service"><h3>What stays under your control</h3><p>We agree which systems are connected, what data is used, and where your team needs to review or approve work. We do not promise a fully autonomous system or a fixed outcome before discovery.</p></article>
        </div>
      </div></section>
      <section className="studio-section"><div className="studio-shell">
        <SectionHeading eyebrow="Process" title="From diagnosis to delivery." link={{href:'/how-it-works',label:'How we work'}}/>
        <ol className="studio-lean-steps">{company.process.map(item => <li key={item.step} className="studio-detail-card lean-solution"><h3>{item.name}</h3><p>{item.description}</p></li>)}</ol>
      </div></section>
      <section className="studio-section"><div className="studio-shell">
        <SectionHeading eyebrow="Examples and evidence" title="Inspect the approach before you commit." description="The portfolio contains independent website design concepts, and our interactive workflow is a simulation using sample data. Neither is represented as a commissioned project or a measured client result."/>
        <div className="growth-service-grid">
          <article className="growth-service"><h3><Link href="/work">Website design concepts</Link></h3><p>See how the approach can be applied to commercial insurance, fitness and hospitality.</p></article>
          <article className="growth-service"><h3><Link href="/#workflow-demo">Interactive workflow example</Link></h3><p>See how an enquiry can move through an AI-assisted workflow with a person retaining oversight.</p></article>
          <article className="growth-service"><h3><Link href="/guides/what-to-automate-first">What to automate first</Link></h3><p>A practical guide to choosing a workflow, estimating time saved and testing a focused improvement.</p></article>
          <article className="growth-service"><h3><Link href="/guides/website-not-generating-enquiries">Why website enquiries are low</Link></h3><p>Identify whether traffic, positioning, mobile usability or follow-up is the bottleneck.</p></article>
          <article className="growth-service"><h3><Link href="/faq">Costs, compatibility and safeguards</Link></h3><p>Read practical answers about implementation, ongoing costs, ownership and human oversight.</p></article>
          <article className="growth-service"><h3><Link href="/how-it-works#about">About Booth Marketing</Link></h3><p>Read about the business, its founder-led approach and how it works with UK service businesses.</p></article>
        </div>
      </div></section>
      <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Start with a problem worth solving.</h2><div><p>{company.engagementNote}</p><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div></div></section>
    </main>
    <SiteFooter/>
  </div>
}
