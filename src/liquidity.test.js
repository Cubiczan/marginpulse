import assert from 'node:assert/strict'
import test from 'node:test'
import { BASE_SCENARIO, formulaCopy, projectLiquidity } from './liquidity.js'

const runwayEquation = 'max(4.2, 15.8 - 0.055 × revenue shock - 0.22 × supplier inflation - 0.045 × DSO days above 45 + 0.035 × DPO days above 38 - 0.1 × headcount)'
const netCashEquation = '1.84 - 0.018 × revenue shock - 0.024 × supplier inflation - 0.075 × headcount'

test('base supplier inflation of 4 leaves 14.9 months of runway', () => {
  const { runway } = projectLiquidity(BASE_SCENARIO)
  assert.equal(runway.toFixed(1), '14.9')
})

test('supplier inflation of 9 leaves 13.8 months of runway', () => {
  const { runway } = projectLiquidity({ ...BASE_SCENARIO, inflation: 9 })
  assert.equal(runway.toFixed(1), '13.8')
})

test('formula sentences are built from the same coefficients as the model', () => {
  const copy = formulaCopy()
  assert.match(copy.gross, /gross profit divided by revenue/)
  assert.match(copy.gross, /33\.2%/)
  assert.match(copy.gross, /35% target/)
  assert.match(copy.gross, /does not change when the stress-test sliders move/)
  assert.ok(copy.runway.includes(runwayEquation))
  assert.ok(copy.netCash.includes(netCashEquation))
})
