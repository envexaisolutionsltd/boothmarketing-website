'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { scenarios } from '@/lib/automation-scenarios'
import { trackConversion } from '@/lib/conversion-tracking'

export default function AutomationFinder() {
  const [selected, setSelected] = useState<string>(scenarios[0].id)
  const scenario = scenarios.find(item => item.id === selected) || scenarios[0]
  return <div className="bs-conversion-panel bs-finder">
    <fieldset>
      <legend>Where does your team lose time?</legend>
      <div className="bs-choice-grid">{scenarios.map(item =>
        <label key={item.id} className={selected === item.id ? 'bs-choice is-selected' : 'bs-choice'}>
          <input type="radio" name="workflow-finder" value={item.id} checked={selected === item.id}
            onChange={() => { setSelected(item.id); trackConversion('finder_selected') }} />
          <span>{item.label}</span>
        </label>
      )}</div>
    </fieldset>
    <div className="bs-workflow-preview" aria-live="polite">
      <p className="bs-label">Example workflow</p>
      <h3>{scenario.label}</h3><p>{scenario.description}</p>
      <ol className="bs-workflow-steps">{scenario.steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol>
      <p className="bs-small-note">Illustrative only. We’ll review your tools and approval needs before recommending a workflow.</p>
    </div>
    <Link className="bs-link" href={'/automation-audit?challenge=' + encodeURIComponent(scenario.id)}
      onClick={() => trackConversion('audit_cta')}>Discuss this workflow <ArrowRight size={16} /></Link>
  </div>
}
