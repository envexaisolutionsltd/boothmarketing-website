'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import { findScenario, scenarios } from '@/lib/automation-scenarios'
import { trackConversion } from '@/lib/conversion-tracking'

type Details = { name: string; email: string; company: string; role: string; phone: string; challenge: string }
const empty: Details = { name: '', email: '', company: '', role: '', phone: '', challenge: '' }

export default function AutomationAudit() {
  const [step, setStep] = useState(1)
  const [scenario, setScenario] = useState('unsure')
  const [details, setDetails] = useState<Details>(empty)
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const started = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  useEffect(() => {
    const chosen = findScenario(new URLSearchParams(window.location.search).get('challenge'))
    if (chosen) setScenario(chosen.id)
  }, [])
  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [step, status === 'success'])

  function go(next: number) {
    moved.current = true
    setError('')
    setStatus('idle')
    setStep(next)
  }
  function start() {
    if (!started.current) { trackConversion('audit_started'); started.current = true }
  }
  function update(key: keyof Details, value: string) { setDetails(prev => ({ ...prev, [key]: value })) }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step === 1) { start(); go(2); return }
    if (step === 2) { trackConversion('audit_details_completed'); go(3); return }
    setStatus('sending')
    setError('')
    try {
      const label = findScenario(scenario)?.label || 'Not sure yet'
      const challenge = [label, details.role ? 'Role: ' + details.role : '', details.challenge].filter(Boolean).join('. ')
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryType: 'AUTOMATION_AUDIT', name: details.name, email: details.email,
          company: details.company, phone: details.phone, challenge: challenge.slice(0, 1500),
          consent, websiteCompany: honeypot,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Unable to submit your request.')
      moved.current = true
      setStatus('success')
      setDetails(empty)
      trackConversion('audit_submitted')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Unable to submit your request.')
    }
  }
  return <main className="booth-public bs-site"><SiteHeader />
    <section className="bs-page-hero"><div className="booth-container"><p className="bs-label">The audit</p><h1>Free Automation Audit.</h1><p className="bs-copy">Tell us where work gets stuck. We’ll discuss the opportunities worth exploring.</p></div></section>
    <section className="bs-section"><div className="booth-container bs-form-layout">
      <div><h2>What you can expect</h2><ul className="bs-checks">{['An initial review of your workflow', 'A short introductory conversation', 'Practical recommendations and next steps', 'No obligation to proceed'].map(x => <li key={x}><Check size={18} />{x}</li>)}</ul></div>
      {status === 'success' ? <div className="bs-card bs-audit-wizard">
        <p className="bs-label">Request received</p><h2 ref={heading} tabIndex={-1}>Thank you.</h2>
        <p>We’ll review your request and contact you about the next steps.</p>
        <div className="bs-actions"><Link className="bs-primary" href="/book">Book a conversation <ArrowRight size={17} /></Link><Link className="bs-link" href="/">Back to home</Link></div>
      </div> : <form className="bs-form bs-card bs-audit-wizard" onSubmit={submit} onFocus={start}>
        <p className="bs-label">Step {step} of 3</p>
        <div className="bs-progress" aria-hidden="true">{[1, 2, 3].map(n => <span className={n <= step ? 'active' : ''} key={n} />)}</div>
        {step === 1 && <>
          <h2 ref={heading} tabIndex={-1}>What would you like help with?</h2>
          <fieldset><legend>Choose the closest workflow</legend><div className="bs-choice-grid">{scenarios.map(item =>
            <label key={item.id} className={scenario === item.id ? 'bs-choice is-selected' : 'bs-choice'}>
              <input type="radio" name="scenario" checked={scenario === item.id} onChange={() => setScenario(item.id)} /><span>{item.label}</span>
            </label>)}</div></fieldset>
          <label>Anything else about the process? (optional)<textarea value={details.challenge} maxLength={1100} rows={4} placeholder="Describe the work without including sensitive information." onChange={e => update('challenge', e.target.value)} /></label>
        </>}
        {step === 2 && <>
          <h2 ref={heading} tabIndex={-1}>Your contact details</h2>
          <label>Full name<input autoComplete="name" required maxLength={120} value={details.name} onChange={e => update('name', e.target.value)} /></label>
          <label>Work email<input type="email" autoComplete="email" required maxLength={200} value={details.email} onChange={e => update('email', e.target.value)} /></label>
          <label>Company name<input autoComplete="organization" required maxLength={160} value={details.company} onChange={e => update('company', e.target.value)} /></label>
          <label>Your role (optional)<input autoComplete="organization-title" maxLength={160} value={details.role} onChange={e => update('role', e.target.value)} /></label>
          <label>Phone number (optional)<input type="tel" autoComplete="tel" maxLength={40} value={details.phone} onChange={e => update('phone', e.target.value)} /></label>
        </>}
        {step === 3 && <>
          <h2 ref={heading} tabIndex={-1}>Review your request</h2>
          <dl className="bs-result-list">
            <div><dt>Workflow</dt><dd>{findScenario(scenario)?.label}</dd></div>
            <div><dt>Name</dt><dd>{details.name}</dd></div><div><dt>Email</dt><dd>{details.email}</dd></div>
            <div><dt>Company</dt><dd>{details.company}</dd></div>
            {details.role && <div><dt>Role</dt><dd>{details.role}</dd></div>}
            {details.phone && <div><dt>Phone</dt><dd>{details.phone}</dd></div>}
            {details.challenge && <div><dt>Process details</dt><dd>{details.challenge}</dd></div>}
          </dl>
          <input className="bs-honeypot" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
          <label className="bs-consent"><input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} /><span>I agree Booth Marketing may contact me about this audit. See our <Link href="/privacy">privacy notice</Link>.</span></label>
        </>}
        {error && <p role="alert">{error}</p>}
        <div className="bs-actions">
          {step > 1 && <button type="button" className="bs-secondary" disabled={status === 'sending'} onClick={() => go(step - 1)}><ArrowLeft size={16} /> Back</button>}
          <button className="bs-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Submitting…' : step === 3 ? 'Submit audit request' : 'Continue'} <ArrowRight size={17} /></button>
        </div>
      </form>}
    </div></section>
    <SiteFooter />
  </main>
}
