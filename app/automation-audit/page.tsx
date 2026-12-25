'use client'

import { FormEvent, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'

export default function AutomationAudit() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryType: 'AUTOMATION_AUDIT', name: data.get('name'), email: data.get('email'),
          company: data.get('company'), phone: data.get('phone'),
          challenge: 'Role: ' + String(data.get('role') || '') + '. ' + String(data.get('challenge') || ''),
          consent: data.get('consent') === 'on', websiteCompany: data.get('websiteCompany'),
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Unable to submit your request.')
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Unable to submit your request.')
    }
  }
  return <main className="booth-public bs-site"><SiteHeader />
    <section className="bs-page-hero"><div className="booth-container"><p className="bs-label">The audit</p><h1>Free Automation Audit.</h1><p className="bs-copy">Tell us where work gets stuck. We’ll review your process and discuss the opportunities worth exploring.</p></div></section>
    <section className="bs-section"><div className="booth-container bs-form-layout">
      <div><h2>What you can expect</h2><ul className="bs-checks">{['An initial review of your workflow', 'A short introductory conversation', 'Practical recommendations and next steps', 'No obligation to proceed'].map(x => <li key={x}><Check size={18} />{x}</li>)}</ul></div>
      <form className="bs-form bs-card" onSubmit={submit}>
        <h2>Request your audit</h2>
        <label>Full name<input name="name" autoComplete="name" required maxLength={160} /></label>
        <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
        <label>Company name<input name="company" autoComplete="organization" required maxLength={160} /></label>
        <label>Your role<input name="role" autoComplete="organization-title" maxLength={160} /></label>
        <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label>Biggest workflow problem<textarea name="challenge" rows={5} maxLength={1500} placeholder="Where does your team spend time on repetitive work?" /></label>
        <input name="websiteCompany" className="bs-honeypot" tabIndex={-1} autoComplete="off" />
        <label className="bs-consent"><input type="checkbox" name="consent" required /><span>I agree Booth Marketing may contact me about this audit. See our <a href="/privacy">privacy notice</a>.</span></label>
        {status === 'success' && <p role="status">Your request has been received.</p>}
        {status === 'error' && <p role="alert">{error}</p>}
        <button className="bs-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Submitting…' : 'Submit audit request'} <ArrowRight size={17} /></button>
      </form>
    </div></section>
    <section className="bs-section bs-muted"><div className="booth-container"><h2>After you submit</h2><p className="bs-copy">We review your request, arrange an introductory conversation and discuss recommendations. You decide whether to move forward.</p></div></section>
    <SiteFooter />
  </main>
}
