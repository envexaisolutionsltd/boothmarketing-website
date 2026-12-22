import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { ProcessStrip, SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
export const metadata:Metadata={title:'Our approach | Booth Marketing',description:'Discover our five-stage approach to identifying, prototyping, building and improving AI automation.'}
const details=[
 ['Diagnose','Map how work moves, where it slows down and which people and systems are involved.'],
 ['Prioritise','Compare likely value, speed to value, implementation complexity and risk before choosing a workflow.'],
 ['Prototype','Demonstrate the proposed process with test data, review points and clearly agreed success criteria.'],
 ['Build','Connect agreed systems, test the important paths, define permissions and document the workflow.'],
 ['Improve','Choose documented handover or ongoing support and monitoring, depending on the agreed scope.'],
]
export default function ApproachPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content"><StudioPageHero eyebrow="Our approach" title="Clarity before code." description="You do not need to arrive with a technology stack. Bring the business problem and we'll work through what is worth solving."><StudioButton href="/automation-audit">Start with an audit</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Our process" title="From friction to a working system."/><ProcessStrip/><div className="studio-detail-grid mt-6">{details.map(([title,description])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Working together" title="A practical partnership."/><div className="studio-detail-grid"><article className="studio-detail-card"><h3>Build &amp; handover</h3><p>We build, test and document the agreed automation, then hand it over to your team.</p></article><article className="studio-detail-card"><h3>Build &amp; maintain</h3><p>Where ongoing ownership matters, we agree the scope for support, monitoring and improvement.</p></article></div></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Bring us a process, not a technical specification.</h2><div><p>Our first conversation starts with the way your operation works today.</p><StudioButton href="/automation-audit">Book a consultation</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
