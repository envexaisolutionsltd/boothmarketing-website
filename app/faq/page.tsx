import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { StudioButton, StudioPageHero } from '../../components/StudioSections'
import { ObjectionFAQ } from '../../components/BuyerStory'
import { objectionGroups } from '../../lib/buyer-messaging'

export const metadata:Metadata={title:'AI automation FAQs: costs, value, risk & reliability | Booth Marketing',description:'Straight answers for owners of growing service businesses: why use AI, what it costs, how it affects staff, data, reliability and return on investment.',alternates:{canonical:'/faq'}}
export default function FAQPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Frequently asked questions" title="You have questions. You should." description="You have a business to run, a team to look after and customers who trust you. Here are the questions most owners should ask before investing in AI automation."/>
 <section className="studio-section"><div className="studio-shell"><ObjectionFAQ groups={objectionGroups}/></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Still not convinced?</h2><div><p>Bring your specific worries and the workflow you are considering. A sensible conversation is more useful than a generic sales pitch.</p><StudioButton href="/automation-audit">Ask us about your business</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
