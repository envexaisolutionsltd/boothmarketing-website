import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
export const metadata:Metadata={title:'About Booth Marketing | AI implementation for business owners',description:'Founder-led Booth Marketing helps growing UK service businesses identify practical AI opportunities and build controlled workflows.',alternates:{canonical:'/about'}}
export default function AboutPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="About Booth Marketing" title="For owners who want better systems, not more noise." description="You have customers, staff and a commercial operation to look after. We believe AI must earn its place inside that operation, rather than become another thing you have to learn and manage."><StudioButton href="/automation-audit">Tell us about your business</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Our principles" title="We start with your working day."/><div className="studio-detail-grid">{[
 ['Understand the business','Map where work gets stuck and what the team is trying to achieve. Technology follows the problem, not the other way around.'],
 ['Make a commercial decision','Compare the likely benefit of a workflow with its cost, complexity and ongoing responsibilities. Not every process needs AI.'],
 ['Keep people in control','Your customer relationships and important decisions belong to people. Agree which work AI can prepare, which rules can execute and where staff must review.'],
 ['Build for real operations','Test and document workflows, decide what happens when they fail, and make ownership clear.'],
 ].map(([title,description])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Founder-led</p><h2>Jamie Booth.</h2></div><div><p>Booth Marketing bridges the gap between hearing about AI and building something useful enough for a real business. We connect diagnosis and implementation so the conversation stays grounded in your team, your customers and the actual work.</p><StudioButton href="/how-it-works" secondary>See how we work</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
