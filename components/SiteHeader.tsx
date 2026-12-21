'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'
import BoothLogo from './BoothLogo'

const links = [
  ['Who We Help', '/who-we-help'],
  ['Services', '/what-we-automate'],
  ['Workflow Examples', '/prototypes'],
  ['How It Works', '/how-it-works'],
  ['About', '/about'],
  ['FAQ', '/faq'],
] as const

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [isAlpha, setIsAlpha] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsAlpha(window.location.hostname.toLowerCase() === 'alpha.boothmarketing.co.uk')
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    close.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key !== 'Tab' || !dialog.current) return
      const items = Array.from(dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
      if (!items.length) return
      if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault()
        items[items.length - 1].focus()
      } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
        event.preventDefault()
        items[0].focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
      trigger.current?.focus()
    }
  }, [open])

  return <>
    {isAlpha && <aside className="booth-staging-banner" role="note">This is a staging environment — do not submit real information</aside>}
    <header className="bm-nav-wrap">
      <div className="bm-nav">
        <button ref={trigger} className="bm-menu-trigger" onClick={() => setOpen(true)} aria-label="Open navigation menu" aria-expanded={open} aria-controls="booth-navigation">
          <Menu size={20} /><span>Menu</span>
        </button>
        <BoothLogo className="bm-nav-logo" />
        <Link className="bm-nav-cta" href="/book">Book a call <ArrowUpRight size={16} /></Link>
      </div>
    </header>
    {open && typeof document !== 'undefined' && createPortal(
      <div className="bm-menu-layer">
        <button className="bm-menu-overlay" aria-label="Close navigation" onClick={() => setOpen(false)} tabIndex={-1} />
        <aside ref={dialog} id="booth-navigation" className="bm-menu-panel" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="bm-menu-top"><span>Explore Booth</span><button ref={close} onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button></div>
          <nav aria-label="Site navigation">
            <Link href="/" onClick={() => setOpen(false)}>Home <ArrowUpRight size={17} /></Link>
            {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17} /></Link>)}
            <Link href="/automation-audit" onClick={() => setOpen(false)}>Request an audit <ArrowUpRight size={17} /></Link>
            <Link href="/book" onClick={() => setOpen(false)}>Book a call <ArrowUpRight size={17} /></Link>
          </nav>
        </aside>
      </div>, document.body
    )}
  </>
}
