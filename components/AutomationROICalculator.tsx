'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { calculateRoi, roiDefaults, type RoiInputs } from '@/lib/roi'
import { trackConversion } from '@/lib/conversion-tracking'

const fields: { key: keyof RoiInputs; label: string; min: number; max: number; step: number; hint: string }[] = [
  { key: 'people', label: 'People doing this work', min: 1, max: 10000, step: 1, hint: 'Number of team members' },
  { key: 'hours', label: 'Hours per person per week', min: 0, max: 168, step: 0.5, hint: 'Time spent on this type of work' },
  { key: 'share', label: 'Potentially automated share (%)', min: 0, max: 100, step: 5, hint: 'Allow for review and exceptions' },
  { key: 'weeks', label: 'Working weeks per year', min: 1, max: 52, step: 1, hint: 'Exclude holidays and closures' },
  { key: 'hourlyCost', label: 'Employment cost per hour (£)', min: 0, max: 10000, step: 0.5, hint: 'Include relevant employment costs' },
  { key: 'setupCost', label: 'One-off implementation cost (£)', min: 0, max: 100000000, step: 1, hint: 'Optional estimate' },
  { key: 'monthlyCost', label: 'Monthly running cost (£)', min: 0, max: 10000000, step: 1, hint: 'Optional estimate' },
]
const number = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 })
const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })

export default function AutomationROICalculator() {
  const [values, setValues] = useState<RoiInputs>({ ...roiDefaults })
  const [inputs, setInputs] = useState<Record<keyof RoiInputs, string>>(
    Object.fromEntries(Object.entries(roiDefaults).map(([k, v]) => [k, String(v)])) as Record<keyof RoiInputs, string>
  )
  const used = useRef(false)
  const result = calculateRoi(values)
  function update(key: keyof RoiInputs, raw: string, min: number, max: number) {
    if (!used.current) { trackConversion('calculator_used'); used.current = true }
    setInputs(prev => ({ ...prev, [key]: raw }))
    if (raw !== '' && Number.isFinite(Number(raw))) {
      const n = Number(raw)
      if (n >= min && n <= max && (key !== 'people' && key !== 'weeks' || Number.isInteger(n))) {
        setValues(prev => ({ ...prev, [key]: n }))
      }
    }
  }
  function finish(key: keyof RoiInputs, min: number, max: number) {
    const raw = inputs[key]
    let n = raw === '' || !Number.isFinite(Number(raw)) ? values[key] : Math.min(max, Math.max(min, Number(raw)))
    if (key === 'people' || key === 'weeks') n = Math.round(n)
    setValues(prev => ({ ...prev, [key]: n }))
    setInputs(prev => ({ ...prev, [key]: String(n) }))
  }
  function reset() {
    setValues({ ...roiDefaults })
    setInputs(Object.fromEntries(Object.entries(roiDefaults).map(([k, v]) => [k, String(v)])) as Record<keyof RoiInputs, string>)
    used.current = false
  }
  return <div className="bs-conversion-panel bs-roi">
    <div className="bs-roi-inputs">
      <div className="bs-roi-heading"><h3>Your assumptions</h3><button type="button" className="bs-text-button" onClick={reset}>Reset</button></div>
      <div className="bs-input-grid">{fields.map(field => <label key={field.key}>
        <span>{field.label}</span>
        <input type="number" min={field.min} max={field.max} step="any" inputMode="decimal" value={inputs[field.key]}
          onChange={e => update(field.key, e.target.value, field.min, field.max)}
          onBlur={() => finish(field.key, field.min, field.max)} />
        <small>{field.hint}</small>
      </label>)}</div>
    </div>
    <div className="bs-roi-results">
      <p className="bs-label">Illustrative estimate</p>
      <div aria-live="polite" aria-atomic="true">
        <p className="bs-result-big">{number.format(result.annualHours)} <span>hours / year</span></p>
        <p>{number.format(result.weeklyHours)} hours of potential capacity per week</p>
        <dl className="bs-result-list">
          <div><dt>Annual capacity value</dt><dd>{pounds.format(result.capacityValue)}</dd></div>
          <div><dt>First-year costs</dt><dd>{pounds.format(result.firstYearCost)}</dd></div>
          <div><dt>Net first-year value</dt><dd>{pounds.format(result.netValue)}</dd></div>
          <div><dt>First-year ROI</dt><dd>{result.roiPercent === null ? 'Add costs to calculate' : number.format(result.roiPercent) + '%'}</dd></div>
          <div><dt>Estimated payback</dt><dd>{result.paybackMonths === null ? 'Not available' : number.format(result.paybackMonths) + ' months'}</dd></div>
        </dl>
      </div>
      <p className="bs-small-note">Capacity value uses your hourly cost and estimated hours. It does not guarantee cash savings. ROI subtracts setup and 12 months of running costs. Payback assumes value accrues evenly across the year.</p>
      <Link className="bs-link" href="/automation-audit" onClick={() => trackConversion('audit_cta')}>Validate with an audit <ArrowRight size={16} /></Link>
    </div>
  </div>
}
