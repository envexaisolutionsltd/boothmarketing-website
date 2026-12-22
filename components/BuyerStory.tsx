import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, Check, Clock3 } from 'lucide-react'
import { buyerDay, objectionGroups } from '../lib/buyer-messaging'
import { SectionHeading, StudioButton } from './StudioSections'

export function BuyerStory() {
 return <section className="studio-section studio-light" id="buyer-story"><div className="studio-shell">
  <SectionHeading eyebrow="The cost of doing things manually" title="Does this sound familiar?" description="A growing service business can find itself dealing with the same problems every day. The workload grows, but the way the team handles it hasn't changed."/>
  <div className="buyer-story-grid">
    <article className="buyer-profile">
      <p className="studio-eyebrow"><span className="studio-red-dot"/>The owner's dilemma</p>
      <h3>You built a business. Not another job for yourself.</h3>
      <p>You're winning work, employing people and building a reputation. Yet too much of the day disappears into chasing updates, checking inboxes and answering questions your systems should already be able to handle.</p>
      <div className="buyer-goal"><strong>The outcome you want</strong><p>Grow without adding unnecessary administration or becoming the person every decision has to go through.</p></div>
      <p className="buyer-disclaimer">Illustrative process patterns. Your actual opportunities, costs and results depend on the way your business operates.</p>
    </article>
    <div className="buyer-day"><h3>Where the working day goes</h3>
      {buyerDay.map(item=><article key={item.time} className="buyer-day-row"><span className="buyer-time"><Clock3 size={14}/>{item.time}</span><div><h4>{item.problem}</h4><p>{item.impact}</p><p className="buyer-solution"><ArrowDownRight size={16}/><span>{item.solution}</span></p></div></article>)}
    </div>
  </div>
  <div className="buyer-story-bottom"><p>Your business may work differently. The starting point is the same: find the work that slows your team down before deciding which solution belongs there.</p><Link className="studio-inline-link" href="/what-we-automate">See how AI can help <ArrowUpRight size={17}/></Link></div>
 </div></section>
}

type FAQProps={groups?:typeof objectionGroups;compact?:boolean}
export function ObjectionFAQ({groups=objectionGroups,compact=false}:FAQProps){
 return <div className="buyer-faq-groups">{groups.map(group=><section key={group.title} className="buyer-faq-group"><h3>{group.title}</h3><div>{(compact?group.questions.slice(0,1):group.questions).map(item=><details className="buyer-faq" key={item.q}><summary><span>{item.q}</span><span className="buyer-faq-plus" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></section>)}</div>
}

export function WhyAI(){
 return <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="Why AI, why now?" title="More work should not mean more manual work." description="A growing business creates more enquiries, documents, handoffs and exceptions. Standard automation handles predictable steps. AI can help with the parts that require reading, classifying, summarising or drafting."/>
  <div className="buyer-reason-grid">{[
    ['Your margin','Routine work takes attention away from high-value client work.','Identify the actual time and cost of handling a process before investing.'],
    ['Your opportunities','A slow response or missed follow-up can leave good leads waiting.','Make every new enquiry visible, assigned and ready for a human decision.'],
    ['Your capacity','Growth can make the owner and a handful of key people the bottleneck.','Connect information and define approvals so your team can handle work with greater consistency.'],
  ].map(([title,problem,outcome])=><article className="studio-detail-card buyer-reason" key={title}><h3>{title}</h3><p>{problem}</p><div><Check size={18}/><p>{outcome}</p></div></article>)}</div>
  <div className="buyer-cost-note"><div><p className="studio-eyebrow">Illustrative calculation</p><div className="buyer-cost-value">15 hours / week</div></div><div><strong>Six people × 30 minutes of repetitive work × five days.</strong><p>That's 15 hours of current workload to investigate — not a promise of time saved. An audit establishes your real baseline; a test determines whether any improvement justifies its cost.</p></div></div>
  <div className="studio-control-panel"><div><h3>Not another tool for the sake of it.</h3><p>If simple rules, process changes or your existing software are enough, you may not need AI at all.</p></div><StudioButton href="/automation-audit">Find the bottleneck</StudioButton></div>
 </div></section>
}
