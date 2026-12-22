import Link from 'next/link'
import BoothLogo from './BoothLogo'
const links=[['Solutions','/what-we-automate'],['How it works','/how-it-works'],['FAQs','/faq'],['Free audit','/automation-audit'],['Privacy','/privacy'],['Terms','/terms']] as const
export default function SiteFooter(){return <footer className="studio-footer"><div className="studio-shell studio-lean-footer"><div className="studio-footer-brand"><BoothLogo/><p>AI automation for growing UK service businesses.</p></div><nav aria-label="Footer navigation" className="studio-lean-footer-links">{links.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}</nav></div><div className="studio-shell studio-footer-bottom"><span>© {new Date().getFullYear()} Booth Marketing.</span><span>United Kingdom</span></div></footer>}
