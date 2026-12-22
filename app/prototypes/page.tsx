import type { Metadata } from 'next'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import WorkflowDemo from '../../components/WorkflowDemo'
import { ProjectCards, SectionHeading, StudioButton, StudioPageHero } from '../../components/StudioSections'
export const metadata:Metadata={title:'Automation demos & concept work | Booth Marketing',description:'Explore interactive AI workflow simulations and independent Booth Marketing design concepts.'}
const examples=[
 ['Lead qualification','Capture agreed details, apply clear qualification criteria and prepare a routed record.','A person reviews fit and owns the conversation.'],
 ['Customer enquiries','Find relevant approved information and draft a response to a routine request.','Uncertain or sensitive cases stop for human review.'],
 ['Sales follow-up','Track agreed follow-up conditions and prepare the next action.','The salesperson controls timing, context and the relationship.'],
 ['Document processing','Extract defined fields and prepare information for a connected system.','Low-confidence data and exceptions stop for validation.'],
 ['Internal knowledge','Retrieve relevant information from an approved knowledge set with source context.','Owners define trusted sources and permissions.'],
]
export default function Prototypes(){return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <StudioPageHero eyebrow="Our work" title="See the system before you build it." description="Explore working simulations and independent concepts. These demonstrations show our approach, not commissioned AI case studies or guaranteed outcomes."><StudioButton href="/automation-audit">Discuss your workflow</StudioButton></StudioPageHero>
 <section className="studio-section"><div className="studio-shell studio-example-layout"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>Try it yourself</p><h2>Follow the workflow from start to finish.</h2><p>Choose a scenario, start the simulation and step through each stage. Every example uses simulated data and illustrates where people stay involved.</p></div><WorkflowDemo/></div></section>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Illustrative workflows" title="More ways automation could work."/><div className="studio-detail-grid">{examples.map(([title,flow,review])=><article className="studio-detail-card" key={title}><h3>{title}</h3><p>{flow}</p><p className="mt-4"><strong className="text-[#f0a0a5]">Human review:</strong> {review}</p></article>)}</div></div></section>
 <section className="studio-section studio-light"><div className="studio-shell"><SectionHeading eyebrow="Design & development" title="Independent website concepts." description="Our earlier design explorations across different sectors. They are not commissioned projects or evidence of performance." link={{href:'/work',label:'View concept portfolio'}}/><ProjectCards/></div></section>
 </main><SiteFooter/></div>}
