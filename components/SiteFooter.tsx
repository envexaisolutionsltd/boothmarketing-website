import Link from 'next/link'
import BoothLogo from './BoothLogo'

export default function SiteFooter() {
  return <footer className="bs-footer"><div className="booth-container">
    <div className="bs-footer-inner"><div><BoothLogo className="bs-logo" /><p>Practical AI automation for established businesses.</p></div>
      <nav aria-label="Footer navigation">
        {[['Who it’s for','/who-we-help'],['How it works','/how-it-works'],['Services','/what-we-automate'],['FAQ','/faq'],['About','/about'],['Request an audit','/automation-audit'],['Privacy','/privacy'],['Terms','/terms']].map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
    </div><p className="bs-copyright">© {new Date().getFullYear()} Booth Marketing</p>
  </div></footer>
}
