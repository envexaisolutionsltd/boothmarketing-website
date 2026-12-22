import Link from 'next/link'
import BoothLogo from './BoothLogo'
import { ArrowUpRight } from 'lucide-react'
const groups=[
 {title:'Solutions',links:[['AI agents','/what-we-automate#agent'],['Workflow automation','/what-we-automate#workflow'],['Lead & sales systems','/what-we-automate#sales'],['Connected infrastructure','/what-we-automate#infrastructure']]},
 {title:'Booth Marketing',links:[['Our work','/prototypes'],['Design concepts','/work'],['Our approach','/how-it-works'],['About','/about'],['FAQs','/faq']]},
 {title:'Get in touch',links:[['Automation audit','/automation-audit'],['Book a consultation','/book'],['Privacy','/privacy'],['Terms','/terms']]},
]
export default function SiteFooter(){
  return <footer className="studio-footer"><div className="studio-shell studio-footer-grid"><div className="studio-footer-brand"><BoothLogo/><p>AI automation &amp; business systems.<br/>Built around your business.</p><Link className="studio-inline-link" href="/automation-audit">Start a conversation <ArrowUpRight size={15}/></Link></div>{groups.map(group=><div className="studio-footer-group" key={group.title}><h2>{group.title}</h2>{group.links.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}</div>)}</div><div className="studio-shell studio-footer-bottom"><span>© {new Date().getFullYear()} Booth Marketing.</span><span>United Kingdom</span></div></footer>
}
