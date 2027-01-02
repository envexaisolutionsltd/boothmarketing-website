import Link from 'next/link'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import { StudioButton, StudioPageHero, SectionHeading } from './StudioSections'
import { ArrowLeft } from 'lucide-react'
export default function ConceptDetail({name,sector,headline,description,image,decisions}:{name:string;sector:string;headline:string;description:string;image:string;decisions:readonly (readonly [string,string])[]}){
 return <div className="booth-public booth-studio"><SiteHeader/><main id="main-content">
 <div className="studio-shell pt-5"><Link href="/work" className="studio-inline-link"><ArrowLeft size={17}/> All independent concepts</Link></div>
 <StudioPageHero eyebrow={sector+' / Independent concept'} title={headline} description={description}/>
 <section className="studio-section growth-proof"><div className="studio-shell"><h2 className="text-2xl font-medium mb-5">{name}</h2><div className="growth-concept-image"><img src={image.replace('.png','-1440.webp')} srcSet={image.replace('.png','-720.webp')+' 720w, '+image.replace('.png','-1440.webp')+' 1440w'} alt={name+' independent website concept'} width={1440} height={900} sizes="(max-width: 768px) 94vw, 1200px" decoding="async" className="w-full h-auto"/></div><p className="mt-4 text-sm text-[#b4aeab]">An independent design concept created by Booth Marketing. Not a commissioned client project. No performance results are claimed.</p></div></section>
 <section className="studio-section"><div className="studio-shell"><SectionHeading eyebrow="The design decisions" title="Built around the buyer's decision."/><div className="studio-lean-steps">{decisions.map(([title,body])=><article key={title} className="studio-detail-card"><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
 <section className="studio-section studio-final"><div className="studio-shell studio-final-grid"><h2>Could your website work harder for you?</h2><div><p>We will help identify the improvements worth making to your own website and enquiry journey.</p><StudioButton href="/automation-audit?focus=website">Request a free growth audit</StudioButton></div></div></section>
 </main><SiteFooter/></div>
}
