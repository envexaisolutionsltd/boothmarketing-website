import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import WorkflowDemo from '../../components/WorkflowDemo'
import { ProjectCards, SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
export const metadata:Metadata={title:'AI workflow demos for service businesses | Booth Marketing',description:'Explore simulated workflows for enquiry qualification, follow-up, document processing and customer support.',alternates:{canonical:'/prototypes'}}
const examples=[
 ['An enquiry arrives while your team is busy','Prepare a structured enquiry record using agreed information and routing rules.','The person responsible decides fit and owns the conversation.'],
 ['Someone asks the same question again','Use approved knowledge to draft a response to a routine request.','Uncertain or sensitive cases stop for human review.'],
 ['A quote is ready but nobody chases it','Track agreed follow-up conditions and prepare the next action.','The salesperson controls timing, context and the relationship.'],
 ['A document needs retyping into another tool','Extract defined fields and prepare validated information for the next system.','Low-confidence data and exceptions stop for validation.'],
 ['You are asked for information the team already has','Retrieve relevant approved information with source context.','Owners define trusted sources and permissions.'],
]
export default function Prototypes(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="See it in action" title="What would your work look like without the repetitive parts?" description="Try three interactive simulations based on everyday challenges for growing service businesses. These are illustrative examples using simulated data, not real client implementations or guarantees."><StudioButton href="/automation-audit">Discuss your workflow</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell studio-example-layout"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Try it yourself</p><h2>Follow an enquiry, document or customer question.</h2><p>Choose the scenario closest to your problem, start the simulation and step through what happens. Notice where rules or AI prepare work, and where a human still decides.</p></div><WorkflowDemo/></div></section>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Illustrative workflows" title="Recognise one of these?"/><div className="studio-detail-grid">{examples.map(([title,flow,review])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{flow}</p><p className="mt-4"><strong className="text-[#f0a0a5]">Human review:</strong> {review}</p></article>)}</div></div></section>
 <section className="studio-section studio-light"><div className="studio-shell"><SectionHeading eyebrow="Earlier design & development" title="Independent website concepts." description="These design explorations demonstrate our approach to clear customer journeys. They are not commissioned projects, AI installations or evidence of performance." link={{href:'/work',label:'View design concepts'}}/><ProjectCards/></div></section>
 </main><SiteFooter/></div>}
