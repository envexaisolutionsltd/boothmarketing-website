'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BoothLogo from './BoothLogo'

const links = [
  ['Who it’s for', '/who-we-help'],
  ['How it works', '/how-it-works'],
  ['The audit', '/automation-audit'],
] as const

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [alpha, setAlpha] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  useEffect(() => setAlpha(window.location.hostname === 'alpha.boothmarketing.co.uk'), [])
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    close.current?.focus()
    const keydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab' || !panel.current) return
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button'))
      if (!items.length) return
      if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items[items.length - 1].focus() }
      else if (!e.shiftKey && document.activeElement === items[items.length - 1]) { e.preventDefault(); items[0].focus() }
    }
    window.addEventListener('keydown', keydown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', keydown)
      trigger.current?.focus()
    }
  }, [open])
  return <>
    {alpha && <aside className="booth-staging-banner" role="note">This is a staging environment — do not submit real information</aside>}
    <header className="bs-header">
      <div className="bs-nav booth-container">
        <BoothLogo className="bs-logo" />
        <nav className="bs-desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
        </nav>
        <div className="bs-nav-actions">
          <Link className="bs-nav-cta" href="/automation-audit">Request an audit <ArrowUpRight size={15} /></Link>
          <button ref={trigger} className="bs-menu-trigger" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={22} /></button>
        </div>
      </div>
    </header>
    {open && typeof document !== 'undefined' && createPortal(<div className="bs-menu-layer">
      <button className="bs-overlay" aria-label="Close navigation" tabIndex={-1} onClick={() => setOpen(false)} />
      <aside className="bs-panel" ref={panel} role="dialog" aria-modal="true" aria-label="Site navigation">
        <div className="bs-panel-top">Booth Marketing <button ref={close} onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button></div>
        <nav aria-label="Mobile navigation">
          {[['Home','/'], ...links, ['Services','/what-we-automate'], ['Workflow examples','/prototypes'], ['About','/about'], ['FAQ','/faq'], ['Book a call','/book']].map(([label, href]) =>
            <Link href={href} key={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17} /></Link>)}
        </nav>
      </aside>
    </div>, document.body)}
  </>
}
