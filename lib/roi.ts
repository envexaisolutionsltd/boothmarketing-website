export type RoiInputs = {
  people: number
  hours: number
  share: number
  weeks: number
  hourlyCost: number
  setupCost: number
  monthlyCost: number
}

export const roiDefaults: RoiInputs = {
  people: 5, hours: 10, share: 40, weeks: 48, hourlyCost: 25, setupCost: 0, monthlyCost: 0,
}

export function calculateRoi(input: RoiInputs) {
  const weeklyHours = input.people * input.hours * input.share / 100
  const annualHours = weeklyHours * input.weeks
  const capacityValue = annualHours * input.hourlyCost
  const firstYearCost = input.setupCost + input.monthlyCost * 12
  const netValue = capacityValue - firstYearCost
  const roiPercent = firstYearCost > 0 ? netValue / firstYearCost * 100 : null
  const monthlySurplus = capacityValue / 12 - input.monthlyCost
  const paybackMonths = input.setupCost > 0 && monthlySurplus > 0 ? input.setupCost / monthlySurplus : null
  return { weeklyHours, annualHours, capacityValue, firstYearCost, netValue, roiPercent, paybackMonths }
}
