import Link from 'next/link'
import { pageMetadata } from '@/lib/page-metadata'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { StudioButton, StudioPageHero } from '../../components/StudioSections'
import { ObjectionFAQ } from '../../components/BuyerStory'
import { objectionGroups } from '../../lib/buyer-messaging'

export const metadata = pageMetadata("/faq", "Website & AI automation FAQs", "Straight answers about costs, value, reliability, data and human oversight for owners of growing service businesses.")
export default function FAQPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Frequently asked questions" title="Your questions, answered." description="Practical answers about websites, automation, costs, value, risk and how we work."/>
 <section className="studio-section"><div className="studio-shell"><ObjectionFAQ groups={objectionGroups}/><p className="lean-demo-link">Not sure where to begin? <Link href="/guides/what-to-automate-first">Read our guide to choosing your first automation.</Link> If your website is not bringing in enquiries, <Link href="/guides/website-not-generating-enquiries">start with our website diagnostic guide.</Link></p></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Have a question about your business?</h2><div><p>Tell us what you need to improve.</p><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
