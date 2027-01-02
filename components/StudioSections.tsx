import Link from 'next/link'
import { ArrowUpRight, Bot, Workflow, Target, Layers3, ScanSearch, ListChecks, Braces, Rocket, Settings2 } from 'lucide-react'
import type { ReactNode } from 'react'

export function StudioButton({ href, children, secondary = false }: {href:string; children:ReactNode; secondary?:boolean}) {
  return <Link href={href} className={`studio-button ${secondary ? 'studio-button-secondary' : 'studio-button-primary'}`}>{children}<ArrowUpRight size={17} aria-hidden="true"/></Link>
}
export function SectionHeading({eyebrow,title,description,link}:{eyebrow:string;title:string;description?:string;link?:{href:string;label:string}}) {
  return <div className="studio-section-heading"><div><p className="studio-eyebrow"><span className="studio-red-dot"/>{eyebrow}</p><h2>{title}</h2>{description && <p className="studio-section-description">{description}</p>}</div>{link && <Link className="studio-inline-link" href={link.href}>{link.label}<ArrowUpRight size={17}/></Link>}</div>
}
export const capabilities = [
 { title:'AI agents', icon:Bot, text:'Stop answering the same routine questions and manually sorting every enquiry. AI can prepare a useful first response using approved information, escalating when judgement matters.', examples:['Intelligent enquiry triage','Internal knowledge assistants','Drafting and classification'], visual:'agent' },
 { title:'Workflow automation', icon:Workflow, text:'Stop paying people to copy information between tools. Connect approved systems, validate incoming documents and route routine work without repeated handoffs.', examples:['Document and inbox processing','Data synchronisation','Approvals and notifications'], visual:'workflow' },
 { title:'Lead & sales systems', icon:Target, text:'Stop letting promising quotes wait until tomorrow. Make every new enquiry visible, assigned and ready for relevant follow-up without losing the relationship.', examples:['Enquiry capture and qualification','CRM updates and routing','Follow-up reminders'], visual:'sales' },
 { title:'Connected infrastructure', icon:Layers3, text:'Stop being the only person who knows what is happening. Connect information, surface exceptions and give your team a clearer view of the work.', examples:['Custom workflow integrations','Business dashboards and alerts','Maintainable, documented systems'], visual:'infrastructure' },
] as const
export function CapabilityCards({detailed=false}:{detailed?:boolean}) {
  return <div className="studio-capability-grid">{capabilities.map(({title,icon:Icon,text,examples,visual})=><article className="studio-capability" key={title} id={visual}>
    <div className="studio-capability-top"><div className="studio-icon"><Icon size={21} strokeWidth={1.65}/></div><Link className="studio-card-arrow" href={detailed?'/automation-audit':`/what-we-automate#${visual}`} aria-label={detailed?`Discuss ${title}`:`Learn about ${title}`}><ArrowUpRight size={19}/></Link></div>
    <h3>{title}</h3><p>{text}</p>
    <ul>{examples.map(example=><li key={example}>{example}</li>)}</ul>
  </article>)}</div>
}
export const projects=[
  {name:'Northstead Commercial Risk',category:'Commercial insurance · independent concept',image:'/work/northstead.png',href:'/work/northstead-commercial-risk'},
  {name:'Graft Haus Gym',category:'Fitness · independent concept',image:'/work/graft-haus.png',href:'/work/graft-haus-gym'},
  {name:'Purple Door Leeds',category:'Hospitality · independent concept',image:'/work/purple-door.png',href:'/work/purple-door-leeds'},
] as const
export function ProjectCards() {
  return <div className="studio-project-grid">{projects.map(project=><Link key={project.name} href={project.href} className="studio-project"><div className="studio-project-image"><img src={project.image.replace('.png','-720.webp')} srcSet={project.image.replace('.png','-720.webp')+' 720w, '+project.image.replace('.png','-1440.webp')+' 1440w'} alt={project.name+' independent website concept'} width={1440} height={900} sizes="(max-width: 700px) 90vw, (max-width: 960px) 45vw, 30vw" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top"/></div><div className="studio-project-body"><p>{project.category}</p><h3>{project.name}<ArrowUpRight size={18}/></h3></div></Link>)}</div>
}
export const processSteps=[
 {title:'Diagnose',text:'Find where time and opportunities are being lost.',icon:ScanSearch},
 {title:'Prioritise',text:'Compare likely value, cost and complexity.',icon:ListChecks},
 {title:'Prototype',text:'Test a proposed workflow with sample data.',icon:Braces},
 {title:'Build',text:'Connect tools, agree controls and document.',icon:Rocket},
 {title:'Improve',text:'Agree handover or ongoing support.',icon:Settings2},
] as const
export function ProcessStrip() {
  return <ol className="studio-process-grid">{processSteps.map(({title,text,icon:Icon},i)=><li key={title}><div className="studio-step-top"><Icon size={22} strokeWidth={1.6}/><span>{String(i+1).padStart(2,'0')}</span></div><h3>{title}</h3><p>{text}</p></li>)}</ol>
}
export function StudioPageHero({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string;children?:ReactNode}) {
  return <section className="studio-page-hero"><div className="studio-shell"><p className="studio-eyebrow"><span className="studio-red-dot"/>{eyebrow}</p><h1>{title}</h1><p className="studio-lead">{description}</p>{children && <div className="studio-actions">{children}</div>}</div></section>
}
