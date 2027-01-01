import { Check } from 'lucide-react'
import { objectionGroups } from '../lib/buyer-messaging'
import { SectionHeading } from './StudioSections'

type FAQProps={groups?:typeof objectionGroups;compact?:boolean}
export function ObjectionFAQ({groups=objectionGroups,compact=false}:FAQProps){
 return <div className="buyer-faq-groups">{groups.map(group=><section key={group.title} className="buyer-faq-group">{!compact&&<h3>{group.title}</h3>}<div>{(compact?group.questions.slice(0,1):group.questions).map(item=><details name="booth-faq" className="buyer-faq" key={item.q}><summary><span>{item.q}</span><span className="buyer-faq-plus" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></section>)}</div>
}

export function WhyAI(){
 return <section className="studio-section studio-light" id="solutions"><div className="studio-shell">
  <SectionHeading eyebrow="Why AI?" title="More work shouldn't mean more manual work." description="AI can read, classify and draft around the information your team already uses. Reliable automation handles predictable steps. Your people make the decisions." link={{href:'/what-we-automate',label:'Explore solutions'}}/>
  <div className="buyer-reason-grid buyer-light-cards">{[
   ['Stop missing opportunities','Enquiries wait in inboxes. Quotes go unchased.','Route new enquiries and prepare follow-ups for the right person.'],
   ['Give your team time back','Documents are retyped. Routine questions are answered repeatedly.','Prepare records, extract information and draft replies for review.'],
   ['Stop being the bottleneck','Staff rely on you for routine updates and approvals.','Connect your tools and flag the exceptions that need your attention.'],
  ].map(([title,problem,outcome])=><article className="studio-detail-card buyer-reason" key={title}><h3>{title}</h3><p>{problem}</p><div><Check size={18}/><p>{outcome}</p></div></article>)}</div>
 </div></section>
}
