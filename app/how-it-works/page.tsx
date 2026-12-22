import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { ProcessStrip, SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
export const metadata:Metadata={title:'How to implement AI without disrupting your business | Booth Marketing',description:'Start with a free audit, diagnose operational friction, prioritise one workflow, prototype, build and improve with Booth Marketing.',alternates:{canonical:'/how-it-works'}}
const details=[
 ['Diagnose','Tell us where your team loses time, where enquiries wait and how the work currently moves. Map the tools, people and exceptions before discussing technology.'],
 ['Prioritise','Compare potential benefits with build complexity, running costs and risks. Establish a baseline for the workflow, such as time to handle an enquiry or follow-up completion.'],
 ['Prototype','Demonstrate the proposed process with test data and agreed success criteria. Identify what needs human review so you can see how the idea would work before a larger investment.'],
 ['Build','Connect the agreed systems, define permissions, test important paths, document the workflow and plan how the team will use it.'],
 ['Improve','Review the agreed measures against the baseline. Agree documented handover or ongoing support and improvement depending on the scope.'],
]
export default function ApproachPage(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Our approach" title="You run the business. We'll help map the system." description="No technical specification required. Bring us one repeatable process that's taking too much time and we'll work out whether AI or simpler automation is worth exploring."><StudioButton href="/automation-audit">Start with a free audit</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Our process" title="From operational problem to a tested workflow."/><ProcessStrip/><div className="studio-detail-grid mt-6">{details.map(([title,description])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Ownership" title="Know what you are investing in." description="Agree scope, pricing, running costs, responsibilities, system dependencies and success measures before paid implementation."/><div className="studio-detail-grid"><article className="studio-detail-card"><h3>Build &amp; handover</h3><p>We build, test and document the agreed automation, then hand it over with agreed responsibilities and dependencies.</p></article><article className="studio-detail-card"><h3>Build &amp; maintain</h3><p>Where ongoing ownership matters, agree the scope for support, monitoring and improvement separately.</p></article></div><div className="studio-actions"><StudioButton href="/faq" secondary>Read cost, risk and support FAQs</StudioButton></div></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Start with one problem, not an entire business rebuild.</h2><div><p>Tell us how the work happens today. A focused first conversation can help you decide the right next step.</p><StudioButton href="/automation-audit">Request an automation audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>}
