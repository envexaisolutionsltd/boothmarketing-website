import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
export const metadata:Metadata={title:'About Booth Marketing | AI automation & business systems',description:'Founder-led Booth Marketing helps established businesses understand and implement practical AI automation.'}
export default function AboutPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="About Booth Marketing" title="Built for businesses. Not just technology." description="We believe AI is most useful when it solves a specific operational problem. Our work starts with how your business runs, and builds around what needs to improve."><StudioButton href="/automation-audit">Let's talk</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="What we believe" title="Practical before impressive."/><div className="studio-detail-grid">{[
 ['Understand first','Start with the processes, tools and people involved before deciding which technology belongs there.'],
 ['Automate selectively','Prioritise work where the practical benefit justifies the complexity and cost.'],
 ['Keep people in control','Preserve relationships, judgement and approvals when the outcome matters.'],
 ['Build for the business','Design connected, understandable systems that can be tested, documented and improved.'],
 ].map(([title,description])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Founder-led</p><h2>Jamie Booth.</h2></div><div><p>Diagnosis and implementation stay connected. We help established businesses find practical ways to apply AI and automation without requiring their teams to become technical experts.</p><StudioButton href="/how-it-works" secondary>Our approach</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
