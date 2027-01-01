import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { StudioButton, StudioPageHero } from '../../components/StudioSections'
import { ObjectionFAQ } from '../../components/BuyerStory'
import { objectionGroups } from '../../lib/buyer-messaging'

export const metadata:Metadata={title:'Website & AI automation FAQs: costs, value, risk & reliability | Booth Marketing',description:'Straight answers for owners of growing service businesses: why use AI, what it costs, how it affects staff, data, reliability and return on investment.',alternates:{canonical:'/faq'}}
export default function FAQPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Frequently asked questions" title="Your questions, answered." description="Practical answers about websites, automation, costs, value, risk and how we work."/>
 <section className="studio-section"><div className="studio-shell"><ObjectionFAQ groups={objectionGroups}/></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Have a question about your business?</h2><div><p>Tell us what you need to improve.</p><StudioButton href="/automation-audit">Request a free growth audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
