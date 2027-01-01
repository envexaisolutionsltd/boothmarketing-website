'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BoothLogo from './BoothLogo'

const links=[['Websites','/websites'],['AI automation','/what-we-automate'],['Our work','/work'],['How it works','/how-it-works'],['FAQs','/faq']] as const
export default function SiteHeader() {
  const path=usePathname()
  const [open,setOpen]=useState(false)
  const [alpha,setAlpha]=useState(false)
  const [ready,setReady]=useState(false)
  const button=useRef<HTMLButtonElement>(null)
  const nav=useRef<HTMLElement>(null)
  const preview=process.env.NEXT_PUBLIC_BOOTH_PREVIEW==='true'
  useEffect(()=>{setAlpha(window.location.hostname.toLowerCase()==='alpha.boothmarketing.co.uk');setReady(true)},[])
  useEffect(()=>setOpen(false),[path])
  useEffect(()=>{
    if(!open) return
    nav.current?.querySelector('a')?.focus()
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'){setOpen(false);button.current?.focus()}}
    const resize=()=>{if(window.matchMedia('(min-width: 960px)').matches)setOpen(false)}
    window.addEventListener('keydown',escape)
    window.addEventListener('resize',resize)
    return()=>{window.removeEventListener('keydown',escape);window.removeEventListener('resize',resize)}
  },[open])
  return <>
    <a className="studio-skip" href="#main-content">Skip to content</a>
    {(preview||alpha)&&<aside className="studio-preview-note" role="note">Design preview — no live submissions. Please use sample information only.</aside>}
    <header className="studio-header">
      <div className="studio-shell studio-header-inner">
        <BoothLogo className="studio-brand-image"/>
        <nav className="studio-nav" aria-label="Primary navigation">{links.map(([title,href])=><Link key={href} href={href} aria-current={path===href?'page':undefined}>{title}</Link>)}</nav>
        <Link className="studio-header-cta" href="/automation-audit">Free growth audit <ArrowUpRight size={16}/></Link>
        <button ref={button} type="button" className="studio-menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="studio-mobile-nav" disabled={!ready} onClick={()=>setOpen(v=>!v)}>{open?<X size={23}/>:<Menu size={23}/>}</button>
      </div>
      <nav ref={nav} id="studio-mobile-nav" className="studio-mobile-nav" aria-label="Mobile navigation" hidden={!open}>{links.map(([title,href])=><Link key={href} href={href} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{title}<ArrowUpRight size={17}/></Link>)}<Link href="/automation-audit" className="studio-button studio-button-primary" onClick={()=>setOpen(false)}>Request a free growth audit <ArrowUpRight size={17}/></Link></nav>
    </header>
  </>
}
