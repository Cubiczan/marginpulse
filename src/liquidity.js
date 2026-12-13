export const BASE_SCENARIO = Object.freeze({
  revenueShock: 0,
  inflation: 4,
  dso: 45,
  dpo: 38,
  headcount: 0,
})

export const GROSS_MARGIN = Object.freeze({
  trailing: 33.2,
  target: 35,
})

export const MODEL = Object.freeze({
  runwayBase: 15.8,
  runwayFloor: 4.2,
  revenueShockMonths: 0.055,
  inflationMonths: 0.22,
  dsoBase: 45,
  dsoMonthsPerDay: 0.045,
  dpoBase: 38,
  dpoMonthsPerDay: 0.035,
  headcountMonths: 0.1,
  netCashBase: 1.84,
  netCashRevenueShock: 0.018,
  netCashInflation: 0.024,
  netCashHeadcount: 0.075,
})

export const SLIDERS = Object.freeze([
  { key: 'revenueShock', label: 'Revenue shock', hint: 'Downside to base plan', min: 0, max: 30 },
  { key: 'inflation', label: 'Supplier inflation', hint: 'Materials & services', min: 0, max: 20 },
  { key: 'dso', label: 'Days sales outstanding', hint: 'Cash collection speed', min: 30, max: 75 },
  { key: 'dpo', label: 'Days payable outstanding', hint: 'Supplier payment terms', min: 20, max: 70 },
  { key: 'headcount', label: 'Headcount change', hint: 'Planned net additions', min: -5, max: 12 },
])

const text = (value) => String(value)

export function projectLiquidity(scenario) {
  const extraDso = Math.max(0, scenario.dso - MODEL.dsoBase)
  const extraDpo = Math.max(0, scenario.dpo - MODEL.dpoBase)
  const runway = Math.max(
    MODEL.runwayFloor,
    MODEL.runwayBase
      - scenario.revenueShock * MODEL.revenueShockMonths
      - scenario.inflation * MODEL.inflationMonths
      - extraDso * MODEL.dsoMonthsPerDay
      + extraDpo * MODEL.dpoMonthsPerDay
      - scenario.headcount * MODEL.headcountMonths,
  )
  const netCash = MODEL.netCashBase
    - scenario.revenueShock * MODEL.netCashRevenueShock
    - scenario.inflation * MODEL.netCashInflation
    - scenario.headcount * MODEL.netCashHeadcount
  return { runway, netCash }
}

export function formulaCopy() {
  const model = MODEL
  return {
    gross: `Gross margin = gross profit divided by revenue. The trailing 12-month result is ${text(GROSS_MARGIN.trailing)}% against a ${text(GROSS_MARGIN.target)}% target. This margin does not change when the stress-test sliders move.`,
    runway: `Runway (months) = max(${text(model.runwayFloor)}, ${text(model.runwayBase)} - ${text(model.revenueShockMonths)} × revenue shock - ${text(model.inflationMonths)} × supplier inflation - ${text(model.dsoMonthsPerDay)} × DSO days above ${text(model.dsoBase)} + ${text(model.dpoMonthsPerDay)} × DPO days above ${text(model.dpoBase)} - ${text(model.headcountMonths)} × headcount)`,
    netCash: `Net cash ($m) = ${text(model.netCashBase)} - ${text(model.netCashRevenueShock)} × revenue shock - ${text(model.netCashInflation)} × supplier inflation - ${text(model.netCashHeadcount)} × headcount`,
  }
}

export function sliderReadout(key, value) {
  const amount = Number(value)
  const shown = key === 'headcount' && amount > 0 ? `+${amount}` : String(amount)
  if (key === 'revenueShock' || key === 'inflation') return `${shown}%`
  if (key === 'headcount') return `${shown} people`
  return `${shown} days`
}
