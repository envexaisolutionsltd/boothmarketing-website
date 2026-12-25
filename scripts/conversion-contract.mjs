import assert from 'node:assert/strict'
import { calculateRoi, roiDefaults } from '../lib/roi.ts'
import { scenarios, findScenario } from '../lib/automation-scenarios.ts'

const base = calculateRoi(roiDefaults)
assert.equal(base.weeklyHours, 20)
assert.equal(base.annualHours, 960)
assert.equal(base.capacityValue, 24000)
assert.equal(base.roiPercent, null)
assert.equal(base.paybackMonths, null)
const priced = calculateRoi({ ...roiDefaults, setupCost: 6000, monthlyCost: 500 })
assert.equal(priced.firstYearCost, 12000)
assert.equal(priced.netValue, 12000)
assert.equal(priced.roiPercent, 100)
assert.equal(priced.paybackMonths, 4)
const noValue = calculateRoi({ ...roiDefaults, share: 0, setupCost: 1000 })
assert.equal(noValue.roiPercent, -100)
assert.equal(noValue.paybackMonths, null)
assert.equal(new Set(scenarios.map(s => s.id)).size, scenarios.length)
assert.equal(findScenario('unknown'), undefined)
assert.equal(findScenario('enquiries')?.steps.length, 3)
console.log('Conversion calculations and workflow contracts passed')
