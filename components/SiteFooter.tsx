import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import BoothLogo from './BoothLogo'

const links = [
  ['Who we help', '/who-we-help'], ['Services', '/what-we-automate'],
  ['Workflow examples', '/prototypes'], ['How it works', '/how-it-works'],
  ['About', '/about'], ['FAQ', '/faq'], ['Privacy', '/privacy'], ['Terms', '/terms'],
]

export default function SiteFooter() {
  return <footer className="bm-footer">
    <div className="booth-container">
      <div className="bm-footer-cta"><div><p className="bm-label">Start a conversation</p><h2>What could work better in your business?</h2></div>
        <Link className="bm-button" href="/book">Book a call <ArrowUpRight size={17} /></Link>
      </div>
      <div className="bm-footer-links"><div><BoothLogo className="w-[120px]" /><p>Practical AI automation for established businesses.</p></div>
        <nav aria-label="Footer navigation">{links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav>
      </div>
      <p className="bm-copyright">© {new Date().getFullYear()} Booth Marketing</p>
    </div>
  </footer>
}
